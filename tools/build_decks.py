"""Build the encyclopedia decks: tools/decks/*.txt -> data/deck-<id>.json and data/decks.json.
python3 tools/build_decks.py [deck ...]   prints problems; exits 1 if there are any. Format: tools/DECK_BRIEF.md"""
import re, sys, os, glob, json, unicodedata, collections
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EMOJI = re.compile('[\U0001F300-\U0001FAFF\u2600-\u27BF]')
def norm(s): return re.sub(r'[^a-z0-9]+', ' ', ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn')).strip()
def pairs(s, sep=';'): return dict((x.split('=', 1)[0].strip(), x.split('=', 1)[1].strip()) for x in s.split(sep) if '=' in x)
def split(s): return [x.strip() for x in s.split(' | ')]
def parse(path):
    did = os.path.basename(path)[:-4]; probs = []; D = {'id': did}; cards = []; lists = []; cur = None; mode = 'head'
    for n, raw in enumerate(open(path, encoding='utf-8'), 1):
        l = raw.rstrip('\n').strip()
        if not l: continue
        if EMOJI.search(l): probs.append(f'line {n}: emoji')
        if '\u2014' in l: probs.append(f'line {n}: em dash')
        if l.startswith('@ '):
            p = split(l[2:]); mode = 'card'
            if len(p) < 2: probs.append(f'line {n}: a card needs "kind | Name"'); continue
            cur = {'k': p[0], 'n': p[1], 't': 2, 'a': [], 'f': {}, 'c': [], 'w': ''}
            for x in p[2:]:
                if ':' not in x: probs.append(f'line {n}: "{x}" is not "field: value"'); continue
                k, v = [y.strip() for y in x.split(':', 1)]
                if k == 'tier': cur['t'] = int(v) if v in '123' else probs.append(f'line {n}: tier must be 1, 2 or 3') or 2
                elif k == 'also': cur['a'] = [y.strip() for y in v.split(',') if y.strip()]
                elif k == 'spot':
                    try: cur['xy'] = [float(y) for y in v.split(',')]; assert len(cur['xy']) == 2 and all(0 <= y <= 100 for y in cur['xy'])
                    except Exception: probs.append(f'line {n}: spot must be "x,y" from 0 to 100'); cur.pop('xy', None)
                elif v: cur['f'][k] = v
            cur['line'] = n; cards.append(cur)
        elif l.startswith('# '):
            p = split(l[2:]); mode = 'list'
            if len(p) < 3 or '{k}' not in p[2]: probs.append(f'line {n}: a list needs "Title | id | question with {{k}}"'); p = (p + ['', '', ''])[:3]
            cur = {'title': p[0], 'id': p[1], 'q': p[2], 'ordered': len(p) > 3 and p[3] == 'ordered', 'items': []}; lists.append(cur)
        elif mode == 'card' and l.startswith('- '): cur['c'].append(l[2:].strip())
        elif mode == 'card' and l.startswith('= '): cur['w'] = l[2:].strip()
        elif mode == 'list' and ' = ' in l:
            k, v = l.split(' = ', 1); p = split(v); it = [k.strip(), p[0]]
            al = [y.strip() for x in p[1:] if x.startswith('also:') for y in x[5:].split(',') if y.strip()]
            if al: it.append(al)
            cur['items'].append(it)
        elif mode == 'head' and ':' in l: k, v = l.split(':', 1); D[k.strip()] = v.strip()
        else: probs.append(f'line {n}: not understood: {l[:60]}')
    for k in ('title', 'group', 'blurb', 'kinds', 'sources'):
        if not D.get(k): probs.append(f'missing "{k}:" at the top')
    kinds, fields, ask = pairs(D.get('kinds', '')), pairs(D.get('fields', '')), pairs(D.get('ask', ''))
    seen = {}; owner = collections.defaultdict(set)
    for c in cards:
        key = c['k'] + '|' + norm(c['n'])
        if key in seen: probs.append(f"line {c['line']}: {c['n']} is already on line {seen[key]}")
        seen[key] = c['line']
        for a in [c['n']] + c['a']: owner[c['k'], norm(a)].add(c['n'])
    for c in cards:
        L = f"line {c['line']} ({c['n']})"
        if c['k'] not in kinds: probs.append(f"{L}: kind \"{c['k']}\" is not in kinds")
        if not 4 <= len(c['c']) <= 5: probs.append(f"{L}: {len(c['c'])} clues, needs 4 or 5")
        if not c['w']: probs.append(f'{L}: no "= " line')
        for k in c['f']:
            if k not in fields: probs.append(f'{L}: field "{k}" is not in fields')
        for a in c['a']:
            if len(owner[c['k'], norm(a)]) > 1: probs.append(f"{L}: \"{a}\" is also accepted for {', '.join(owner[c['k'], norm(a)] - {c['n']})}")
        person = c['k'] in ('player', 'person', 'leader', 'scientist', 'artist', 'thinker', 'writer')
        bad = {norm(x) for x in [c['n']] + c['a']} | ({norm(c['n']).split()[-1]} if person and norm(c['n']) else set())
        bad = {b for b in bad if len(b) > 2}
        for i, q in enumerate(c['c'], 1):
            if len(q) > 150: probs.append(f'{L}: clue {i} is {len(q)} characters')
            for b in bad:
                if re.search(rf'\b{re.escape(b)}\b', norm(q)): probs.append(f'{L}: clue {i} gives away "{b}"')
    lid = set()
    for l in lists:
        if l['id'] in lid: probs.append(f"list id {l['id']} used twice")
        lid.add(l['id']); ks = [i[0] for i in l['items']]
        if len(ks) < 5: probs.append(f"list \"{l['title']}\": only {len(ks)} items")
        for k, n in collections.Counter(ks).items():
            if n > 1: probs.append(f"list \"{l['title']}\": key {k} appears {n} times")
    warn = [f'field {k}: "{v}" used once' for k in ask for v, n in collections.Counter(c['f'][k] for c in cards if k in c['f']).items() if n == 1]
    src = [dict(zip(('t', 'u'), x.rsplit(' => ', 1))) for x in D.get('sources', '').split(' ;; ') if ' => http' in x]
    for c in cards: del c['line']; [c.pop(k) for k in ('a', 'f') if not c[k]]
    out = {'id': did, 'title': D.get('title', did), 'group': D.get('group', ''), 'course': D.get('course', ''), 'accent': D.get('accent', '#2f5d7c'), 'blurb': D.get('blurb', ''),
           'kinds': kinds, 'fields': fields, 'ask': ask, 'sources': src, 'cards': cards, 'lists': lists}
    return out, probs, warn
if __name__ == '__main__':
    only = sys.argv[1:]; idx = []; bad = 0
    for p in sorted(glob.glob(os.path.join(ROOT, 'tools', 'decks', '*.txt'))):
        did = os.path.basename(p)[:-4]
        if only and did not in only: continue
        d, probs, warn = parse(p); n = collections.Counter(c['k'] for c in d['cards']); tiers = collections.Counter(c['t'] for c in d['cards'])
        print(f"{did}: {len(d['cards'])} cards {dict(n)}, tiers {dict(sorted(tiers.items()))}, {len(d['lists'])} lists with {sum(len(l['items']) for l in d['lists'])} entries, {len(d['sources'])} sources, {len(probs)} problems")
        for x in probs[:60]: print('  -', x)
        if only and warn: print('  (single-use values, fix if it is a spelling difference: ' + '; '.join(warn[:25]) + ')')
        bad += len(probs)
        if only: continue
        if probs: continue
        if not d['lists'] and not only: print(f'{did}: not finished (no lists yet), left off the site'); continue
        json.dump(d, open(os.path.join(ROOT, 'data', f'deck-{did}.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
        idx.append({k: d[k] for k in ('id', 'title', 'group', 'course', 'accent', 'blurb')} | {'n': len(d['cards']) + sum(len(l['items']) for l in d['lists']), 'cards': len(d['cards']), 'kinds': [[k, d['kinds'].get(k, k), v] for k, v in n.items()], 'lists': len(d['lists'])})
    if not only: json.dump(idx, open(os.path.join(ROOT, 'data', 'decks.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
    sys.exit(1 if bad else 0)
