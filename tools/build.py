"""Build course content: content/<course>/*.md -> data/<course>.json, with validation.

Run:  python3 tools/build.py
The build fails (exit code 1) if any lesson is missing a title, a unit, a visual, or a question
without an answer, or if a lesson builds on one that does not come before it.
"""
import urllib.parse, hashlib, json, os, re, sys, glob
DKINDS = ('dates', 'flow', 'cycle', 'stack', 'funnel', 'pyramid', 'grid', 'scale', 'bars', 'venn', 'nest', 'chess', 'words', 'roots', 'truth', 'branch', 'ledger', 'waterfall')
BESIDE = set()   # lessons whose drawn diagram also shows next to a photo: those under "## lessons with only a photo"
from labs import labs as practice_labs   # tools/labs.py: write-and-run coding exercises
def unmark(s):
    s = re.sub(r'\*\*([^*\n]+)\*\*', r'\1', str(s)); return re.sub(r'(?<!`)`([^`\n]+)`(?!`)', r'\1', s)
def load_drawn(path):
    """tools/lesson_visuals.txt: course/lesson | kind | title | caption | data — a drawn diagram for a lesson with no photo, map or chart."""
    out, beside = {}, False
    if not os.path.exists(path): return out
    for ln in open(path, encoding='utf-8'):
        ln = ln.strip()
        if ln.startswith('## '): beside = ln.startswith('## lessons with only a photo') or (beside and ln.startswith('## note'))
        if not ln or ln.startswith('#'): continue
        key, kind, title, cap, arg = [x.strip() for x in ln.split(' | ', 4)]
        if kind == 'econ': out[key] = {'kind': 'econ', 'arg': arg}; continue
        if kind not in DKINDS: raise SystemExit(f'lesson_visuals.txt: unknown kind {kind} for {key}')
        if kind == 'grid' and len([x for x in arg.split(';') if x.strip()]) != 5: raise SystemExit(f'lesson_visuals.txt: the grid for {key} needs its headings and exactly four cells (no stray semicolons)')
        out[key] = {'kind': kind, 'title': title, 'cap': cap, 'arg': arg}
        if beside: BESIDE.add(key)
    return out

def vkind(l):
    """One letter for the admin dashboard: p photo, m map or flags, d diagram, chart or timeline, c concept map only, n none."""
    k = [v.get('kind') for v in l.get('visuals', [])]
    return 'p' if 'photo' in k else 'm' if ('map' in k or 'flags' in k) else 'd' if any(x in k for x in DKINDS + ('guide', 'econ', 'timeline', 'tree', 'math', 'chart', 'diagram', 'numline', 'fracbar', 'array', 'shape')) else 'c' if 'cmap' in k else 'n'

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONTENT = os.path.join(ROOT, 'content')
OUT = os.path.join(ROOT, 'data')
IMG = os.path.join(ROOT, 'img')
errors, warnings = [], []
PEOPLE_COURSES = {'basketball', 'hockey', 'baseball', 'american-football', 'football', 'football-soccer', 'film-tv-video-games', 'comedy', 'body-medicine-psychology', 'fighting-martial-arts', 'olympics-tennis-golf', 'motorsport-racing'}
import textviz, guided, deq, polish
UCOVERS = json.load(open(os.path.join(ROOT, 'img', 'unit_covers.json'))) if os.path.exists(os.path.join(ROOT, 'img', 'unit_covers.json')) else {}
UNAMES = dict(l.strip().split(' | ', 1) for l in open(os.path.join(ROOT, 'tools', 'unit_names.txt')) if ' | ' in l and not l.startswith('#'))
REJECT = {l.strip() for l in open(os.path.join(ROOT, 'tools', 'photo_reject.txt')) if l.strip() and not l.startswith('#')}
REPEATS = []
TEXTS = []          # (course, lessons) for the repeated-sentence check
DRAWN = load_drawn(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'lesson_visuals.txt'))

def blocks(txt):
    """paragraphs split at blank lines, but a fenced code block stays whole"""
    return [b.strip() for part in re.split(r'(^```.*?^```[ \t]*$)', txt, flags=re.M | re.S) for b in ([part] if part.startswith('```') else re.split(r'\n\s*\n', part)) if b.strip()]
def parse(path):
    text = open(path, encoding='utf-8').read()
    m = re.match(r'^---\n(.*?)\n---\n(.*)$', text, re.S)
    if not m:
        errors.append(f'{path}: missing front matter'); return None
    meta = {}
    for line in m.group(1).splitlines():
        if ':' in line:
            k, v = line.split(':', 1); meta[k.strip()] = v.strip()
    body = m.group(2)
    parts = re.split(r'^## (.+)$', body, flags=re.M)
    sections, questions = [], []
    for i in range(1, len(parts), 2):
        head, txt = parts[i].strip(), parts[i + 1].strip()
        if head.lower() == 'questions':
            for block in re.split(r'\n\s*\n', txt):
                q = {}
                for line in block.strip().splitlines():
                    if ':' in line:
                        k, v = line.split(':', 1); q[k.strip().lower()] = v.strip()
                if q: questions.append(q)
        else:
            sections.append({'h': head, 'p': blocks(txt)})
    addon(path, meta, sections, questions)
    return meta, sections, questions

ADDONS = os.path.join(ROOT, 'tools', 'addons')
def addon(path, meta, sections, questions):
    """Hand-written additions for a lesson, whatever made it: tools/addons/<course>/<lesson id>.md (see tools/STYLE.md).
    First line `sources: ...`; then `## Example` (added to How it works), `## Watch out for` (a new section),
    `## Questions` (added after the lesson's own, so saved reviews keep their place)."""
    f = os.path.join(ADDONS, os.path.basename(os.path.dirname(path)), (meta.get('id') or '') + '.md')
    if not os.path.exists(f): return
    t = open(f, encoding='utf-8').read()
    m = re.match(r'sources: *(.+)\n', t)
    if m: meta['sources'] = m.group(1).strip()
    parts = re.split(r'^## (.+)$', t, flags=re.M)
    paras = lambda x: [p.strip() for p in re.split(r'\n\s*\n', x) if p.strip()]
    heads = [x['h'] for x in sections]
    for i in range(1, len(parts), 2):
        head, txt = parts[i].strip(), parts[i + 1].strip()
        if head == 'Summary':
            meta['summary'] = ' '.join(paras(txt)); continue
        if head == 'Now you know':
            meta['recap'] = [x.strip()[2:].strip() for x in txt.splitlines() if x.strip().startswith('- ')]; continue
        if head == 'Example':
            ps = paras(txt); ps[0] = ps[0] if ps[0].startswith('Example:') else 'Example: ' + ps[0]
            host = next((x for x in sections if x['h'] in ('How it works', 'A real example')), None)
            if host: host['p'] += ps
            else: sections.insert(min(2, len(sections)), {'h': 'How it works', 'p': ps})
        elif head == 'Questions':
            for block in re.split(r'\n\s*\n', txt):
                q = {}
                for line in block.strip().splitlines():
                    if ':' in line:
                        k, v = line.split(':', 1); q[k.strip().lower()] = v.strip()
                if q: questions.append(q)
        else:
            at = next((j for j, x in enumerate(sections) if x['h'] in ('Going deeper', 'A closer look', 'In context', 'In everyday life')), len(sections))
            ex = next((x for x in sections if x['h'] == head), None)
            if ex: ex['p'] += paras(txt)
            else: sections.insert(at, {'h': head, 'p': paras(txt)})

def explain_from(sections, answer):
    """Find the paragraph of the lesson that best contains the answer, to show as the explanation."""
    words = [w for w in re.findall(r'[a-z0-9]+', answer.lower()) if len(w) > 3]
    best, score = None, 0
    for s in sections:
        for p in s['p']:
            if p.startswith('In this lesson:') or p.startswith('```'): continue
            pl = p.lower(); sc = sum(1 for w in words if w in pl)
            if sc > score: best, score = (s['h'], p), sc
    return best

# countries by name, so a question whose answer is a country can show its flag after you answer
COUNTRY = {}
try:
    for x in json.load(open(os.path.join(ROOT, 'tools', 'countries.json'))):
        if x.get('unMember') or x['cca2'] in ('VA', 'PS', 'XK', 'TW'):
            for n in [x['name']['common'], x['name']['official']] + x.get('altSpellings', [])[1:]:
                if len(n) > 3: COUNTRY[n.lower()] = x['cca2'].lower()
    COUNTRY.update({'usa': 'us', 'united states of america': 'us', 'uk': 'gb', 'britain': 'gb', 'great britain': 'gb', 'england': 'gb', 'turkey': 'tr', 'ivory coast': 'ci', 'czech republic': 'cz', 'burma': 'mm', 'holland': 'nl', 'south korea': 'kr', 'north korea': 'kp', 'dr congo': 'cd', 'russia': 'ru'})
except Exception: pass
FLAGS = json.load(open(os.path.join(ROOT, 'data', 'flags.json'))) if os.path.exists(os.path.join(ROOT, 'data', 'flags.json')) else {}
covers = json.load(open(os.path.join(IMG, 'covers.json'))) if os.path.exists(os.path.join(IMG, 'covers.json')) else {}
# generators the maths engine knows (js/maths.js); a lesson may only use these
GENS = set(re.findall(r"^\s*'([a-z0-9-]+)': *\(", open(os.path.join(ROOT, 'js', 'maths.js')).read(), re.M)) if os.path.exists(os.path.join(ROOT, 'js', 'maths.js')) else set()
photos = json.load(open(os.path.join(IMG, 'photos.json'))) if os.path.exists(os.path.join(IMG, 'photos.json')) else {}
os.makedirs(OUT, exist_ok=True)
index = []
# Every picture is used once on the whole site. Hand-made courses claim theirs first, then course covers,
# then Starter lessons in order; a later lesson whose photo is taken gets a concept map instead.
def _cj(d):
    try: return json.load(open(os.path.join(d, 'course.json'), encoding='utf-8'))
    except Exception: return {}
DIRS = sorted(glob.glob(os.path.join(CONTENT, '*/')), key=lambda d: (bool(_cj(d).get('imported')), bool(_cj(d).get('merged')), _cj(d).get('order', 99), d))
USED = set()
_ck = os.path.join(ROOT, 'tools', 'photos_checked.json')
CHECKED = set(json.load(open(_ck))) if os.path.exists(_ck) else set(photos)
_bf = os.path.join(ROOT, 'tools', 'photo_block_files.txt'); _bh = os.path.join(ROOT, 'tools', 'photo_block_hash.txt')
USED |= {l.strip() for l in open(_bh)} if os.path.exists(_bh) else set()          # checked by eye: people or logos
BLOCK_FILES = {l.strip() for l in open(_bf) if l.strip() and not l.startswith('#')} if os.path.exists(_bf) else set()
for d in DIRS:
    k = os.path.basename(d.rstrip('/'))
    if k in covers and not _cj(d).get('merged'):
        if covers[k]['link'] in USED: covers.pop(k)
        else: USED.add(covers[k]['link'])
for cdir in DIRS:
    cid = os.path.basename(cdir.rstrip('/'))
    if not os.path.exists(os.path.join(cdir, 'course.json')): continue
    course = json.load(open(os.path.join(cdir, 'course.json'), encoding='utf-8'))
    unit_ids = [u['id'] for u in course['units']]
    lessons, seen = [], set()
    for path in sorted(glob.glob(os.path.join(cdir, '*.md'))):
        r = parse(path)
        if not r: continue
        meta, sections, qs = r
        name = os.path.relpath(path, ROOT)
        lid = meta.get('id')
        for k in ('id', 'title', 'unit'):
            if not meta.get(k): errors.append(f'{name}: missing {k}')
        if meta.get('unit') not in unit_ids: errors.append(f'{name}: unknown unit {meta.get("unit")}')
        pre = [x.strip() for x in meta.get('builds_on', '').split(',') if x.strip()]
        for p in pre:
            if p not in seen: errors.append(f'{name}: builds on "{p}", which does not come earlier')
        visuals = []
        for v in [x.strip() for x in meta.get('visuals', '').split('|') if x.strip()]:
            kind, _, arg = v.partition(':')
            if kind == 'photo':
                pkey = meta.get('photo_from') or f'{cid}/{lid}'
                ph = photos.get(pkey) if pkey in CHECKED else None      # only photos checked by eye for people and logos
                hsh = hashlib.md5(open(os.path.join(ROOT, ph['src']), 'rb').read()).hexdigest() if ph and os.path.exists(os.path.join(ROOT, ph['src'])) else None
                if ph and (hsh is None or ph['link'] in USED or hsh in USED or urllib.parse.unquote(ph['link'].rsplit('File:', 1)[-1]) in BLOCK_FILES) and not course.get('merged'):
                    m = re.search(r'In this lesson: (.+?)\.\s*$', open(path, encoding='utf-8').read(), re.M)
                    if m: visuals.append({'kind': 'cmap', 'arg': ' ; '.join(t.strip() for t in re.split(r', | and ', m.group(1)) if t.strip())})
                elif ph:
                    visuals.append({'kind': 'photo', **{k: v for k, v in ph.items() if k != 'keep_alt'}, **({'alt': arg.strip()} if arg.strip() and not ph.get('keep_alt') else {})})   # the lesson's own caption
                    if not course.get('merged'): USED.update({ph['link'], hsh})
                else: warnings.append(f'{name}: no free photo found for "{arg}"')
            else:
                visuals.append({'kind': kind, 'arg': arg})
        rk = f'{cid}/{lid}' if f'{cid}/{lid}' in REJECT else (meta.get('photo_from') or f'{cid}/{lid}')   # a combined course's lesson follows the lesson it came from
        if rk in REJECT: visuals[:] = [v for v in visuals if v['kind'] != 'photo']
        if rk in REJECT and not any(v['kind'] not in ('links',) for v in visuals):
            m = re.search(r'In this lesson: (.+?)\.\s*$', open(path, encoding='utf-8').read(), re.M)
            names = re.split(r', | and | & ', m.group(1) if m else re.sub(r'\([^)]*\)', '', meta.get('title') or ''))
            names = [t.strip(' :') for t in names if t.strip(' :')]
            if len(names) >= 2: visuals.insert(0, {'kind': 'cmap', 'arg': ' ; '.join(names)})
        # sports and people courses: a country map says nothing about a team or a player, so no maps there
        if cid in PEOPLE_COURSES: visuals[:] = [v for v in visuals if v['kind'] != 'map']
        # drop map countries that the text only names as part of a person's name ("Michael Jordan")
        body = ' '.join(' '.join(x['p']) for x in sections) + ' ' + (meta.get('title') or '')
        for v in [v for v in visuals if v['kind'] == 'map']:
            def person_only(n):   # every mention is part of a person's name: "Michael Jordan", "Jordan Binnington", "Jordan's"
                occ = list(re.finditer(r'(\S+\s+)?' + re.escape(n) + r"\b('s)?(\s+\S+)?", body))
                def is_person(m):
                    prev = (m.group(1) or '').strip(); nxt = (m.group(3) or '').strip()
                    if prev.lower().strip(',') in ('in', 'of', 'to', 'from', 'across', 'near', 'visit', 'invaded', 'borders'): return False
                    return (re.match(r'^[A-Z][a-z]+\.?$', prev) and not re.match(r'^[A-Z][a-z]{3,}\.$', prev) and prev not in ('The', 'In', 'From', 'Of', 'And', 'To', 'For', 'With', 'By', 'Modern', 'Ancient', 'Winning')) \
                        or (re.match(r'^[A-Z][a-z]+', nxt) and nxt.split()[0] not in ('River', 'Valley', 'Sea', 'Basin')) or (n == 'Jordan' and cid in PEOPLE_COURSES)
                return n in ('Jordan', 'Chad', 'Israel', 'Georgia') and bool(occ) and all(is_person(m) for m in occ)
            keep = [n.strip() for n in v['arg'].split(';') if n.strip() and not person_only(n.strip())]
            if keep: v['arg'] = ' ; '.join(keep)
            else: visuals.remove(v)
        # a lesson with only a concept map gets its checked auto photo (tools/fill_photos.py), if one is free
        if not course.get('merged') and not any(v['kind'] in ('photo', 'map', 'flags', 'econ', 'timeline', 'tree', 'numline', 'fracbar', 'array', 'shape') for v in visuals):
            ak = f'{cid}/{lid}'; ph = photos.get(ak) if ak in CHECKED else None
            if ph and ph.get('auto') and ak not in REJECT and os.path.exists(os.path.join(ROOT, ph['src'])):
                hsh = hashlib.md5(open(os.path.join(ROOT, ph['src']), 'rb').read()).hexdigest()
                if ph['link'] not in USED and hsh not in USED and urllib.parse.unquote(ph['link'].rsplit('File:', 1)[-1]) not in BLOCK_FILES:
                    visuals.insert(0, {'kind': 'photo', **{k: v for k, v in ph.items() if k != 'auto'}}); USED.update({ph['link'], hsh})
        # sports lessons with no free photo show their sport's playing area
        SPORT = {'hockey': 'rink', 'basketball': 'court', 'baseball': 'diamond', 'american-football': 'gridiron', 'football': 'pitch', 'football-soccer': 'pitch'}
        if cid in SPORT and not any(v['kind'] in ('photo', 'map', 'flags', 'econ', 'timeline', 'tree') for v in visuals):
            visuals.append({'kind': 'econ', 'arg': SPORT[cid]})
        # otherwise its hand-written drawn diagram (tools/lesson_visuals.txt)
        # (lessons listed under "lessons with only a photo" keep their photo, and map if any, and get the diagram as well)
        if f'{cid}/{lid}' in DRAWN and not any(v['kind'] in (() if f'{cid}/{lid}' in BESIDE else ('photo', 'map')) + ('flags', 'econ', 'tree', 'numline', 'fracbar', 'array', 'shape') + DKINDS for v in visuals):
            visuals.append(DRAWN[f'{cid}/{lid}'])
        if not visuals: errors.append(f'{name}: no visual')
        if len(sections) < 2: errors.append(f'{name}: needs at least two sections')
        out_q = []
        for i, q in enumerate(qs):
            q = {k: unmark(v) for k, v in q.items()}   # questions are shown as plain text
            t = q.get('type', 'short')
            item = {'type': t, 'q': q.get('q', '')}
            if not item['q']: errors.append(f'{name}: question {i+1} has no text')
            if t == 'order':
                item['items'] = [x.strip() for x in q.get('items', '').split(';') if x.strip()]
                if len(item['items']) < 3: errors.append(f'{name}: order question {i+1} needs 3+ items')
            elif t == 'gen':
                item['gen'] = q.get('gen', '').strip()
                if item['gen'] not in GENS: errors.append(f'{name}: question {i+1} uses unknown generator "{item["gen"]}"')
            elif t == 'explain':
                item['model'] = q.get('model', '')
                if not item['model']: errors.append(f'{name}: explain question {i+1} has no model answer')
            else:
                item['a'] = q.get('a', '')
                if not item['a']: errors.append(f'{name}: question {i+1} has no answer')
                item['accept'] = [x.strip() for x in q.get('also', '').split(';') if x.strip()]
                item['choices'] = [x.strip() for x in q.get('choices', '').split(';') if x.strip()]
            cc = COUNTRY.get(re.sub(r'\s*\(.*?\)|[.]$', '', str(q.get('a', ''))).strip().lower())
            if cc and q.get('type', 'short') != 'explain': item['acc'] = cc
            for k in ('flag', 'map'):                       # a flag image or a highlighted map shown with the question
                if q.get(k): item[k] = q[k].strip()
            if item.get('flag') and item['flag'] not in FLAGS: errors.append(f'{name}: no flag image for "{item["flag"]}"')
            why = q.get('why', '')
            if not why and t not in ('explain', 'gen'):
                src = explain_from(sections, item.get('a', '') or ' '.join(item.get('items', [])))
                if src: item['from'] = {'section': src[0], 'text': src[1]}
            item['why'] = why
            out_q.append(item)
        if len(out_q) < 3: errors.append(f'{name}: needs at least 3 questions')
        when = meta.get('when', '')
        wy, _, wl = when.partition('|')
        if not when and course.get('timeline', True): errors.append(f'{name}: missing when (year | label) for the timeline')
        lessons.append({'id': lid, 'when': {'y': int(wy.strip() or 0), 'label': wl.strip()}, 'title': meta.get('title'), 'unit': meta.get('unit'), 'pre': pre, 'sections': sections, 'questions': out_q,
                        'visuals': visuals, 'reference': meta.get('reference', ''), 'drills': [x.strip() for x in meta.get('drills', '').split(',') if x.strip()],
                        'bridge': meta.get('bridge', ''), 'level': meta.get('level', '').strip().lower(),
                        **({'sources': [dict(zip(('t', 'u'), [y.strip() for y in x.split('=>', 1)])) for x in meta['sources'].split(' ;; ') if '=>' in x]} if meta.get('sources') else {}), **({'msum': meta['summary']} if meta.get('summary') else {}), **({'mrecap': meta['recap']} if meta.get('recap') else {})})
        seen.add(lid)
    ids = [l['id'] for l in lessons]
    order = []
    for l in lessons:
        if not order or order[-1] != l['unit']:
            if l['unit'] in order: errors.append(f'{cid}: lesson {l["id"]} returns to unit {l["unit"]} after another unit; keep each unit together')
            order.append(l['unit'])
    # Levels: a lesson's own `level:` wins; otherwise each unit takes the level of the third of the course it sits in,
    # so every course runs Basic, then Moderate, then Advanced. Courses can also set "level" on a unit in course.json.
    ulevel = {u['id']: u.get('level') for u in course['units']}
    n, seen_n, at = len(lessons), {}, 0
    for u in order:
        cnt = sum(1 for l in lessons if l['unit'] == u); mid = (at + cnt / 2) / max(1, n); at += cnt
        seen_n[u] = ulevel.get(u) or ('basic' if mid < 1 / 3 or len(order) == 1 else 'moderate' if mid < 2 / 3 else 'advanced')
    for l in lessons:
        if l['level'] not in ('basic', 'moderate', 'advanced'): l['level'] = seen_n[l['unit']]
    rank = {'basic': 0, 'moderate': 1, 'advanced': 2}
    for a, b in zip(lessons, lessons[1:]):
        if rank[b['level']] < rank[a['level']]: errors.append(f'{cid}: lesson {b["id"]} is {b["level"]} but comes after {a["id"]} ({a["level"]}); levels must run basic, moderate, advanced')
    for l in lessons:                                           # picture questions: name what the lesson's photo shows
        ph = next((v for v in l['visuals'] if v['kind'] == 'photo'), None)
        m = ph and re.search(r'In this lesson: (.+?)\.(?:"|$)', json.dumps(l['sections'], ensure_ascii=False))
        if not m: continue
        topics = [t.strip() for t in re.split(r', | and ', m.group(1)) if t.strip()]
        hit = next((t for t in topics if t.lower() == ph['alt'].lower()), None)
        if hit and len(topics) >= 3:
            others = [t for t in topics if t != hit][:3]
            l['questions'].insert(0, {'type': 'short', 'q': 'The picture shows one of the ideas from this lesson. Which one?', 'a': hit, 'accept': [], 'choices': others,
                                      'why': f'The photo is {ph["alt"]}.', 'img': ph['src']})
    if course.get('imported'):                                  # past Basic, answer from memory: no multiple-choice fallback
        for l in lessons:
            if l['level'] != 'basic':
                for q in l['questions']:
                    if q.get('choices'): q['choices'] = []
    polish.polish(lessons, cid)
    for l in lessons:
        ms = l.pop('msum', '')
        sm = polish.summary(l, ms) if (ms or not course.get('imported') or l.get('sources')) else ''
        if sm: l['summary'] = sm
        rc = l.pop('mrecap', None) or (polish.recap(l) if sm else [])
        if rc: l['recap'] = rc                                 # one written question at most, worded for the lesson; fixed numbers for reviews
    if not course.get('merged'): TEXTS.append((cid, lessons))
    # no filler: a lesson whose picture repeats an earlier lesson's in this course gets a chart built from its own facts
    MAIN = ('photo', 'map', 'flags', 'econ', 'numline', 'fracbar', 'array', 'shape') + DKINDS
    first = {}
    for l in lessons:
        main = next((v for v in l['visuals'] if v['kind'] in MAIN), None)
        if not main: continue
        sig = (main['kind'], main.get('arg'), main.get('src'))
        if sig not in first: first[sig] = l['id']; continue
        own = DRAWN.get(f'{cid}/{l["id"]}') or textviz.make(l)
        if own:
            l['visuals'] = [v for v in l['visuals'] if v is not main] + [own]
            first[(own['kind'], own.get('arg'), None)] = l['id']
        else: REPEATS.append(f'{cid}/{l["id"]}')
    for l in lessons:                                           # no real picture at all (only the automatic concept map): a chart from the lesson's own facts
        if not any(v['kind'] in MAIN for v in l['visuals']):
            own = DRAWN.get(f'{cid}/{l["id"]}') or textviz.make(l)
            if own and own['kind'] == 'words' and sum(1 for x in own['arg'].split(' ; ') if x.split('||')[-1].strip()) < 3: own = None   # cards with nothing on them teach nothing
            if own: l['visuals'] = l['visuals'] + [own]
    for l in lessons:                                           # quiz-style "What is X? ..." paragraphs read as "X: ..." (tools/deq.py)
        for sct in l['sections']: sct['p'] = [deq.deq(p) for p in sct['p']]
    for l in lessons:                                           # guided visual: a court, rink or pitch that lights up as the lesson goes (tools/guided.py)
        g = guided.make(cid, l)
        if g: l['visuals'] = [g] + l['visuals']
    for l in lessons:
        l['leads'] = [m['id'] for m in lessons if l['id'] in m['pre']]
    course['lessons'] = lessons
    # people: link each person to the lessons whose text mentions them
    pfile = os.path.join(cdir, 'people.json')
    people = []
    if os.path.exists(pfile):
        texts = {l['id']: ' '.join(p for sct in l['sections'] for p in sct['p']) for l in lessons}
        for pr in json.load(open(pfile, encoding='utf-8')):
            pat = re.compile(r'\b' + re.escape(pr['find']) + r'\b')
            hits = [lid2 for lid2, tx in texts.items() if pat.search(tx)]
            if hits or cid != 'religions':
                people.append({k: v for k, v in pr.items() if k != 'find'} | {'lessons': hits})
    course['people'] = people
    for u in course['units']:                                   # clearer unit names (tools/unit_names.txt)
        if f'{cid}/{u["id"]}' in UCOVERS: u['cover'] = UCOVERS[f'{cid}/{u["id"]}']   # a real photo for units with no lesson photo
        if f'{cid}/{u["id"]}' in UNAMES: u['title'] = UNAMES[f'{cid}/{u["id"]}']
        if re.match(r'what should you know about', u.get('question', ''), re.I):   # a templated question: say what the unit holds instead
            firsts = []
            for l in lessons:
                if l['unit'] != u['id']: continue
                t = re.split(r', | and (?=[^,]+$)', l['title'])[0].strip()
                t = re.sub(r'^(The|A|An) ', lambda m: m.group(1).lower() + ' ', t)
                if t and t not in firsts: firsts.append(t)
            if firsts:
                shown = firsts[:3]
                u['question'] = ('Includes ' + (', '.join(shown[:-1]) + ' and ' + shown[-1] if len(shown) > 1 else shown[0])) + (f', plus {len(firsts) - 3} more.' if len(firsts) > 3 else '.')
    LB = practice_labs(cid)
    for l in lessons:
        if l['id'] in LB: l['lab'] = LB[l['id']]
    json.dump(course, open(os.path.join(OUT, f'{cid}.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    index.append({'id': cid, 'order': course.get('order', 99), 'title': course['title'], 'promise': course['promise'], 'accent': course['accent'], 'units': course['units'],
                  'group': course.get('group', 'Deep courses'), 'imported': course.get('imported', False), 'timeline': course.get('timeline', True), 'merged': course.get('merged'),
                  'lessons': [{'id': l['id'], 'title': l['title'], 'unit': l['unit'], 'level': l['level'], 'vk': vkind(l), **({'lab': 1} if l.get('lab') else {}), **({'src': 1} if l.get('sources') else {})} for l in lessons],
                  'cover': covers.get(cid) or next((v for l in lessons for v in l['visuals'] if v['kind'] == 'photo'), None)})
index.sort(key=lambda c: c.get('order', 99))
open(os.path.join(ROOT, 'tools', 'repeats.txt'), 'w').write('\n'.join(REPEATS) + '\n')
SAME = polish.repeats(TEXTS)                                    # no sentence stamped out more than 5 times across the site
open(os.path.join(ROOT, 'tools', 'sentence_repeats.txt'), 'w').write(
    '# Sentences used more than 5 times across the site (names and numbers counted as the same word). Fix at the source.\n'
    + ''.join(f'{n}\t{", ".join(cs[:6])}{" +" + str(len(cs) - 6) if len(cs) > 6 else ""}\t{ex}\n' for n, ex, cs in SAME))
if len(SAME) > 6 or (SAME and SAME[0][0] > 12): errors.append(f'template sentences are back: {len(SAME)} used more than 5 times (tools/sentence_repeats.txt)')
elif SAME: warnings.append(f'{len(SAME)} sentences are used more than 5 times across the site; worst {SAME[0][0]} times: "{SAME[0][1][:80]}" (tools/sentence_repeats.txt)')

# the index is downloaded on every first visit, so it carries only what lists and searches need
for c in index:
    c['units'] = [] if c.get('merged') else [{**{k: v for k, v in u.items() if k not in ('question', 'cover')}, **({'cover': {'src': u['cover']['src']}} if u.get('cover') else {})} for u in c['units']]
    if c.get('merged'): c['lessons'] = [{**l, 'title': ''} for l in c['lessons']]   # kept only to carry old progress over
json.dump(index, open(os.path.join(OUT, 'index.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
for w in warnings: print('note:', w)
for e in errors: print('ERROR:', e)
total = sum(len(c['lessons']) for c in index)
print(f'{len(index)} courses, {total} lessons, {len(errors)} errors, {len(warnings)} notes')
sys.exit(1 if errors else 0)
