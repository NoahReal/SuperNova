"""Canada: history, government and prime ministers. One hand-written course that replaces the converted
Canadian history, civics and prime-ministers flashcards. Runs basic -> moderate -> advanced: the land and its
first peoples, how the country was built, how it is governed, and the people who led it."""
import glob, json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'content', 'canada')
OLD = 'canadian-history-government-geog'
os.makedirs(OUT, exist_ok=True)
for f in glob.glob(os.path.join(OUT, '*.md')): os.remove(f)
N = {}
UNITS = [
    ('land', 'The land', 'What is Canada made of, from coast to coast to coast?', 'basic'),
    ('first', 'First peoples', 'Who lived here first, and how did they live?', 'basic'),
    ('colony', 'New France and British North America', 'How did France and Britain fight over the northern half of a continent?', 'basic'),
    ('confed', 'Building a country', 'How did scattered colonies become one country stretching to the Pacific?', 'basic'),
    ('nation', 'From colony to nation', 'How did wars, depression and new social programs turn Canada into an independent nation?', 'moderate'),
    ('modern', 'Modern Canada', 'How did Quebec, the constitution and a changing population reshape Canada after 1960?', 'moderate'),
    ('pms', 'The prime ministers', 'Who has led Canada, and what did each leave behind?', 'moderate'),
    ('govt', 'How Parliament works', 'Who holds power in Ottawa, and how does a bill become law?', 'advanced'),
    ('courts', 'The constitution and the courts', 'What rights does the Charter protect, and who decides what it means?', 'advanced'),
    ('feds', 'Federalism and accountability', 'How is power shared between Ottawa, the provinces and Indigenous governments?', 'advanced'),
]
BASE = {u[0]: (i + 1) * 100 for i, u in enumerate(UNITS)}

def L(id, title, unit, concepts, why, basic, how, closer, watch, qs, pre=None, photo=None, map='Canada'):
    """photo: (alt, old lesson id) to borrow a checked photo from the old course."""
    N[unit] = N.get(unit, BASE[unit]) + 1
    vis = ([f'photo:{photo[0]}'] if photo else []) + [f'cmap:{" ; ".join(concepts)}'] + ([f'map:{map}'] if map else [])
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

for _p in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'canada_part*.py'))):
    exec(open(_p, encoding='utf-8').read())

json.dump({'id': 'canada', 'title': 'Canada: History, Government & Prime Ministers',
           'promise': 'The land and its first peoples, how colonies became a country, how Parliament, the courts and federalism work, and the prime ministers who led Canada from Macdonald to today.',
           'accent': '#7a4f2a', 'group': 'History', 'order': 2194, 'timeline': False,
           'units': [{'id': u, 'title': t, 'question': q, 'level': lv} for u, t, q, lv in UNITS]},
          open(os.path.join(OUT, 'course.json'), 'w'), indent=1, ensure_ascii=False)
print('canada:', sum(1 for _ in glob.glob(os.path.join(OUT, '*.md'))), 'lessons')
