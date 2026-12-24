"""Build-time clean-up of the generated quiz wording, for every course, whichever script wrote it.

Each question keeps a fixed number `k` (its place in the lesson before this pass), so saved reviews
still point at the right question after questions are dropped.

- Basic lessons: no written-explanation questions (the quiz already skipped them).
- Moderate and Advanced: at most one, hand-written ones first, reworded so it names the topic
  instead of opening "In two to four sentences of your own".
- The picture question gets a plain wording, varied by lesson.
"""
import re, zlib, os

# hand-written wording for the written question, by course/lesson (tools/explain_q.txt)
HAND = {}
_p = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'explain_q.txt')
if os.path.exists(_p):
    for _ln in open(_p, encoding='utf-8'):
        if '|' in _ln and not _ln.startswith('#'): _k, _v = _ln.rstrip('\n').split('|', 1); HAND[_k.strip()] = _v.strip()

TWO_FOUR = re.compile(r'^In two to four sentences of your own[,:]?\s*', re.I)
MAIN = re.compile(r'^In two to four sentences of your own, explain the main ideas of this lesson \((.+?)\)\.?$', re.I)
TITLE_EX = re.compile(r'^In two to four sentences of your own, explain (.+?), with (one specific example|an example from everyday life)\.?$', re.I)
HAPPEN = re.compile(r'^In two to four sentences of your own: (.+?)\. What (happened|was it), and why does it matter\?$', re.I)
MAKES = re.compile(r'^In two to four sentences of your own, explain what makes (.+?) important\.?$', re.I)
COMPARE = re.compile(r'^Compare (.+?) and (.+?)\. What is each one, and what is the key difference between them\?$', re.I)
PICTURE = 'The picture shows one of the ideas from this lesson. Which one?'

IDENT = re.compile(r'^(.+?)\s*\.?\s*Which ([a-z ]+?) is this\?$')
def VAGUE(q):
    """A "which player is this?" clue too thin to pin one answer down ("Strong, sharpshooting guard.")."""
    m = IDENT.match(q['q'].strip())
    return bool(m) and len(re.findall(r"[\w'-]+", m.group(1))) < 6

def because(q, l):
    """A reason for the answer: the lesson's own sentence that says it."""
    a = str(q.get('a') or '').strip()
    if len(a) < 3: return ''
    key = re.sub(r'\s*\(.*?\)', '', a).lower()
    for sec in l['sections']:
        for p in sec['p']:
            if p.startswith('In this lesson') or key not in p.lower(): continue
            for x in re.split(r'(?<=[.!?])\s+(?=[A-Z])', p):
                if key in x.lower() and x.strip().rstrip('.') .lower() != q['q'].strip().rstrip('?').lower():
                    return x.strip() if x.strip().endswith(('.', '!', '?')) else x.strip() + '.'
    return ''

def pick(key, options):
    return options[zlib.crc32(key.encode()) % len(options)]

def cap(s):
    return s[:1].upper() + s[1:]

def proper(t, body):
    """Give back a capital the generators took away ("explain confucianism" when the lesson says "Confucianism")."""
    def fix(m):
        w = m.group(0)
        return w[:1].upper() + w[1:] if (w[:1].upper() + w[1:]) in body and not re.search(r'(?<![.!?] )\b' + re.escape(w) + r'\b', body) else w
    return re.sub(r"\b[a-z][a-z'-]{3,}\b", fix, t)

def reword(q, key, body=''):
    """(rank, new wording): lower rank = a better question to keep."""
    t = q['q'].strip()
    m = TITLE_EX.match(t)
    if m:
        x = m.group(1); everyday = 'everyday' in m.group(2)
        ex = 'an everyday example' if everyday else 'one example'
        return 1, f'Explain {x} in your own words, with {ex}.'
    m = HAPPEN.match(t)
    if m:
        x = m.group(1)
        if m.group(2).lower() == 'was it':
            return 1, f'Explain {x}: what it was, and why it matters.'
        return 1, pick(key, [f'What happened in {x}, and why does it matter?', f'Explain {x} in your own words: what happened, and why does it matter?'])
    m = COMPARE.match(t)
    if m:
        a, b = m.group(1), m.group(2)
        return 5, pick(key, [f"What's the difference between {a} and {b}?", f'How is {a} different from {b}?',
                             f'{a} or {b}: what sets them apart?'])
    m = MAKES.match(t)
    if m:
        return 3, pick(key, [f'Why do {m.group(1)} matter?', f'Pick one of {m.group(1)} and say why it matters.'])
    m = MAIN.match(t)
    if m:
        names = m.group(1)
        return 2, pick(key, [f'Pick one of these and explain it in your own words: {names}.',
                             f'Choose one idea from this lesson ({names}) and explain why it matters.'])
    m = re.match(r'^(.+?)\. What (is it|was it|happened), and why does it matter\?$', TWO_FOUR.sub('', t))
    if m and len(m.group(1)) < 80:
        x = m.group(1).rstrip('?')
        return 1, (f'What happened in {x}, and why does it matter?' if m.group(2) == 'happened' else f'Explain {x}: what {"it was" if m.group(2).startswith("was") else "it is"}, and why it matters.')
    if TWO_FOUR.match(t):                                   # hand-written, with the stock opening
        rest = TWO_FOUR.sub('', t)
        return 0, cap(rest)
    return 0, t                                             # hand-written already

def polish(lessons, cid):
    for l in lessons:
        for k, q in enumerate(l['questions']): q.setdefault('k', k)
        keep, best = [], None
        body = ' '.join(p for sec in l['sections'] for p in sec['p'])
        for q in l['questions']:
            key = f'{cid}/{l["id"]}/{q["k"]}'
            if q['type'] == 'explain':
                if l.get('level') == 'basic': continue
                rank, text = reword(q, key)
                text = proper(text, body)
                if f'{cid}/{l["id"]}' in HAND: rank, text = -1, HAND[f'{cid}/{l["id"]}']
                if best is None or rank < best[0]: best = (rank, text, q)
                continue
            if q['q'] == PICTURE:
                q['q'] = pick(key, ['What does this photo show?', 'Which of these is in the picture?', 'Name what the picture shows.'])
            keep.append(q)
        if best and best[0] >= 2: best = None                  # list-of-topics and compare templates: dropped, the short questions cover them
        if best:
            best[2]['q'] = re.sub(r'\?\.', '?', best[1]); keep.append(best[2])
        keep.sort(key=lambda q: q['k'])
        vague = [q for q in keep if VAGUE(q)]
        if len(keep) - len(vague) >= 3: keep = [q for q in keep if q not in vague]
        for q in keep:
            if not (q.get('why') or '').strip() and q['type'] in ('short', 'recall'): q['why'] = because(q, l)
        l['questions'] = keep

def repeats(courses, limit=5):
    """Sentences used more than `limit` times across the site's lessons, with capitalised names and numbers counted as the same word."""
    seen = {}
    for cid, lessons in courses:
        for l in lessons:
            for s in l['sections']:
                for p in s['p']:
                    if p.startswith('In this lesson: '): continue          # the topic line, not body text
                    for x in re.split(r'(?<=[.!?])\s+', p):
                        if len(x) < 40: continue
                        shape = re.sub(r'\d+', '0', re.sub(r"\b[A-Z][\w'.-]*", 'X', x))
                        if shape.count('X') > len(shape.split()) * 0.6: continue     # a list of names, not a sentence
                        if ':' in x[:60] and len(re.findall(r'\b[a-z][a-z]+\b', shape.split(':', 1)[1])) < 5: continue   # a data row ("Zambia: capital Lusaka, ...")
                        e = seen.setdefault(shape, [0, x, set()]); e[0] += 1; e[2].add(cid)
    return sorted(((n, ex, sorted(cs)) for n, ex, cs in seen.values() if n > limit), reverse=True)

def factline(t):
    """A "Name: fact" line rather than a sentence: the part before the colon is just a name."""
    m = re.match(r'^([^.]{1,60}): ', t)
    return bool(m) and not [w for w in re.findall(r'\b[a-z]{3,}\b', m.group(1)) if w not in ('the', 'and', 'for', 'from')]

def summary(l, meta_summary=''):
    """The lesson's point in one sentence, shown under its title: written by hand when there is one,
    otherwise the first sentence of The basic idea when that reads as a real sentence (not a "Name: fact" line)."""
    if meta_summary: return meta_summary.strip()
    sec = next((x for x in l['sections'] if x['h'] in ('The basic idea', 'The idea')), None)
    if not sec or not sec['p']: return ''
    first = re.split(r'(?<=[.!?])\s+(?=[A-Z])', sec['p'][0].strip())[0]
    if len(first.split()) < 8 or len(first) > 220 or factline(first) or first.startswith('In this lesson') or first.endswith('?'): return ''
    return first

def recap(l):
    """3 to 5 points for "Now you know": the first sentence of each teaching section, in order."""
    out = []
    for sec in l['sections']:
        if sec['h'] in ('Why it matters', 'In context', 'Questions') or not sec['p']: continue
        for p in sec['p']:
            if p.startswith(('In this lesson', 'Example: ')) or factline(p): continue
            first = re.split(r'(?<=[.!?])\s+(?=[A-Z])', p.strip())[0]
            if 5 <= len(first.split()) <= 40 and not first.endswith('?') and first not in out: out.append(first)
            break
    return out[:5] if len(out) >= 3 else []
