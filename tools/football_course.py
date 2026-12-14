"""Football (soccer): the rules, positions and tactics, how the game is organised, the great clubs and players,
and its history from 1863 to the 2026 World Cup. One hand-written course that replaces the converted
football flashcards. No photos of real players or club crests: diagrams and maps instead."""
import glob, json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'content', 'football')
OLD = 'football-soccer'
os.makedirs(OUT, exist_ok=True)
for f in glob.glob(os.path.join(OUT, '*.md')): os.remove(f)
N = {}
UNITS = [
    ('game', 'How the game works', 'What are the rules, and why do they matter?', 'basic'),
    ('positions', 'Positions and tactics', 'What does each player do, and how do teams line up?', 'basic'),
    ('world', 'How football is organised', 'Who runs football, and how do leagues and cups fit together?', 'basic'),
    ('clubs', 'The great clubs and rivalries', 'Which clubs matter most, and why do their fans hate each other?', 'moderate'),
    ('legends', 'The greatest players', 'Who are the players every fan argues about?', 'moderate'),
    ('history', 'Trophies and history', 'How did the game grow, and who has won what?', 'advanced'),
    ('business', 'Money, managers and the modern game', 'How have money, coaching and data changed football?', 'advanced'),
]
BASE = {u[0]: (i + 1) * 100 for i, u in enumerate(UNITS)}

def L(id, title, unit, concepts, why, basic, how, closer, watch, qs, pre=None, photo=None, map=None, econ=None):
    """photo: (alt, old lesson id) to borrow a checked photo from the old course."""
    N[unit] = N.get(unit, BASE[unit]) + 1
    vis = ([f'photo:{photo[0]}'] if photo else []) + [f'cmap:{" ; ".join(concepts)}'] + ([f'econ:{econ}'] if econ else []) + ([f'map:{map}'] if map else [])
    fm = ['---', f'id: {id}', f'title: {title}', f'unit: {unit}', f'visuals: {" | ".join(vis)}'] + ([f'photo_from: {OLD}/{photo[1]}'] if photo else []) + ([f'builds_on: {pre}'] if pre else []) + ['---', '']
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

for _p in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'football_part*.py'))):
    exec(open(_p, encoding='utf-8').read())

json.dump({'id': 'football', 'title': 'Football (Soccer)',
           'promise': 'The world\'s most popular sport from the ground up: the rules and offside, positions and tactics, how leagues and cups work, the great clubs and players, and the history of the World Cup through Spain\'s win in 2026.',
           'accent': '#2f6f4f', 'group': 'Sports', 'order': 100, 'timeline': False,
           'units': [{'id': u, 'title': t, 'question': q, 'level': lv} for u, t, q, lv in UNITS]},
          open(os.path.join(OUT, 'course.json'), 'w'), indent=1, ensure_ascii=False)
print('football:', sum(1 for _ in glob.glob(os.path.join(OUT, '*.md'))), 'lessons')
