#!/usr/bin/env python3
"""Find page-referenced K5 study material; no network or AI model required."""
import argparse
import json
import math
import re
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('query')
parser.add_argument('--track', choices=['ti', 'sdm', 'all'], default='all')
parser.add_argument('--limit', type=int, default=8)
parser.add_argument('--source-dir', type=Path, help='Optional local folder with ti-pages.json and sdm-pages.json extracted from originals')
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
data = json.loads((root / 'data/content.json').read_text())

stop = set('yang dan di ke dari untuk dengan dalam ini itu adalah apa apakah bagaimana mana pada suatu paling sesuai sebagai agar atau soal jawaban'.split())
def tokens(text):
    return [t for t in re.findall(r'[a-z0-9]+', text.lower()) if t not in stop and len(t) > 1]

items = []
for module in data['modules']:
    for topic in module['topics']:
        items.append({'kind': 'topic', 'track': module['track'], 'title': topic['title'], 'pages': topic['pages'], 'text': '\n'.join([topic['summary'], *topic['points'], topic.get('pitfall', '')]), 'keywords': topic['keywords']})
for q in data['questions']:
    items.append({'kind': 'practice', 'track': q['track'], 'title': q['question'], 'pages': q['pages'], 'text': f"Jawaban latihan: {q['options'][q['answer']]}\n{q['explanation']}", 'keywords': []})
for p in data['pageIndex']:
    items.append({'kind': 'page', 'track': p['track'], 'title': p['title'], 'pages': [p['page']], 'text': p['summary'], 'keywords': p['keywords']})
for g in data['glossary']:
    items.append({'kind': 'term', 'track': g['track'], 'title': g['term'], 'pages': g['pages'], 'text': g['definition'], 'keywords': []})
if args.source_dir:
    for track in ['ti', 'sdm']:
        f = args.source_dir / f'{track}-pages.json'
        if f.exists():
            for p in json.loads(f.read_text()):
                items.append({'kind': 'original-extract', 'track': track, 'title': f"Teks sumber {track.upper()} PDF {p['page']}", 'pages': [p['page']], 'text': p['text'], 'keywords': []})
query = set(tokens(args.query))
if not query:
    raise SystemExit('Masukkan istilah yang lebih spesifik.')
items = [x for x in items if args.track == 'all' or x['track'] in ['common', args.track]]
docs = [tokens(x['title'] + ' ' + ' '.join(x['keywords']) + ' ' + x['text']) for x in items]
df = {t: sum(t in doc for doc in docs) for t in query}
ranked = []
for item, doc in zip(items, docs):
    title = set(tokens(item['title'] + ' ' + ' '.join(item['keywords'])))
    score = sum((1 + math.log((len(items) + 1) / (df[t] + 1))) * (3 if t in title else 1) for t in query if t in doc)
    if score:
        ranked.append((score, item))
ranked.sort(key=lambda row: -row[0])
for score, item in ranked[:max(1, args.limit)]:
    pages = ', '.join(map(str, item['pages']))
    books = ', '.join(str(p - 3) if p >= 4 else 'tanpa nomor' for p in item['pages'])
    print(f"\n[{item['kind']}] {item['track'].upper()} | PDF {pages} | Buku {books}\n{item['title']}\n{item['text'][:7000]}\n")
if not ranked:
    print('Tidak ada kecocokan. Coba sinonim atau buka indeks halaman. Jangan menyimpulkan tidak ada di PDF asli.')
