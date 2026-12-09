#!/usr/bin/env python3
"""Fetch public vacancy data only. Never replace a good snapshot with a partial response."""
import csv
import gzip
import hashlib
import html
import json
import os
import re
import shutil
import time
import urllib.error
import urllib.parse
import urllib.request
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EVENTS = ['01a1f6d0-b9de-7098-8ffc-ea929f5ad285']
BASE = 'https://api-rekrutmen.bkn.go.id/portal/api/spf/'
MAX_BYTES = 450 * 1024 * 1024
OUT = ROOT / 'api'
STAGE = ROOT / '.api-stage'
ARTIFACT = Path(os.environ.get('RUNNER_TEMP', '/tmp')) / 'cpns-bkn-audit'


def download(url):
    cache = os.environ.get('BKN_SOURCE_CACHE')
    if cache and url == BASE + EVENTS[0]:
        body = gzip.decompress(Path(cache).read_bytes())
        digest = hashlib.sha256(body).hexdigest()
        if digest != os.environ.get('BKN_SOURCE_SHA256'):
            raise ValueError('Cached source checksum mismatch')
        return body, {'url': url, 'http_status': 200, 'bytes': len(body), 'content_type': 'application/json', 'sha256': digest, 'reused_from_run': 48227318015, 'download_completed_at': '2026-12-09T04:24:53Z'}
    for attempt in range(3):
        try:
            request = urllib.request.Request(url, headers={'User-Agent': 'CPNS-Explorer/1.0 public-vacancy-audit', 'Accept': 'application/json,text/html,*/*', 'Accept-Encoding': 'gzip'})
            with urllib.request.urlopen(request, timeout=180) as response:
                chunks, size = [], 0
                while True:
                    chunk = response.read(1024 * 1024)
                    if not chunk:
                        break
                    size += len(chunk)
                    if size > MAX_BYTES:
                        raise ValueError('Response exceeds explicit safety cap; not publishing')
                    chunks.append(chunk)
                body = b''.join(chunks)
                length = response.headers.get('Content-Length')
                if length and int(length) != len(body):
                    raise ValueError('Truncated HTTP response; not publishing')
                wire_bytes = len(body)
                if response.headers.get('Content-Encoding') == 'gzip':
                    body = gzip.decompress(body)
                return body, {'wire_bytes': wire_bytes, 'url': url, 'http_status': response.status, 'bytes': len(body), 'content_type': response.headers.get('Content-Type'), 'etag': response.headers.get('ETag'), 'sha256': hashlib.sha256(body).hexdigest()}
        except urllib.error.HTTPError as exc:
            if exc.code not in (429, 500, 502, 503, 504) or attempt == 2:
                raise
            time.sleep(3 * (attempt + 1))
        except (TimeoutError, urllib.error.URLError):
            if attempt == 2:
                raise
            time.sleep(3 * (attempt + 1))
    raise RuntimeError('Download failed')


def write_json(path, value, pretty=False):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2 if pretty else None, separators=None if pretty else (',', ':')), encoding='utf-8')


def clean(value):
    return '' if value is None else str(value).strip()


def number(value, field, nullable=True):
    if value is None or value == '':
        if nullable:
            return None
        raise ValueError('Missing '+field)
    if isinstance(value, bool):
        raise ValueError('Boolean in '+field)
    n = float(value)
    if n < 0 or not n.is_integer():
        raise ValueError('Invalid nonnegative integer '+field+': '+str(value))
    return int(n)


def investigate_portal():
    result = {'url': 'https://sscasn.bkn.go.id/daftar-formasi/', 'assets': [], 'snippets': []}
    try:
        body, meta = download(result['url'])
        text = body.decode('utf-8')
        result['http'] = meta
        urls = re.findall(r'(?:component-url|src)=[\"\x27]([^\"\x27]+\.js[^\"\x27]*)', text)
        for item in dict.fromkeys(urls):
            url = urllib.parse.urljoin(result['url'], html.unescape(item))
            if urllib.parse.urlparse(url).hostname != 'sscasn.bkn.go.id':
                continue
            result['assets'].append(url)
            code = download(url)[0].decode('utf-8')
            for term in ['api-rekrutmen', '/portal/api', '/spf', 'event', 'seleksi']:
                for match in list(re.finditer(re.escape(term), code))[:6]:
                    result['snippets'].append({'asset': url, 'term': term, 'code': code[max(0, match.start()-200):match.end()+450]})
    except Exception as exc:
        result['error'] = str(exc)
    return result


def main():
    ARTIFACT.mkdir(parents=True, exist_ok=True)
    if STAGE.exists():
        shutil.rmtree(STAGE)
    STAGE.mkdir()
    audit, records, seen, duplicates = [], [], {}, 0
    downloaded_at = os.environ.get('BKN_SOURCE_TIMESTAMP') or datetime.now(timezone.utc).isoformat()
    for event in EVENTS:
        body, meta = download(BASE+event)
        with gzip.open(ARTIFACT / (event+'.json.gz'), 'wb') as archive:
            archive.write(body)
        payload = json.loads(body)
        if not isinstance(payload, dict) or payload.get('error') or payload.get('status') not in (200, '200', None):
            raise ValueError('API error envelope: '+str(payload)[:200])
        rows = payload.get('data')
        if not isinstance(rows, list) or not rows:
            raise ValueError('API data is not a nonempty full list')
        metadata = {k: v for k, v in payload.items() if k != 'data'}
        # An explicit next-page indicator is never silently discarded.
        for key in ['next', 'next_page', 'nextPage', 'next_cursor', 'nextCursor', 'hasMore', 'has_more']:
            if metadata.get(key):
                raise ValueError('Pagination detected: '+key+'; importer must be adapted before publication')
        for key in ['total', 'totalCount', 'total_count', 'recordsTotal']:
            if key in metadata and str(metadata[key]).isdigit() and int(metadata[key]) != len(rows):
                raise ValueError('API total differs from rows; possible partial response')
        meta.update({'event_id': event, 'received_rows': len(rows), 'envelope': metadata, 'schema': dict(Counter(k for row in rows for k in row))})
        audit.append(meta)
        for row in rows:
            if not isinstance(row, dict):
                raise ValueError('Row is not an object')
            rid = clean(row.get('id'))
            if not rid:
                raise ValueError('Missing source vacancy ID')
            if row.get('event_id') and row['event_id'] != event:
                raise ValueError('Mixed event IDs in response')
            fingerprint = json.dumps(row, sort_keys=True, ensure_ascii=False)
            if rid in seen:
                if seen[rid] != fingerprint:
                    raise ValueError('Conflicting duplicate ID '+rid)
                duplicates += 1
                continue
            seen[rid] = fingerprint
            for field in ['instansi', 'nama_jabatan', 'nama_pendidikan', 'lokasi_formasi']:
                value = row.get(field)
                if (field in ['instansi', 'nama_jabatan'] and not isinstance(value, str)) or (value is not None and not isinstance(value, str)):
                    raise ValueError('Missing/wrong text field '+field+' for '+rid)
            number(row.get('jumlah'), 'jumlah', False)
            records.append(row)
        print('SOURCE', json.dumps(meta, ensure_ascii=False), flush=True)
    records.sort(key=lambda x: (x['instansi'], x['nama_jabatan'], clean(x['lokasi_formasi']), x['id']))
    if len(records) < 4005:
        raise ValueError('Unexpected small result relative to prior PDF snapshot; manual review required')
    columns = ['id', 'instansi', 'jabatan', 'jurusan', 'kuota', 'unit', 'pengadaan', 'kategori', 'usia_min', 'usia_max', 'gaji_min', 'gaji_max', 'str', 'detail', 'event']
    dict_fields = ['instansi', 'jabatan', 'jurusan', 'unit', 'pengadaan', 'kategori', 'event']
    dictionaries = {field: [] for field in dict_fields}
    lookup = {field: {} for field in dict_fields}
    def intern(field, value):
        value = clean(value)
        if value not in lookup[field]:
            lookup[field][value] = len(dictionaries[field])
            dictionaries[field].append(value)
        return lookup[field][value]
    compact, details, requirements, req_lookup = [], [], [], {}
    totals = defaultdict(lambda: {'rows': 0, 'quota': 0, 'pengadaan': Counter(), 'categories': Counter()})
    blank_education, blank_unit, nonpositive_quota = [], [], []
    physics, ikm = [], []
    normalized_rows = []
    for index, source in enumerate(records):
        requirement_ids = []
        reqs = source.get('persyaratan') or []
        if not isinstance(reqs, list):
            raise ValueError('Unknown persyaratan schema')
        for req in reqs:
            key = json.dumps(req, sort_keys=True, ensure_ascii=False)
            if key not in req_lookup:
                req_lookup[key] = len(requirements)
                requirements.append(req)
            requirement_ids.append(req_lookup[key])
        row = {'id': source['id'], 'instansi': clean(source['instansi']), 'jabatan': clean(source['nama_jabatan']), 'jurusan': clean(source['nama_pendidikan']), 'kuota': number(source['jumlah'], 'jumlah', False), 'unit': clean(source['lokasi_formasi']), 'pengadaan': clean(source.get('jenis_pengadaan')), 'kategori': clean(source.get('jenis_formasi')), 'usia_min': number(source.get('usia_min'), 'usia_min'), 'usia_max': number(source.get('usia_max'), 'usia_max'), 'gaji_min': number(source.get('penghasilan_min'), 'penghasilan_min'), 'gaji_max': number(source.get('penghasilan_max'), 'penghasilan_max'), 'str': source.get('is_butuh_str'), 'detail': index//500, 'event': clean(source.get('nama_event'))}
        for lo, hi in [('usia_min', 'usia_max'), ('gaji_min', 'gaji_max')]:
            if row[lo] is not None and row[hi] is not None and row[lo] > row[hi]:
                raise ValueError('Inverted bounds '+row['id'])
        compact.append([intern(field, row[field]) if field in dict_fields else row[field] for field in columns])
        normalized_rows.append(row)
        details.append({'id': row['id'], 'jobdesc': source.get('jobdesc'), 'requirements': requirement_ids, 'group_pendidikan': source.get('group_pendidikan'), 'is_disabilitas': source.get('is_disabilitas'), 'rekrutmen_id': source.get('rekrutmen_id'), 'event_id': source.get('event_id'), 'periode': source.get('periode')})
        stat = totals[row['instansi']]
        stat['rows'] += 1
        stat['quota'] += row['kuota']
        stat['pengadaan'][row['pengadaan']] += row['kuota']
        stat['categories'][row['kategori']] += row['kuota']
        if not row['jurusan']: blank_education.append(row['id'])
        if not row['unit']: blank_unit.append(row['id'])
        if row['kuota'] == 0: nonpositive_quota.append(row['id'])
        majors = [re.sub(r'\s+', ' ', m.strip().upper()) for m in row['jurusan'].split('|')]
        if any(re.fullmatch(r'S\s*-?\s*1 (ILMU )?FISIKA', m) for m in majors): physics.append(row)
        if any(re.search(r'^S\s*-?\s*1\s+(?:ILMU )?KESEHATAN MASYARAKAT(?:\b|/)', m) for m in majors): ikm.append(row)
    total_quota = sum(row['kuota'] for row in normalized_rows)
    write_json(STAGE/'catalog.json', {'schema_version': 1, 'columns': columns, 'dictionaries': dictionaries, 'rows': compact})
    for index in range(0, len(details), 500):
        write_json(STAGE/'details'/('%04d.json'%(index//500)), details[index:index+500])
    write_json(STAGE/'requirements.json', requirements)
    manifest = {'schema_version': 1, 'downloaded_at': downloaded_at, 'source_kind': 'BKN public API', 'scope': 'Complete JSON response for listed event IDs; not a claim that all national allocations or other events have been published', 'events': EVENTS, 'rows': len(records), 'quota': total_quota, 'agencies': len(totals), 'exact_duplicate_ids_removed': duplicates, 'conflicting_duplicate_ids': 0, 'blank_education': len(blank_education), 'blank_unit': len(blank_unit), 'zero_quota': len(nonpositive_quota), 'sources': audit, 'agency_totals': dict(totals), 'physics_exact': {'rows': len(physics), 'quota': sum(r['kuota'] for r in physics)}, 'ikm_base': {'rows': len(ikm), 'quota': sum(r['kuota'] for r in ikm)}, 'catalog_sha256': hashlib.sha256((STAGE/'catalog.json').read_bytes()).hexdigest()}
    write_json(STAGE/'manifest.json', manifest, True)
    write_json(STAGE/'physics.json', physics, True)
    write_json(STAGE/'ikm.json', ikm, True)
    write_json(STAGE/'quality.json', {'blank_education_ids': blank_education, 'blank_unit_ids': blank_unit, 'zero_quota_ids': nonpositive_quota}, True)
    with (STAGE/'formasi.csv').open('w', encoding='utf-8-sig', newline='') as handle:
        writer = csv.DictWriter(handle, fieldnames=columns)
        writer.writeheader()
        for row in normalized_rows:
            writer.writerow({k: ("'"+v if isinstance(v,str) and re.match(r'^[=+@\t\r]',v) else v) for k,v in row.items()})
    write_json(STAGE/'portal-audit.json', {'note': 'Portal asset inspection is separate from vacancy snapshot ingestion.'}, True)
    # Publish only after the entire response, schema, IDs and aggregates pass.
    if OUT.exists():
        shutil.rmtree(OUT)
    STAGE.rename(OUT)
    write_json(ARTIFACT/'manifest.json', manifest, True)
    print('COMPLETE', json.dumps({k:manifest[k] for k in ['rows','quota','agencies','blank_education','blank_unit','exact_duplicate_ids_removed','physics_exact','ikm_base','agency_totals']}, ensure_ascii=False), flush=True)

if __name__ == '__main__':
    main()
