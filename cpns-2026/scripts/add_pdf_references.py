"""Build agency PDF provenance without changing vacancy data or claiming authentication."""
from pathlib import Path
import csv
import json
import re

P = Path(__file__).resolve().parents[1]

def tag(title):
    t = title.lower()
    if 'format surat' in t: return 'Format / contoh surat'
    if 'pengumuman' in t: return 'Pengumuman'
    if 'surat edaran' in t: return 'Surat edaran'
    if 'lampiran' in t: return 'Lampiran'
    return 'Dokumen instansi'

def patch(s, old, new):
    if new in s: return s
    if s.count(old) != 1:
        raise ValueError('Expected one source anchor: ' + old[:100])
    return s.replace(old, new, 1)

registry = json.loads((P / 'drive-sources.json').read_text())
manifest = json.loads((P / 'api/manifest.json').read_text())
with (P / 'document-inventory.csv').open(newline='') as f:
    inventory = list(csv.DictReader(f))
if {r['agency'] for r in inventory} != {a['code'] for a in registry['agencies']}:
    raise ValueError('Agency inventory mismatch')
registry['schema_version'] = 2
registry['documents_checked_at'] = '2026-12-09'
registry['document_inventory_note'] = 'Nama dan metadata mengikuti Google Drive. Kategori berdasarkan nama file, bukan hasil verifikasi status hukum. Waktu perubahan file bukan tanggal penerbitan surat. Tautan dokumen tidak menambah kuota dan tidak membuktikan kecocokan setiap baris API.'
all_ids = set()
for a in registry['agencies']:
    names = [n for n in manifest['agency_totals'] if a['match'] in n.lower()]
    if len(names) != 1: raise ValueError('Ambiguous agency mapping: '+a['code'])
    a['api_name'] = names[0]
    a['documents'] = []
    for item in (r for r in inventory if r['agency'] == a['code']):
        fid = item['file_id']
        if fid in all_ids or not re.fullmatch(r'[\w-]+', fid):
            raise ValueError('Duplicate or invalid source file ID')
        all_ids.add(fid)
        a['documents'].append({'id': fid, 'title': item['title'], 'mime_type': 'application/pdf', 'url': 'https://drive.google.com/file/d/'+fid+'/view?usp=drivesdk', 'size_bytes': int(item['size_bytes']), 'drive_modified_at': item['drive_modified_at'], 'kind': tag(item['title'])})
registry['document_count'] = len(all_ids)
if len(all_ids) != 32: raise ValueError('Unexpected inventory count')
(P / 'drive-sources.json').write_text(json.dumps(registry, ensure_ascii=False, indent=2)+'\n')

# Fail closed for public navigation. An email label is NOT proof of a logged-in identity.
# This removes navigation only; it does not protect the publicly hosted directory URL.
owner = '<div class="project-owner" aria-label="Pemilik proyek"><span>Pemilik proyek</span><strong>oscarmsinaga@gmail.com</strong><small>Navigasi proyek tidak tersedia untuk pengunjung.</small></div>'
for filename in ['index.html', 'index-v5.html']:
    s = (P / filename).read_text()
    s = patch(s, '<a class="back-link" href="../"><svg class="icon" aria-hidden="true"><use href="#i-left"/></svg>Kembali ke proyek</a>', owner)
    s = patch(s, '<script defer src="./app-v5.js?v=5.0.1"></script>', '<link rel="stylesheet" href="./documents-v1.css?v=5.1.0"><script defer src="./documents-v1.js?v=5.1.0"></script><script defer src="./app-v5.js?v=5.1.0"></script>')
    s = patch(s, '<div class="panel audit-panel"><h3>Kelengkapan yang transparan</h3>', '<section id="documentLibrary" class="panel document-library" aria-label="Dokumen instansi dari Google Drive"><p>Memuat daftar PDF instansi…</p></section><div class="panel audit-panel"><h3>Kelengkapan yang transparan</h3>')
    s = s.replace('Arsip PDF masih parsial dan dapat memuat kesalahan OCR. Kuota arsip tidak dijumlahkan dengan API.', 'Buka salinan PDF pengumuman, surat, dan lampiran per instansi di bawah. Hasil ekstraksi tabel PDF tetap terpisah; kuotanya tidak dijumlahkan dengan API.')
    s = s.replace('Temukan formasi, simpan pilihan, lalu periksa persyaratan aslinya.', 'Temukan formasi, simpan pilihan, lalu cek PDF instansi melalui Rincian.')
    (P / filename).write_text(s)
old_page = P / 'index-v4.html'
s = old_page.read_text().replace('<a href="../">← Direktori proyek</a>', '<span>Pemilik proyek: oscarmsinaga@gmail.com</span>')
old_page.write_text(s)
s = (P / 'app-v5.js').read_text()
s = patch(s, "body.append(actions);text('modalTitle'", "body.append(actions);window.FormasiDocuments.attach(body,row,state.drive);text('modalTitle'")
s = patch(s, 'coverage();await loadSource(', "coverage();window.FormasiDocuments.library($('documentLibrary'),state.drive,state.manifest.agency_totals);await loadSource(")
s = patch(s, "const agency=state.drive.agencies.find(a=>row.instansi===a.code||row.instansi.toLowerCase().includes(a.match));if(agency)sourceLink(links,'Dokumen pembanding di Drive',row.source==='Arsip PDF'&&agency.pdf_file?'https://drive.google.com/file/d/'+agency.pdf_file+'/view':agency.url);", '/* Original PDF links are shown in the agency document section above. */')
s = s.replace("json('./drive-sources.json')", "json('./drive-sources.json?v=5.1.0')")
(P / 'app-v5.js').write_text(s)
(P / 'DOCUMENT_SOURCES.md').write_text('''# Agency documents and public navigation\n\nInventory checked 9 December 2026: 32 PDFs in 22 agency groups from the user-provided Drive folder, including every direct child in the seven nested agency folders. Names, sizes, and Drive modification times are preserved. Document kinds are navigation labels inferred from filenames, not legal classifications. File modification dates are not document issue dates.\n\nPDFs are linked at agency level in vacancy details and in the searchable source library. This does not assert that each API row has been reconciled to a PDF row. Kemdiktisaintek has API data but no mapped PDF in this inventory; the UI states that explicitly. Google Drive sharing permissions are not changed and anonymous access is not asserted. API data, PDF quota totals, and qualification matching remain unchanged.\n\n## Owner navigation limitation\n\nThe public back-to-project link is removed from index.html, index-v5.html, and index-v4.html. The owner email oscarmsinaga@gmail.com is noninteractive attribution, not authentication. No typed email, URL parameter, or localStorage flag can enable this removed link. There is currently no deployed identity provider/session backend in this dashboard, so an owner-only return button has NOT been enabled. The root project directory is still publicly hosted and can be reached by its direct URL. Its hosting/privacy settings and unrelated projects were not changed.\n\nTo enable actual owner-only access, configure a verified sign-in provider and server-side authorization for the owner account. Protect the destination itself if its content is intended to be private; hiding a button or checking email only in client code is not an access-control boundary. Do not put client secrets or personal access tokens in this static site.\n''')
print(json.dumps({'agencies': len(registry['agencies']), 'pdfs': len(all_ids), 'public_project_link': 'removed', 'owner_authentication': 'not_configured'}))
