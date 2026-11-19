#!/usr/bin/env python3
"""Validate source coverage, answer keys, references and JSON/JS consistency."""
import argparse
import collections
import json
import re
import sys
import unicodedata
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--source-dir', type=Path, help='Local extraction directory for exact quotation checks')
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
data = json.loads((root / 'data/content.json').read_text())
errors = []
def check(condition, message):
    if not condition:
        errors.append(message)
def normalize(text):
    return re.sub(r'\s+', ' ', unicodedata.normalize('NFKC', text)).strip().lower()
limits = {t: s['pageCount'] for t, s in data['meta']['sources'].items()}
check(limits == {'ti': 113, 'sdm': 106}, 'Unexpected source page counts')
check(json.loads((root / 'data/content.js').read_text().split('=', 1)[1].strip().removesuffix(';')) == data, 'content.js differs from content.json')
module_ids = {m['id'] for m in data['modules']}
check(len(module_ids) == len(data['modules']) == 6, 'Expected six distinct modules')
page_ids = [(p['track'], p['page']) for p in data['pageIndex']]
check(len(page_ids) == len(set(page_ids)), 'Duplicate page index entry')
check(set(page_ids) == {(t, p) for t, n in limits.items() for p in range(1, n + 1)}, 'Incomplete page coverage')

originals = {}
if args.source_dir:
    for track in limits:
        originals[track] = {p['page']: p['text'] for p in json.loads((args.source_dir / f'{track}-pages.json').read_text())}
    check(all(normalize(originals['ti'][p]) == normalize(originals['sdm'][p]) for p in range(4,82)), 'Shared units differ between PDFs')

def validate_pages(obj, label, track=None):
    track = track or obj['track']
    check(track in ['common', 'ti', 'sdm'], f'{label}: invalid track')
    pages = obj.get('pages', [])
    check(isinstance(pages, list) and len(pages) > 0, f'{label}: missing references')
    check(all(isinstance(p, int) and 1 <= p <= (81 if track == 'common' else limits.get(track, 0)) for p in pages), f'{label}: invalid page reference')

for collection in ['questions', 'flashcards']:
    ids = [x['id'] for x in data[collection]]
    check(len(ids) == len(set(ids)), f'{collection}: duplicate IDs')
    for item in data[collection]:
        validate_pages(item, item['id'])
        check(item['moduleId'] in module_ids, f"{item['id']}: unknown module")
for g in data['glossary']:
    validate_pages(g, g['term'])
for m in data['modules']:
    check(bool(m['topics']), f"{m['id']}: no topics")
    for topic in m['topics']:
        validate_pages(topic, topic['id'], m['track'])
        check(bool(topic['points']), f"{topic['id']}: no study points")
for q in data['questions']:
    check(len(q['options']) == 4 and len(set(q['options'])) == 4, f"{q['id']}: must have four distinct options")
    check(type(q['answer']) is int and 0 <= q['answer'] <= 3, f"{q['id']}: invalid answer")
    check(bool(q['explanation']) and bool(q.get('evidenceQuote')), f"{q['id']}: missing evidence or explanation")
    if originals:
        track = 'ti' if q['track'] == 'common' else q['track']
        quote = normalize(q.get('evidenceQuote', ''))
        check(any(quote in normalize(originals[track][p]) for p in q['pages']), f"{q['id']}: evidence quote not found on cited PDF page(s): {q['pages']}")
counts = collections.Counter(q['moduleId'] for q in data['questions'])
check(set(counts) == module_ids and min(counts.values()) >= 5, 'Insufficient unit coverage in questions')
check(data['meta']['threshold'] == 80, 'User target must be 80')
if errors:
    print('\n'.join('FAIL: ' + x for x in errors))
    raise SystemExit(1)
print(json.dumps({'status': 'PASS', 'modules': len(data['modules']), 'topics': sum(len(m['topics']) for m in data['modules']), 'questions': len(data['questions']), 'questionsByModule': dict(counts), 'answerPositions': dict(collections.Counter(q['answer'] for q in data['questions'])), 'flashcards': len(data['flashcards']), 'sourcePages': len(page_ids), 'exactSourceQuotesChecked': bool(originals)}, ensure_ascii=False, indent=2))
