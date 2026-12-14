"""Chemistry & Physics: how matter, forces, energy, electricity and light work, explained through the things
around you. One hand-written course that replaces the converted everyday-science, pre-course chemistry and
pre-course physics flashcards. Runs basic -> moderate -> advanced."""
import glob, json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'content', 'chemistry-physics')
OLD = 'everyday-chemistry-physics'
os.makedirs(OUT, exist_ok=True)
for f in glob.glob(os.path.join(OUT, '*.md')): os.remove(f)
N = {}
UNITS = [
    ('matter', 'What everything is made of', 'What are atoms, elements and the states of matter?', 'basic'),
    ('motion', 'Forces and motion', 'Why do things move, speed up, slow down and fall?', 'basic'),
    ('energy', 'Energy and heat', 'What is energy, where does it go, and why does heat flow?', 'basic'),
    ('bonds', 'How atoms join', 'Why do atoms stick together, and why does it matter for water, salt and metal?', 'moderate'),
    ('reactions', 'Chemical reactions', 'How do substances change into new ones, and what controls how fast?', 'moderate'),
    ('kitchen', 'Acids, rust and fire', 'What chemistry is happening in your kitchen, garage and fireplace?', 'moderate'),
    ('machines', 'Momentum, pressure and machines', 'How do collisions, fluids and simple machines work?', 'moderate'),
    ('electricity', 'Electricity and magnetism', 'What is electricity, and how do motors and power stations work?', 'advanced'),
    ('waves', 'Waves, sound and light', 'How do sound and light travel, bend and carry information?', 'advanced'),
    ('frontiers', 'Heat engines, gases and the atom', 'How do fridges, pressure cookers, nuclear power and relativity work?', 'advanced'),
]
BASE = {u[0]: (i + 1) * 100 for i, u in enumerate(UNITS)}

def L(id, title, unit, concepts, why, basic, how, closer, watch, qs, pre=None, photo=None, map=None):
    """photo: (alt, old lesson id) to borrow a checked photo from the old course."""
    N[unit] = N.get(unit, BASE[unit]) + 1
    vis = ([f'photo:{photo[0]}'] if photo else []) + [f'cmap:{" ; ".join(concepts)}'] + ([f'map:{map}'] if map else [])
    fm = ['---', f'id: {id}', f'title: {title}', f'unit: {unit}', f'visuals: {" | ".join(vis)}'] + ([f'photo_from: {OLD}/{photo[1]}'] if photo else []) + ([f'builds_on: {pre}'] if pre else []) + ['---', '']
    sec = lambda h, ps: [f'## {h}', ''] + [p + '\n' for p in (ps if isinstance(ps, list) else [ps])]
    body = sec('Why it matters', why) + sec('The basic idea', basic) + sec('How it works', how) + sec('In everyday life', closer) + sec('Watch out for', watch)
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

for _p in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'chemphys_part*.py'))):
    exec(open(_p, encoding='utf-8').read())

json.dump({'id': 'chemistry-physics', 'title': 'Chemistry & Physics',
           'promise': 'How atoms bond, why reactions happen, how forces, energy, electricity and light work, explained through batteries, rust, fridges, lenses and the rest of everyday life.',
           'accent': '#2a6b73', 'group': 'Science', 'order': 6152, 'timeline': False,
           'units': [{'id': u, 'title': t, 'question': q, 'level': lv} for u, t, q, lv in UNITS]},
          open(os.path.join(OUT, 'course.json'), 'w'), indent=1, ensure_ascii=False)
print('chemistry-physics:', sum(1 for _ in glob.glob(os.path.join(OUT, '*.md'))), 'lessons')
