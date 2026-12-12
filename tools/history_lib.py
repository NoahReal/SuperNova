"""Helper for hand-written World History lessons (Moderate and Advanced levels). Run tools/history_deep.py."""
import os
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'content', 'history')
N = {}
# Files are numbered by unit so each unit stays together and levels run Basic, Moderate, Advanced.
BASE = {'olddepth': 300, 'nations': 320, 'century': 340, 'genocide': 370, 'historians': 400, 'forces': 420, 'compare': 450, 'debates': 480}
def H(id, title, when, unit, photo, why, basic, how, deeper, context, qs, mp=None, pre=None, read=None, fn=None):
    if not fn: N[unit] = N.get(unit, BASE[unit]) + 1
    vis = (['photo:' + photo] if photo else []) + (['map:' + ' ; '.join(mp)] if mp else []) + ['links']
    fm = ['---', f'id: {id}', f'title: {title}', f'when: {when}', f'unit: {unit}', f'visuals: {" | ".join(vis)}'] + ([f'builds_on: {pre}'] if pre else []) + ['---']
    body = ['', '## Why it matters', '', why, '', '## The basic idea', '', basic, '', '## How it works', '', how, '', '## Going deeper', '', deeper, '', '## In context', '', context + (f' Further reading: {read}.' if read else ''), '', '## Questions', '']
    qb = []
    for q in qs:
        t = q.get('t', 'short'); lines = [f'Type: {t}', f'Q: {q["q"]}']
        if t == 'order': lines.append('Items: ' + ' ; '.join(q['items']))
        else:
            lines.append(f'A: {q["a"]}')
            if q.get('also'): lines.append('Also: ' + ' ; '.join(q['also']))
            if q.get('ch'): lines.append('Choices: ' + ' ; '.join(q['ch']))
        lines.append(f'Why: {q["why"]}'); qb.append('\n'.join(lines))
    qb.append(f'Type: explain\nQ: In two to four sentences of your own: {title[0].lower() + title[1:]}. What happened, and why does it matter?\nModel: {basic}')
    open(os.path.join(OUT, fn or f'{N[unit]}-{id}.md'), 'w').write('\n'.join(fm + body) + '\n\n'.join(qb) + '\n')
