"""Practice labs: tools/labs/<course>/<lesson>.md -> the lab attached to that lesson by tools/build.py."""
import os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANGS = ('html', 'js', 'ts', 'react', 'python', 'sql', 'sheet')
def load(path):
    t = open(path, encoding='utf-8').read(); m = re.match(r'^---\n(.*?)\n---\n(.*)$', t, re.S); probs = []
    if not m: return None, ['no front matter']
    lab = {k.strip(): v.strip() for k, v in (l.split(':', 1) for l in m.group(1).splitlines() if ':' in l)}
    parts = re.split(r'^## (Start|Setup|Solution|Checks|Hint)\s*$', m.group(2), flags=re.M)
    sec = {parts[i].lower(): parts[i + 1].strip() for i in range(1, len(parts), 2)}
    for k in ('start', 'setup', 'solution'):
        if k in sec:
            c = re.match(r'^```[a-z]*\n(.*?)\n?```$', sec[k], re.S)
            if not c: probs.append(f'{k} must be one ``` block'); continue
            lab[k] = c.group(1)
    lab['hint'] = ' '.join(sec.get('hint', '').split()); lab['checks'] = []
    for l in sec.get('checks', '').splitlines():
        if not l.strip(): continue
        d, s, x = l.strip().partition(' => ')
        if not d.startswith('- ') or not x.strip(): probs.append('check line must be "- what it checks => test": ' + l); continue
        lab['checks'].append({'d': d[2:].strip(), 't': x.strip()})
    if lab.get('lang') not in LANGS: probs.append('lang must be one of ' + ', '.join(LANGS))
    for k in ('title', 'goal', 'start', 'solution', 'hint'):
        if not lab.get(k): probs.append('missing ' + k)
    if not 2 <= len(lab['checks']) <= 6: probs.append('needs 2 to 6 checks')
    if lab.get('width'): lab['width'] = int(lab['width'])
    return lab, probs
def labs(course):
    d = os.path.join(ROOT, 'tools', 'labs', course); out = {}
    for f in sorted(os.listdir(d)) if os.path.isdir(d) else []:
        if f.endswith('.md'):
            lab, p = load(os.path.join(d, f))
            if p: raise SystemExit(f'{course}/{f}: ' + '; '.join(p))
            out[f[:-3]] = lab
    return out
