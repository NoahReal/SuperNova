"""Hand-written explanations layered onto the generated World Geography lessons.

tools/geo_intros/<lesson id>.md holds an optional first line `sources: Title => URL ;; ...`, then sections:
  ## Why it matters      replaces the generated one
  ## The basic idea      goes before The countries
  ## How to remember it  and  ## Watch out for  go before In context
  ## Questions           are added after the generated questions
tools/geo_course.py calls apply() after writing the course, so regenerating keeps them.
Run on its own:  python3 tools/geo_intros.py
"""
import glob, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'tools', 'geo_intros')

def parse(t):
    m = re.match(r'sources: *(.+)\n', t)
    src = m.group(1).strip() if m else ''
    parts = re.split(r'^## (.+)$', t, flags=re.M)
    return src, {parts[i].strip(): parts[i + 1].strip() for i in range(1, len(parts), 2)}

def apply(out=os.path.join(ROOT, 'content', 'world-geography')):
    n = 0
    for f in sorted(glob.glob(os.path.join(SRC, '*.md'))):
        lid = os.path.basename(f)[:-3]
        hits = glob.glob(os.path.join(out, f'*-{lid}.md'))
        if not hits: print('geo_intros: no lesson', lid); continue
        p = hits[0]; t = open(p, encoding='utf-8').read()
        if '## How to remember it' in t: continue                    # already applied
        src, s = parse(open(f, encoding='utf-8').read())
        head, body = t.split('\n---\n', 1)
        if src: head += '\nsources: ' + src
        def sec(name): return f'## {name}\n\n{s[name]}\n\n' if s.get(name) else ''
        if s.get('Why it matters'):
            body = re.sub(r'## Why it matters\n\n.*?\n\n(?=## )', lambda _: sec('Why it matters'), body, count=1, flags=re.S)
        body = body.replace('## The countries', sec('The basic idea') + '## The countries', 1)
        body = body.replace('## In context', sec('How to remember it') + sec('Watch out for') + '## In context', 1)
        if s.get('Questions'): body = body.rstrip('\n') + '\n\n' + s['Questions'] + '\n'
        open(p, 'w', encoding='utf-8').write(head + '\n---\n' + body); n += 1
    return n

if __name__ == '__main__':
    print('geo_intros: applied to', apply(), 'lessons')
