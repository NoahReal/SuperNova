"""Computer Science, Software & Security: how computers run code, how to think in programs, algorithms and data
structures, networks and the web, security and the limits of computing. One hand-written course that replaces
the converted CS fundamentals, software-cloud-security and pre-course flashcards."""
import glob, json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'content', 'computer-science')
OLD = 'computer-science-fundamentals'
os.makedirs(OUT, exist_ok=True)
for f in glob.glob(os.path.join(OUT, '*.md')): os.remove(f)
N = {}
UNITS = [
    ('machine', 'Inside the machine', 'What actually happens inside a computer when it runs code?', 'basic'),
    ('programming', 'Thinking in programs', 'What are the building blocks every programming language shares?', 'basic'),
    ('algorithms', 'Algorithms and efficiency', 'How do we solve problems step by step, and how do we know if a solution is fast?', 'moderate'),
    ('data', 'Data structures and databases', 'How should data be organised so programs can use it quickly?', 'moderate'),
    ('networks', 'Networks, the web and the cloud', 'How does information travel across the internet to your screen?', 'moderate'),
    ('security', 'Security', 'How are systems attacked, and how are they defended?', 'advanced'),
    ('limits', 'Limits and frontiers', 'What can computers never do, and what is AI actually doing?', 'advanced'),
]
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

for _p in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cs_part*.py'))):
    exec(open(_p, encoding='utf-8').read())

json.dump({'id': 'computer-science', 'title': 'Computer Science, Software & Security',
           'promise': 'How computers run code, the building blocks of programming, algorithms and data structures, how the internet and the cloud work, how systems are attacked and defended, and what computers can never do.',
           'accent': '#2a6b73', 'group': 'Science', 'order': 6208, 'timeline': False,
           'units': [{'id': u, 'title': t, 'question': q, 'level': lv} for u, t, q, lv in UNITS]},
          open(os.path.join(OUT, 'course.json'), 'w'), indent=1, ensure_ascii=False)
print('computer-science:', sum(1 for _ in glob.glob(os.path.join(OUT, '*.md'))), 'lessons')
