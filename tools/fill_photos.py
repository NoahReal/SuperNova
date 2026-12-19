"""Find a real photo for every lesson that still has only a concept map.

For each such lesson, its main ideas (the concept-map words) and its title are looked up as Wikipedia
articles; the first free lead image that is not a person, logo, flag, seal or coat of arms, and is not
already used anywhere on the site, is downloaded into img/auto/<course>/<lesson>.webp and added to
img/photos.json under "<course>/<lesson>". Nothing appears in a lesson until the photo is also listed in
tools/photos_checked.json, which happens only after a by-eye check (see tools/photo_sheet.py).

Run:  python3 tools/fill_photos.py            (then build contact sheets and check them)
"""
import json, os, re, sys, io, glob, urllib.parse
sys.path.insert(0, os.path.dirname(__file__))
import wiki as fp
from dl_helper import commons_fetch
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PJ = os.path.join(ROOT, 'img', 'photos.json')
photos = json.load(open(PJ))
REAL = {'photo', 'map', 'flags', 'econ', 'timeline', 'tree', 'numline', 'fracbar', 'array', 'shape'}
BADFILE = re.compile(r'logo|flag[ _]of|coat[ _]of[ _]arms|seal[ _]of|emblem|wordmark|icon|signature|crest|insignia|\.gif$|blank|locator|location[ _]map|orthographic', re.I)
GENERIC = re.compile(r'^(terms?|rules?|basics?|overview|introduction|summary|key terms|vocabulary|other|misc|more|part \d+|unit \d+|the answer|standards|balance)$', re.I)

def fname(link): return urllib.parse.unquote(link.rsplit('File:', 1)[-1]).replace(' ', '_')

# every photo file already on the site, so nothing is used twice
used = set()
for f in glob.glob(os.path.join(ROOT, 'data', '*.json')):
    if 'pack' in f: continue
    try: d = json.load(open(f))
    except Exception: continue
    if isinstance(d, dict):
        for l in d.get('lessons', []):
            for v in l.get('visuals', []):
                if v.get('link'): used.add(fname(v['link']))
for v in json.load(open(os.path.join(ROOT, 'img', 'covers.json'))).values():
    if isinstance(v, dict) and v.get('link'): used.add(fname(v['link']))
for v in photos.values():
    if isinstance(v, dict) and v.get('link'): used.add(fname(v['link']))
blocked = set(open(os.path.join(ROOT, 'tools', 'photo_block_files.txt')).read().split('\n')) if os.path.exists(os.path.join(ROOT, 'tools', 'photo_block_files.txt')) else set()

# the lessons to fill
targets = []
for c in json.load(open(os.path.join(ROOT, 'data', 'index.json'))):
    if c.get('merged'): continue
    d = json.load(open(os.path.join(ROOT, 'data', c['id'] + '.json')))
    for l in d['lessons']:
        kinds = {v['kind'] for v in l['visuals']}
        key = f"{c['id']}/{l['id']}"
        if kinds & REAL or key in photos: continue
        cm = next((v['arg'] for v in l['visuals'] if v['kind'] == 'cmap'), '')
        topics = [re.sub(r'\s*\(.*?\)', '', t).strip(' .…') for t in cm.split(';')] + [l['title']]
        topics = [t for t in topics if t and 2 < len(t) <= 60 and not GENERIC.match(t)]
        # sports and games read better with the sport in the title ("Icing" -> "Icing (ice hockey)" is found by redirect search below)
        targets.append((key, c['title'], l['title'], topics))
print(len(targets), 'lessons to fill', flush=True)

# look every topic up as a Wikipedia article: free lead image + short description
cands = sorted({t for _, _, _, ts in targets for t in ts})
info = {}
for i in range(0, len(cands), 50):
    b = cands[i:i + 50]
    try:
        d = fp.get(fp.WP, {'action': 'query', 'format': 'json', 'titles': '|'.join(b), 'prop': 'pageprops', 'ppprop': 'page_image_free|wikibase-shortdesc|disambiguation', 'redirects': 1})
    except Exception as e:
        print('lookup failed', e, flush=True); continue
    q = d.get('query', {}); back = {t: t for t in b}
    for x in q.get('normalized', []) + q.get('redirects', []): back[x['to']] = back.get(x['from'], x['from'])
    for p in q.get('pages', {}).values():
        pp = p.get('pageprops', {})
        if 'disambiguation' in pp or not pp.get('page_image_free'): continue
        info[back.get(p['title'], p['title'])] = (pp['page_image_free'], pp.get('wikibase-shortdesc', ''), p['title'])
    print(f'looked up {min(i + 50, len(cands))}/{len(cands)}', flush=True)

picks = {}
for key, ctitle, ltitle, ts in targets:
    for t in ts:
        if t not in info: continue
        f, desc, art = info[t]
        if f in used or f in blocked or BADFILE.search(f) or fp.person_desc(desc) or (fp.ROLE.search(desc or '') and not fp.NOTPERSON.search(desc or '')): continue
        picks[key] = (f, t, art, desc); used.add(f); break
print(len(picks), 'photos found', flush=True)

cr = fp.credits([f for f, _, _, _ in picks.values()])
n = 0
for key, (f, topic, art, desc) in picks.items():
    out = os.path.join(ROOT, 'img', 'auto', key + '.webp')
    if not os.path.exists(out):
        b = commons_fetch(f, sizes=(640, 500, 330), rounds=2)
        if not b: continue
        os.makedirs(os.path.dirname(out), exist_ok=True)
        im = Image.open(io.BytesIO(b)); im = im.convert('RGBA') if im.mode in ('P', 'LA', 'RGBA') else im.convert('RGB')
        if im.mode == 'RGBA':
            bg = Image.new('RGB', im.size, 'white'); bg.paste(im, mask=im.split()[-1]); im = bg
        im.thumbnail((640, 640)); im.save(out, 'WEBP', quality=74)
    im = Image.open(out)
    photos[key] = {'src': os.path.relpath(out, ROOT), 'alt': art if art.lower() != topic.lower() else topic, 'credit': cr.get(f, '') or 'Wikimedia Commons', 'link': 'https://commons.wikimedia.org/wiki/File:' + urllib.parse.quote(f), 'w': im.width, 'h': im.height, 'auto': True}
    n += 1
    if n % 25 == 0:
        json.dump(photos, open(PJ, 'w'), indent=1, ensure_ascii=False); print(n, 'downloaded', flush=True)
json.dump(photos, open(PJ, 'w'), indent=1, ensure_ascii=False)
print(n, 'photos ready for checking', flush=True)
