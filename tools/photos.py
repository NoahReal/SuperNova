"""Fetch one freely licensed photo per lesson from Wikimedia Commons (the lead image of the Wikipedia
article named in the lesson's `visuals: photo:<Article>`). Writes img/<course>/<lesson>.webp and img/photos.json.
Skips photos of people (article descriptions that look like a person) and non-free images."""
import time, json, os, re, io, glob, sys, urllib.parse
sys.path.insert(0, os.path.dirname(__file__))
from PIL import Image
import wiki as fp
from dl_helper import commons_fetch
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, 'img')
want = {}
for path in glob.glob(os.path.join(ROOT, 'content', '*', '*.md')):
    cid = os.path.basename(os.path.dirname(path)); t = open(path, encoding='utf-8').read()
    lid = re.search(r'^id: (.+)$', t, re.M).group(1).strip()
    m = re.search(r'photo:([^|\n]+)', t)
    if m and 'photo_from:' not in t: want[f'{cid}/{lid}'] = m.group(1).strip()
PICK = os.path.join(ROOT, 'tools', 'imported_photo_pick.json')      # Starter course photos chosen by tools/imported_photos.py
if os.path.exists(PICK):
    for k, t in json.load(open(PICK)).items(): want.setdefault(k, t)
out = json.load(open(os.path.join(IMG, 'photos.json'))) if os.path.exists(os.path.join(IMG, 'photos.json')) else {}
todo = {k: v for k, v in want.items() if k not in out}
info = {}
CACHE = os.path.join(ROOT, 'cache', 'imported_pageprops.json')        # lookups already made by tools/imported_photos.py
if os.path.exists(CACHE):
    for t, r in json.load(open(CACHE)).items():
        if r: info[t] = tuple(r); info[r[0]] = tuple(r)
titles = sorted(set(t for t in todo.values() if t not in info))
for i in range(0, len(titles), 50):
    b = titles[i:i + 50]
    d = fp.get(fp.WP, {'action': 'query', 'format': 'json', 'titles': '|'.join(b), 'prop': 'pageprops', 'ppprop': 'page_image_free|wikibase-shortdesc', 'redirects': 1})
    q = d.get('query', {}); back = {t: t for t in b}
    for x in q.get('normalized', []): back[x['to']] = x['from']
    for x in q.get('redirects', []): back[x['to']] = back.get(x['from'], x['from'])
    for p in q.get('pages', {}).values():
        pp = p.get('pageprops', {}); f = pp.get('page_image_free')
        if not f or fp.person_desc(pp.get('wikibase-shortdesc', '')) or fp.SKIP_FILE.search(f): continue
        info[back.get(p['title'], p['title'])] = (p['title'], f)
files = {}
for k, t in todo.items():
    if t in info: files[k] = info[t]
cred = fp.credits({f.replace(' ', '_') for _, f in files.values()}) if files else {}
for k, (pt, f) in files.items():
    cid, lid = k.split('/'); os.makedirs(os.path.join(IMG, cid), exist_ok=True)
    dest = os.path.join(IMG, cid, f'{lid}.webp')
    small = os.path.exists(os.path.join(ROOT, 'content', cid, '.imported'))   # Starter courses: smaller photos
    if os.path.exists(dest) and os.path.getmtime(dest) > time.time() - 7 * 864e2 * 10:   # downloaded in an earlier, interrupted run
        b = open(dest, 'rb').read()
    else:
        b = commons_fetch(f, sizes=(640, 500, 330) if small else (960, 500, 330))
    if not b: continue
    try:
        im = Image.open(io.BytesIO(b))
        if im.mode in ('RGBA', 'LA', 'P'):
            im = im.convert('RGBA'); bg = Image.new('RGB', im.size, 'white'); bg.paste(im, mask=im.split()[-1]); im = bg
        im = im.convert('RGB'); im.thumbnail((640, 640) if small else (960, 960)); im.save(dest, 'WEBP', quality=62 if small else 72)
    except Exception as e:
        print('bad', k, e); continue
    u = f.replace(' ', '_')
    out[k] = {'src': f'img/{cid}/{lid}.webp', 'alt': pt, 'credit': cred.get(u, '') or 'Wikimedia Commons', 'link': 'https://commons.wikimedia.org/wiki/File:' + urllib.parse.quote(u), 'w': im.width, 'h': im.height}
    print('ok', k, flush=True)
    if len(out) % 20 == 0: json.dump(out, open(os.path.join(IMG, 'photos.json'), 'w'), ensure_ascii=False, indent=1)   # save progress as we go
json.dump(out, open(os.path.join(IMG, 'photos.json'), 'w'), ensure_ascii=False, indent=1)
print('photos', len(out), 'of', len(want))
