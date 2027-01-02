"""Build a lesson's own chart from the facts in its text, for lessons that would otherwise repeat another lesson's picture.

Facts are paragraphs shaped "Name: what to know". From them:
  counts  "18 titles", "four-time champion", "six Stanley Cups"  -> a bar chart, one bar per name
  winners "Who was the winner of NBA Finals 1984? Boston Celtics." -> titles per team across the years shown
  years   the first year in each fact                              -> a timeline of the names
Everything shown comes from the lesson's own sentences, so the chart always agrees with the text.
"""
import re, collections

WORDS = {w: i for i, w in enumerate('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split())}
NUM = r'(?<![\d,.-])\b(\d{1,3}|' + '|'.join(WORDS) + r')\b'
UNITS = [  # (regex for the noun, label for the chart's unit)
    (r'stanley cups?', 'Stanley Cups'), (r'super bowls?', 'Super Bowls'), (r'grey cups?', 'Grey Cups'), (r'world series(?: titles)?', 'World Series titles'),
    (r'ballons? d.or', "Ballon d'Or awards"), (r'champions league(?: titles)?', 'Champions League titles'), (r'world cups?', 'World Cups'),
    (r'(?:nba |league |national |world |major |grand slam )?(?:titles|championships)', 'titles'), (r'mvps?(?: awards)?', 'MVP awards'),
    (r'(?:olympic )?gold medals', 'Olympic gold medals'), (r'majors', 'majors'), (r'grand slams', 'Grand Slam titles'), (r'rings', 'titles'), (r'cups', 'Cups won'), (r'conn smythes?(?: trophies)?', 'Conn Smythe trophies'), (r'hart trophies', 'Hart trophies'), (r'cy youngs?(?: awards)?', 'Cy Young awards'), (r'gold gloves?', 'Gold Gloves'),
]
FACT = re.compile(r'^([^:?]{3,60}):\s+(.+)$')

def num(x):
    x = x.lower(); return int(x) if x.isdigit() else WORDS.get(x)

def facts(lesson):
    out = []
    for s in lesson['sections']:
        for p in s['p']:
            m = FACT.match(p.strip())
            if m and not m.group(1).lower().startswith(('in this lesson', 'note', 'tip', 'example')): out.append((m.group(1).strip(), m.group(2)))
    return out

def counts(fs):
    got = collections.defaultdict(dict)
    for name, text in fs:
        t = text.lower()
        for rx, label in UNITS:
            m = re.search(NUM + r'[- ](?:time |straight |consecutive )?' + rx + r'\b', t) or re.search(NUM + r'-time (?:' + rx + r'|champion)', t)
            if m and num(m.group(1)) is not None and 0 < num(m.group(1)) < 200:
                got[label].setdefault(name, num(m.group(1))); break
        else:
            m = re.search(NUM + r'-time (?:nba |nhl |world |league )?champion', t)
            if m and num(m.group(1)): got['titles'].setdefault(name, num(m.group(1)))
    if not got: return None
    label, rows = max(got.items(), key=lambda kv: len(kv[1]))
    if len(rows) < 3: return None
    rows = sorted(rows.items(), key=lambda kv: -kv[1])[:10]
    return label, rows

def winners(lesson):
    body = ' '.join(p for s in lesson['sections'] for p in s['p'])
    w = re.findall(r'Who (?:was|were) the (?:winner|champion)s? of ([^?]+?) (\d{4}(?:[-–]\d{2})?)\? ([^.?]+)\.', body)
    w += [(c, y, t) for c, y, t in re.findall(r'(?:^|[.?] )([A-Z][^.?:]{2,40}?) (\d{4}(?:[-–]\d{2})?): ([A-Z][^.?:;\d]{2,36})\.', body) if not re.match(r'(Finals MVP|Record|Beat|MVP)', t)]
    if len(w) < 3: return None
    top = collections.Counter(re.sub(r'\s*\(.*?\)', '', c).strip() for c, _, _ in w).most_common(1)[0][0]
    w = [(c, y, re.split(r', | on | in overtime| as hosts', t)[0]) for c, y, t in w if re.sub(r'\s*\(.*?\)', '', c).strip() == top]
    if len(w) < 3: return None
    c = collections.Counter(t.strip() for _, _, t in w)
    if len(c) < 2 or len(set(c.values())) < 2: return None   # every bar the same height says nothing
    years = sorted(int(y[:4]) for _, y, _ in w)
    return w[0][0].strip(), years[0], years[-1], c.most_common(8)

def ordinals(lesson):
    body = ' '.join(p for s in lesson['sections'] for p in s['p'])
    r = re.findall(r"Who was (?:Canada's|the) (\d+(?:st|nd|rd|th)) prime minister\? ([^.?]+)\.", body)
    return r if len(r) >= 3 else None

def terms(fs):
    rows = []
    for name, text in fs:
        if len(name) > 28 or re.match(r'^(Who|What|Which|Name)\b', name): continue
        g = re.split(r'(?<=[a-z0-9)])(?<!\bSt)(?<!\bMt)(?<!\bDr)[.;:(]|, (?:and|which|who|but)\b| — ', re.sub(r'\*+', '', text))[0].strip()
        if len(g) > 90: g = g.split(', ')[0]
        if 3 < len(g) <= 90: rows.append((re.sub(r'\*+', '', name), g))   # a card with nothing to say is left out
    return rows[:6] if len(rows) >= 3 else None

def years(fs):
    rows, seen = [], set()
    for name, text in fs:
        m = re.search(r'\b(1[5-9]\d\d|20[0-2]\d)\b', text)
        if m and name not in seen: rows.append((name, int(m.group(1)))); seen.add(name)
    return rows if len({y for _, y in rows}) >= 3 else None

def short(n, k=44):
    return n if len(n) <= k else n[:k - 1].rstrip() + '…'

def make(lesson):
    """A visual dict for js/diagrams.js, or None when the text has too little to chart."""
    fs = facts(lesson)
    c = counts(fs)
    if c:
        label, rows = c
        return {'kind': 'bars', 'title': f'{label[0].upper() + label[1:]}, from this lesson', 'cap': f'Each bar is a number stated in the lesson below.',
                'arg': ' ; '.join([label] + [f'{short(n).replace(";", ",").replace("=", "-")}={v}' for n, v in rows])}
    w = winners(lesson)
    if w:
        comp, y0, y1, rows = w
        return {'kind': 'bars', 'title': f'Who won the {comp}, {y0} to {y1}', 'cap': 'Titles each winner took in the years this lesson covers.',
                'arg': ' ; '.join(['titles in these years'] + [f'{short(n).replace(";", ",").replace("=", "-")}={v}' for n, v in rows])}
    o = ordinals(lesson)
    if o:
        return {'kind': 'words', 'title': 'Prime ministers in order', 'cap': 'Their number in the order of Canada\'s prime ministers.',
                'arg': ' ; '.join(f'{n}||{p.strip().replace(";", ",").replace("|", "/")}' for n, p in o[:6])}
    ys = years(fs)
    if ys:
        ys = sorted(ys, key=lambda r: r[1])[:9]
        return {'kind': 'dates', 'title': 'Key years in this lesson', 'cap': 'Each point is the first year the lesson gives for that name.',
                'arg': ' ; '.join(f'{short(n, 30).replace(";", ",").replace("|", "/")}|{y}' for n, y in ys)}
    t = terms(fs)
    if t:
        people = sum(1 for n, _ in t if re.match(r"^[A-ZÀ-Ž][\w'.À-ž-]+(?: [A-ZÀ-Ž][\w'.À-ž-]+)+$", n)) >= len(t) - 1
        return {'kind': 'words', 'title': "Who's who in this lesson" if people else 'Key terms in this lesson', 'cap': 'Each card is one idea from this lesson; the details are below.',
                'arg': ' ; '.join(f'{n.replace(";", ",").replace("|", "/")}||{g.replace(";", ",").replace("|", "/")}' for n, g in t)}
    return None
