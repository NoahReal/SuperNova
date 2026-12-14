"""Biology, Genetics & Immunology: cells, the chemistry of life, DNA and genes, heredity and evolution,
biotechnology and the immune system. One hand-written course that replaces the converted molecular biology
and pre-course biology flashcards."""
import glob, json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'content', 'biology')
OLD = 'molecular-biology-genetics-immun'
os.makedirs(OUT, exist_ok=True)
for f in glob.glob(os.path.join(OUT, '*.md')): os.remove(f)
N = {}
UNITS = [
    ('cells', 'Cells: the units of life', 'What is a cell, and how does it stay alive?', 'basic'),
    ('energy', 'The chemistry of life', 'What are living things made of, and where do they get energy?', 'basic'),
    ('dna', 'DNA and genes', 'How does DNA store instructions, and how are they read?', 'moderate'),
    ('heredity', 'Heredity and evolution', 'How are traits passed on, and how do species change?', 'moderate'),
    ('biotech', 'Reading and editing genomes', 'How do scientists copy, read and change DNA?', 'advanced'),
    ('immune', 'The immune system', 'How does your body recognise and fight invaders?', 'advanced'),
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

for _p in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'bio_part*.py'))):
    exec(open(_p, encoding='utf-8').read())

json.dump({'id': 'biology', 'title': 'Biology, Genetics & Immunology',
           'promise': 'From cells and the chemistry of life to DNA, genes and heredity, evolution, the biotechnology that reads and edits genomes, and how your immune system recognises and fights invaders.',
           'accent': '#2a6b73', 'group': 'Science', 'order': 6188, 'timeline': False,
           'units': [{'id': u, 'title': t, 'question': q, 'level': lv} for u, t, q, lv in UNITS]},
          open(os.path.join(OUT, 'course.json'), 'w'), indent=1, ensure_ascii=False)
print('biology:', sum(1 for _ in glob.glob(os.path.join(OUT, '*.md'))), 'lessons')
