import os
OUT = '/home/claude/supernova/content/empires'
os.makedirs(OUT, exist_ok=True)
N = [0]
def L(id, title, when, unit, photo, why, basic, how, deeper, context, qs, mp=None, pre=None, bridge=None):
    N[0] += 1
    vis = []
    if photo: vis.append('photo:' + photo)
    if mp: vis.append('map:' + ' ; '.join(mp))
    vis.append('links')
    fm = ['---', f'id: {id}', f'title: {title}', f'when: {when}', f'unit: {unit}', f'visuals: {" | ".join(vis)}']
    if pre: fm.append(f'builds_on: {pre}')
    if bridge: fm.append(f'bridge: {bridge}')
    fm.append('---')
    body = ['', '## Why it matters', '', why, '', '## The basic idea', '', basic, '', '## How it works', '', how, '', '## Going deeper', '', deeper, '', '## In context', '', context, '', '## Questions', '']
    qb = []
    for q in qs:
        t = q.get('t', 'short')
        lines = [f'Type: {t}', f'Q: {q["q"]}']
        if t == 'order': lines.append('Items: ' + ' ; '.join(q['items']))
        else:
            lines.append(f'A: {q["a"]}')
            if q.get('also'): lines.append('Also: ' + ' ; '.join(q['also']))
            if q.get('ch'): lines.append('Choices: ' + ' ; '.join(q['ch']))
        lines.append(f'Why: {q["why"]}')
        qb.append('\n'.join(lines))
    first = basic.split('. ')
    qb.append(f'Type: explain\nQ: In two to four sentences of your own: {title[0].lower() + title[1:]}. What was it, and why does it matter?\nModel: {basic} {why.split(". ")[0]}.')
    open(os.path.join(OUT, f'{N[0]:02d}-{id}.md'), 'w').write('\n'.join(fm + body) + '\n\n'.join(qb) + '\n')
