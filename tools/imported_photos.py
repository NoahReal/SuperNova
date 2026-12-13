"""Choose a real photo for every lesson of the converted (Starter) courses.
For each lesson, try its topics in order as Wikipedia articles and take the first whose lead image is free,
is not a flag, logo or map, and is not of a person. Each photo is used at most once per course.
Writes tools/imported_photo_pick.json; then run tools/import_legacy.py and tools/photos.py."""
import json, os, re, glob, sys
sys.path.insert(0, os.path.dirname(__file__))
import wiki as fp
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'tools', 'imported_photo_pick.json')
pick = json.load(open(OUT)) if os.path.exists(OUT) else {}
GENERIC = re.compile(r'^(terms?|rules?|basics?|overview|introduction|summary|key terms|vocabulary|other|misc|more|part \d+|unit \d+|the answer)$', re.I)
def person(desc):
    d = desc or ''
    return fp.person_desc(d) or (bool(fp.ROLE.search(d)) and not fp.NOTPERSON.search(d)) or bool(re.search(r'\b(born|people|family|band|duo|group of|team roster)\b', d, re.I) and fp.ROLE.search(d))
# courses whose Wikipedia lead images are mostly people or logos: photos are chosen by hand instead
RISKY = ('american-football','baseball','basketball','hockey','football-soccer','olympics-tennis-golf','motorsport-racing','fighting-martial-arts','comedy','film-tv-video-games','arts-music-theatre','art-history-music','sports-entertainment-business','canadian-prime-ministers','us-history-civics')
lessons = []
for path in sorted(glob.glob(os.path.join(ROOT, 'content', '*', '*.md'))):
    cdir = os.path.dirname(path)
    if not os.path.exists(os.path.join(cdir, '.imported')) or os.path.basename(cdir) in RISKY: continue
    t = open(path, encoding='utf-8').read()
    if 'photo_from:' in t: continue                        # a copy inside a combined course: its original is picked
    lid = re.search(r'^id: (.+)$', t, re.M).group(1).strip()
    key = f'{os.path.basename(cdir)}/{lid}'
    m = re.search(r'^In this lesson: (.+)\.$', t, re.M)
    topics = [x.strip() for x in re.split(r', | and ', m.group(1))] if m else []
    topics = [re.sub(r'\s*\(.*?\)', '', x).strip(' .…') for x in topics if x and not GENERIC.match(x.strip())]
    lessons.append((key, topics[:8]))
cands = sorted({t for _, ts in lessons for t in ts if 2 < len(t) <= 60})
info = {}
done = json.load(open(os.path.join(ROOT, 'cache', 'imported_pageprops.json'))) if os.path.exists(os.path.join(ROOT, 'cache', 'imported_pageprops.json')) else {}
todo = [c for c in cands if c not in done]
print(len(cands), 'candidate articles,', len(todo), 'to look up', flush=True)
for i in range(0, len(todo), 50):
    b = todo[i:i + 50]
    try:
        d = fp.get(fp.WP, {'action': 'query', 'format': 'json', 'titles': '|'.join(b), 'prop': 'pageprops', 'ppprop': 'page_image_free|wikibase-shortdesc|disambiguation', 'redirects': 1})
    except Exception as e:
        print('lookup failed', e); continue
    q = d.get('query', {}); back = {t: t for t in b}
    for x in q.get('normalized', []): back[x['to']] = x['from']
    for x in q.get('redirects', []): back[x['to']] = back.get(x['from'], x['from'])
    for c in b: done[c] = None
    for p in q.get('pages', {}).values():
        pp = p.get('pageprops', {}); f = pp.get('page_image_free')
        if not f or 'disambiguation' in pp or person(pp.get('wikibase-shortdesc', '')) or fp.SKIP_FILE.search(f): continue
        done[back.get(p['title'], p['title'])] = [p['title'], f]
    if i % 1000 == 0:
        print(i, flush=True); json.dump(done, open(os.path.join(ROOT, 'cache', 'imported_pageprops.json'), 'w'))
json.dump(done, open(os.path.join(ROOT, 'cache', 'imported_pageprops.json'), 'w'))
BLOCKF = {l.strip() for l in open(os.path.join(ROOT, 'tools', 'photo_block_files.txt')) if l.strip() and not l.startswith('#')} if os.path.exists(os.path.join(ROOT, 'tools', 'photo_block_files.txt')) else set()
BLOCK = set(open(os.path.join(ROOT, 'tools', 'photo_block.txt')).read().split('\n')) if os.path.exists(os.path.join(ROOT, 'tools', 'photo_block.txt')) else set()   # checked by eye: shows real people
# every photo once on the whole site: hand-made courses' photos and course covers are taken first
HAVE = json.load(open(os.path.join(ROOT, 'img', 'photos.json')))
COV = json.load(open(os.path.join(ROOT, 'img', 'covers.json')))
fname = lambda link: link.rsplit('File:', 1)[-1].replace('_', ' ') if link else ''
import urllib.parse
u = {urllib.parse.unquote(fname(v.get('link'))) for k, v in HAVE.items() if not os.path.exists(os.path.join(ROOT, 'content', k.split('/')[0], '.imported'))}
u |= {urllib.parse.unquote(fname(v.get('link'))) for v in COV.values()}
pick = {}
n = 0
for key, ts in lessons:
    for t in ts:
        r = done.get(t)
        if r and r[1].replace('_', ' ') not in u and r[0] not in BLOCK and r[1] not in BLOCKF and t not in BLOCK:
            pick[key] = r[0]; u.add(r[1].replace('_', ' ')); n += 1; break
json.dump(pick, open(OUT, 'w'), ensure_ascii=False, indent=0)
print(f'{n} of {len(lessons)} lessons have a photo')
