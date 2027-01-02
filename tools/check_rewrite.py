"""Check one hand-written lesson file before it is built: python3 tools/check_rewrite.py FILE [FILE ...]
Works on tools/rewrites/<course>/<lesson>.md (front matter with title/sources) and content/<course>/*.md."""
import re, sys
NEED = ['Why it matters', 'The basic idea', 'How it works', 'Watch out for', 'Questions']
EMOJI = re.compile('[\U0001F300-\U0001FAFF\u2600-\u27BF]')
bad = 0
for f in sys.argv[1:]:
    t = open(f, encoding='utf-8').read(); probs = []
    m = re.match(r'^---\n(.*?)\n---\n(.*)$', t, re.S)
    if not m: print(f, 'NO FRONT MATTER'); bad += 1; continue
    head, body = m.groups()
    src = re.search(r'^sources: (.+)$', head, re.M)
    if not src or src.group(1).count('=> http') < 2: probs.append('needs at least 2 sources as "Title, Site => https://..." separated by " ;; "')
    secs = re.findall(r'^## (.+)$', body, re.M)
    for s in NEED:
        if s not in secs: probs.append(f'missing section "## {s}"')
    text, _, qs = body.partition('## Questions')
    words = len(re.findall(r"[\w']+", re.sub(r'^## .*$', '', text, flags=re.M)))
    if words < 255: probs.append(f'only {words} words before the questions (aim for 380-500)')
    if not re.search(r'^Example: [A-Z0-9*]', text, re.M): probs.append('needs a paragraph starting "Example: " with a capital letter')
    if EMOJI.search(t): probs.append('contains emoji')
    blocks = [b for b in re.split(r'\n\s*\n', qs.strip()) if b.strip()]
    if len(blocks) < 6: probs.append(f'only {len(blocks)} questions (need 6 to 8)')
    for i, b in enumerate(blocks, 1):
        kv = dict((l.split(':', 1)[0].strip(), l.split(':', 1)[1].strip()) for l in b.splitlines() if ':' in l)
        ty = kv.get('Type', '')
        if ty == 'gen' and 'Gen' in kv: continue   # unlimited practice problems (js/maths.js)
        if ty not in ('short', 'explain', 'order', 'recall'): probs.append(f'question {i}: Type must be short, explain, order or recall'); continue
        if ty == 'short':
            for k in ('Q', 'A', 'Choices', 'Why'):
                if k not in kv: probs.append(f'question {i}: missing {k}:')
            if 'Choices' in kv and len([c for c in kv['Choices'].split(';') if c.strip()]) != 3: probs.append(f'question {i}: Choices needs exactly 3 wrong answers separated by " ; "')
        if ty == 'explain' and ('Q' not in kv or 'Model' not in kv): probs.append(f'question {i}: explain needs Q: and Model:')
        if ty == 'order' and 'Items' not in kv: probs.append(f'question {i}: order needs Items:')
    if probs: bad += 1; print(f, '\n  - ' + '\n  - '.join(probs))
    else: print(f, 'OK', words, 'words')
sys.exit(1 if bad else 0)
