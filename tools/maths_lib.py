"""Helper to write Maths Foundations lessons as Markdown. Run tools/maths_course.py to regenerate."""
import os
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'content', 'maths-foundations')
N = [0]

def M(id, title, unit, vis, gens, why, basic, how, deeper, mistakes, qs, pre=None):
    """vis: list of visuals; gens: list of (label, generator); qs: concept questions as dicts (q, a, also, ch, why, t)."""
    N[0] += 1
    fm = ['---', f'id: {id}', f'title: {title}', f'unit: {unit}', f'visuals: {" | ".join(vis + ["links"])}']
    if pre: fm.append(f'builds_on: {pre}')
    fm.append('---')
    body = ['', '## Why it matters', '', why, '', '## The basic idea', '', basic, '', '## How it works', '', how, '', '## Going deeper', '', deeper, '', '## Common mistakes', '', mistakes, '', '## Questions', '']
    qb = []
    for label, g in gens:
        qb.append(f'Type: gen\nQ: {label}\nGen: {g}')
    for q in qs:
        lines = [f'Type: {q.get("t", "short")}', f'Q: {q["q"]}', f'A: {q["a"]}']
        if q.get('also'): lines.append('Also: ' + ' ; '.join(q['also']))
        if q.get('ch'): lines.append('Choices: ' + ' ; '.join(q['ch']))
        lines.append(f'Why: {q["why"]}')
        qb.append('\n'.join(lines))
    qb.append(f'Type: explain\nQ: In your own words, explain {title[0].lower() + title[1:]}: what it means and how you do it.\nModel: {basic}')
    open(os.path.join(OUT, f'{N[0]:02d}-{id}.md'), 'w').write('\n'.join(fm + body) + '\n\n'.join(qb) + '\n')
