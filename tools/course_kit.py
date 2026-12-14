"""Shared kit for the hand-written courses that replace converted ones.
Usage: python3 tools/course_kit.py tools/courses/<name>.py
The course file sets NEW, OLD, META and UNITS, then writes lessons with L(...), Q(...), O(...).
The kit writes content/<NEW>/, maps OLD -> NEW in import_legacy's MERGED (progress carries over),
points the Path at NEW, and gives NEW the old course's cover."""
import glob, json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = open(sys.argv[1], encoding='utf-8').read()
head, rest = SRC.split('# ---- lessons ----', 1)
exec(head)   # NEW, OLD, META, UNITS
OUT = os.path.join(ROOT, 'content', NEW)
os.makedirs(OUT, exist_ok=True)
for f in glob.glob(os.path.join(OUT, '*.md')): os.remove(f)
N = {}
BASE = {u[0]: (i + 1) * 100 for i, u in enumerate(UNITS)}

def L(id, title, unit, concepts, why, basic, how, closer, watch, qs, pre=None, photo=None, map=None, econ=None):
    """photo: (alt, old lesson id) to borrow a checked photo from the old course."""
    N[unit] = N.get(unit, BASE[unit]) + 1
    vis = ([f'photo:{photo[0]}'] if photo else []) + [f'cmap:{" ; ".join(concepts)}'] + ([f'econ:{econ}'] if econ else []) + ([f'map:{map}'] if map else [])
    fm = ['---', f'id: {id}', f'title: {title}', f'unit: {unit}', f'visuals: {" | ".join(vis)}'] + ([f'photo_from: {photo[1] if "/" in photo[1] else OLD + "/" + photo[1]}'] if photo else []) + ([f'builds_on: {pre}'] if pre else []) + ['---', '']
    sec = lambda h, ps: [f'## {h}', ''] + [p + '\n' for p in (ps if isinstance(ps, list) else [ps])]
    body = sec('Why it matters', why) + sec('The basic idea', basic) + sec('How it works', how) + sec('A closer look', closer) + sec('Watch out for', watch)
    qb = []
    for q in qs:
        t = q.get('t', 'short'); lines = [f'Type: {t}', f'Q: {q["q"]}']
        if t == 'order': lines.append('Items: ' + ' ; '.join(q['items']))
        else:
            lines.append(f'A: {q["a"]}')
            if q.get('also'): lines.append('Also: ' + ' ; '.join(q['also']))
        lines.append(f'Why: {q["why"]}'); qb.append('\n'.join(lines))
    first = basic if isinstance(basic, str) else basic[0]
    qb.append(f'Type: explain\nQ: In two to four sentences of your own, explain {title[0].lower() + title[1:]}, with one specific example.\nModel: {first}')
    open(os.path.join(OUT, f'{N[unit]:04d}-{id}.md'), 'w').write('\n'.join(fm + body) + '## Questions\n\n' + '\n\n'.join(qb) + '\n')
Q = lambda q, a, why, **k: dict(q=q, a=a, why=why, **k)
O = lambda q, items, why: dict(q=q, a='', why=why, t='order', items=items)

exec(rest)
json.dump({'id': NEW, **META, 'timeline': False,
           'units': [{'id': u, 'title': t, 'question': q, 'level': lv} for u, t, q, lv in UNITS]},
          open(os.path.join(OUT, 'course.json'), 'w'), indent=1, ensure_ascii=False)
print(NEW + ':', sum(1 for _ in glob.glob(os.path.join(OUT, '*.md'))), 'lessons')
# wire it in
p = os.path.join(ROOT, 'tools', 'import_legacy.py'); t = open(p).read()
if f"'{OLD}': '{NEW}'" not in t:
    t = re.sub(r"(MERGED = \{[^\n]*?)\}", lambda m: m.group(1) + f", '{OLD}': '{NEW}'" + '}', t, count=1); open(p, 'w').write(t)
p = os.path.join(ROOT, 'js', 'app.js'); t = open(p).read(); t2 = t.replace(f"['{OLD}', ", f"['{NEW}', ")
if t2 != t: open(p, 'w').write(t2)
p = os.path.join(ROOT, 'img', 'covers.json'); c = json.load(open(p))
if OLD in c and NEW not in c: c[NEW] = c[OLD]; json.dump(c, open(p, 'w'), indent=1, ensure_ascii=False)
