import json, os, sys, io, re, urllib.parse
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
import fetch_photos as fp
from dl_helper import commons_fetch
OUT = 'out_rel'; os.makedirs(OUT + '/img', exist_ok=True)
rows = []
for line in open('rel/picks.txt', encoding='utf-8'):
    line = line.strip()
    if not line: continue
    dk, hint, titles = line.split('|', 2)
    for t in titles.split(';'):
        t = t.strip()
        if not t: continue
        title, _, wiki = t.partition('=')
        rows.append((dk + '::' + title, (wiki or fp.clean(title)).strip()))
print('rows', len(rows), flush=True)
info = {}
titles = sorted({w for _, w in rows})
for i in range(0, len(titles), 50):
    b = titles[i:i+50]
    d = fp.get(fp.WP, {'action': 'query', 'format': 'json', 'titles': '|'.join(b), 'prop': 'pageprops', 'ppprop': 'page_image_free|wikibase-shortdesc', 'redirects': 1})
    q = d.get('query', {}); m = {}
    for x in q.get('normalized', []): m[x['to']] = m.get(x['from'], x['from']) if False else x['from']
    back = {}
    for t in b: back[t] = t
    for x in q.get('normalized', []): back[x['to']] = x['from']
    for x in q.get('redirects', []): back[x['to']] = back.get(x['from'], x['from'])
    for p in q.get('pages', {}).values():
        pp = p.get('pageprops', {}); orig = back.get(p.get('title'), p.get('title'))
        if 'missing' in p or not pp.get('page_image_free'): continue
        desc = pp.get('wikibase-shortdesc', '')
        if fp.person_desc(desc) or fp.SKIP_FILE.search(pp['page_image_free']): continue
        info[orig] = (p['title'], pp['page_image_free'])
    print('batch', i, len(info), flush=True)
chosen = {k: info[w] for k, w in rows if w in info}
print('chosen', len(chosen), 'of', len(rows), flush=True)
files = list(dict.fromkeys(f for _, f in chosen.values()))
names = {f: f'img/{i}.webp' for i, f in enumerate(files)}
def dl(f):
    p = os.path.join(OUT, names[f])
    if os.path.exists(p): return f, True
    b = commons_fetch(f, sizes=(500, 330))
    if not b: return f, False
    try:
        im = Image.open(io.BytesIO(b)).convert('RGB'); im.thumbnail((480, 480)); im.save(p, 'WEBP', quality=70); return f, True
    except Exception: return f, False
ok = {}
with ThreadPoolExecutor(4) as ex:
    for n, (f, g) in enumerate(ex.map(dl, files)):
        ok[f] = g
        if n % 50 == 0: print('dl', n, flush=True)
cred = fp.credits({f.replace(' ', '_') for f in files})
items = {}
for k, (pt, f) in chosen.items():
    if ok.get(f):
        u = f.replace(' ', '_')
        items[k] = {'imageUrl': names[f], 'imageAlt': pt, 'credit': cred.get(u, '') or 'Wikimedia Commons', 'src': 'https://commons.wikimedia.org/wiki/File:' + urllib.parse.quote(u)}
json.dump({'items': items}, open(OUT + '/media-map.json', 'w'), ensure_ascii=False)
print('final', len(items), 'images', sum(ok.values()), flush=True)
