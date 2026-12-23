"""Turn every subject of the old Supernova (legacy/data.json) into a course in the new format.

Run:  python3 tools/import_legacy.py   then   python3 tools/build.py

Each old subject becomes a course, each of its decks a unit, and its cards are grouped into
lessons of a few cards each. A lesson's text is written from its cards (answer, how it works,
what to watch out for), and the cards become its questions. Every lesson gets a concept map of
what it covers, and lessons that name countries also get a map.

Hand-written courses (religions, history, philosophy) are never touched: only folders this
script made (they hold a .imported marker) are rewritten.
"""
import collections, glob, json, math, os, re, shutil, sys, unicodedata, random

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONTENT = os.path.join(ROOT, 'content')
LEG = json.load(open(os.path.join(ROOT, 'legacy', 'data.json'), encoding='utf-8'))
WORLD = json.load(open(os.path.join(ROOT, 'legacy', 'map.json'), encoding='utf-8'))
COUNTRIES = sorted(WORLD, key=len, reverse=True)

SKIP = {'Religious Studies'}           # already the World Religions course and its reference
RENAME = {'History': 'History Essentials', 'History II': 'History Essentials II'}
GROUP_ORDER = ['Sports', 'Geography', 'History', 'Humanities', 'Languages & Linguistics', 'English Mastery', 'Science',
               'Society', 'Culture', 'Strategy & Games', 'Life Skills', 'Professions & Trade Craft', 'Pre-Course Foundations',
               'Logistics & Infrastructure', 'Hidden Industry Economics', 'Geopolitics, Geography & Law', 'Everyday Systems']
ACCENTS = {'Sports': '#2f6f4f', 'Geography': '#2f5d7c', 'History': '#7a4f2a', 'Humanities': '#5b4a7a', 'Science': '#2a6b73',
           'Society': '#6b5a2a', 'Culture': '#8a3f5a', 'Languages & Linguistics': '#4a6a2f', 'English Mastery': '#4a6a2f',
           'Strategy & Games': '#3f4a5a', 'Life Skills': '#7a5a2f', 'Professions & Trade Craft': '#4f5f6f',
           'Pre-Course Foundations': '#5a5f2a', 'Logistics & Infrastructure': '#2f4f6f', 'Hidden Industry Economics': '#6f4f2f',
           'Geopolitics, Geography & Law': '#2f5f5f', 'Everyday Systems': '#5f4f6f'}
MAX_LESSONS_PER_UNIT, MAX_Q = 15, 10
# Starter courses folded into another Starter course: the target gains the source's units and lessons,
# and the source stays only so old progress still opens (marked merged).
COMBINE = {
    # overlapping Starter courses
    'logic-iq-training': 'logic-critical-thinking', 'pre-course-logic-decision-theory': 'decision-theory-game-theory-risk',
    'human-anatomy-physiology': 'body-medicine-psychology', 'pre-course-health-basics': 'nutrition-fitness-sleep-science',
    'world-literature-classics': 'literature-mythology',
    'canadian-civics-deep-dive': 'canadian-history-government-geog', 'canadian-prime-ministers': 'canadian-history-government-geog',
    'political-ideologies-systems-of': 'politics-law-world-affairs', 'world-civics-snapshots': 'politics-law-world-affairs',
    'philosophy-great-thinkers': 'philosophy-religion', 'church-history-ecumenical-counci': 'philosophy-religion',
    'pre-course-philosophy-ethics': 'morality-ethics',
    'how-modern-tech-works': 'technology-ai', 'neural-networks-deep-learning': 'technology-ai',
    'software-cloud-cybersecurity': 'computer-science-fundamentals', 'pre-course-computer-science': 'computer-science-fundamentals',
    'core-general-knowledge-250': 'general-knowledge',
    'pre-course-economics': 'micro-macroeconomics', 'pre-course-micro-macroeconomics': 'micro-macroeconomics',
    'pre-course-accounting': 'financial-accounting', 'pre-course-finance': 'corporate-finance-valuation',
    'pre-course-statistics-probabilit': 'probability-statistics-decision', 'pre-course-calculus-linear-algeb': 'calculus-linear-algebra-concepts',
    'pre-course-psychology': 'psychology-cognitive-science', 'pre-course-business-law': 'law-contracts',
    'pre-course-chemistry': 'everyday-chemistry-physics', 'pre-course-physics': 'everyday-chemistry-physics',
    'pre-course-biology': 'molecular-biology-genetics-immun', 'pre-course-earth-space-science': 'atmospheric-science-oceanography',
    'pre-course-writing-rhetoric': 'debate-rhetoric',
    'english-mastery-phrasal-verbs-id': 'english-mastery-advanced-vocabul', 'english-mastery-usage-collocatio': 'english-mastery-advanced-vocabul',
    'english-mastery-speaking-registe': 'english-mastery-advanced-vocabul',
    'art-history-music': 'arts-music-theatre', 'maritime-international-law': 'maritime-shipping-chokepoints',
    'military-logistics-basing': 'military-history-strategy', 'great-inventions-discoveries-bio': 'history-of-economic-technologica',
}
RETITLE = {'asia-middle-east-oceania': 'Asia, the Middle East, North Africa & Oceania', 'africa-south-america': 'Africa & South America', 'logic-critical-thinking': 'Logic, Reasoning & IQ', 'decision-theory-game-theory-risk': 'Decision Theory, Game Theory & Logic',
           'body-medicine-psychology': 'Body, Medicine & Anatomy', 'nutrition-fitness-sleep-science': 'Health, Nutrition, Fitness & Sleep',
           'literature-mythology': 'Literature, Classics & Mythology', 'canadian-history-government-geog': 'Canada: History, Government & Prime Ministers',
           'politics-law-world-affairs': 'Politics, Ideologies & World Affairs', 'philosophy-religion': 'Philosophy, Religion & Church History',
           'morality-ethics': 'Ethics & Moral Philosophy', 'technology-ai': 'Technology, AI & Deep Learning',
           'computer-science-fundamentals': 'Computer Science, Software & Security', 'micro-macroeconomics': 'Economics: Micro & Macro',
           'financial-accounting': 'Accounting', 'corporate-finance-valuation': 'Finance & Valuation',
           'probability-statistics-decision': 'Probability & Statistics', 'calculus-linear-algebra-concepts': 'Calculus & Linear Algebra',
           'psychology-cognitive-science': 'Psychology & Cognitive Science', 'law-contracts': 'Business Law & Contracts',
           'everyday-chemistry-physics': 'Chemistry & Physics', 'molecular-biology-genetics-immun': 'Biology, Genetics & Immunology',
           'atmospheric-science-oceanography': 'Earth, Space, Climate & Oceans', 'debate-rhetoric': 'Writing, Debate & Rhetoric',
           'english-mastery-advanced-vocabul': 'English Mastery', 'arts-music-theatre': 'Arts, Music, Theatre & Art History',
           'maritime-shipping-chokepoints': 'Maritime Shipping & the Law of the Sea', 'military-history-strategy': 'Military History, Strategy & Logistics',
           'history-of-economic-technologica': 'Inventions, Discoveries & Economic Shifts'}
MERGED = {'history-essentials': 'history', 'history-essentials-ii': 'history', 'world-countries-capitals': 'world-geography', 'micro-macroeconomics': 'economics', 'canadian-history-government-geog': 'canada', 'everyday-chemistry-physics': 'chemistry-physics', 'football-soccer': 'football', 'computer-science-fundamentals': 'computer-science', 'molecular-biology-genetics-immun': 'biology', 'probability-statistics-decision': 'statistics', 'english-mastery-advanced-vocabul': 'english', 'literature-mythology': 'literature', 'calculus-linear-algebra-concepts': 'calculus', 'psychology-cognitive-science': 'psychology', 'astronomy-astrophysics-cosmology': 'astronomy', 'politics-law-world-affairs': 'politics', 'arts-music-theatre': 'arts', 'military-history-strategy': 'military-history', 'debate-rhetoric': 'debate', 'financial-accounting': 'accounting', 'corporate-finance-valuation': 'finance', 'law-contracts': 'business-law', 'business-economics-finance': 'business', 'personal-finance-taxes': 'personal-finance', 'audit-investment-banking': 'audit-banking'}
# a real photo for each lesson, chosen by tools/imported_photos.py (Wikipedia article whose free lead image fits the lesson)
PICK = json.load(open(os.path.join(os.path.dirname(__file__), 'imported_photo_pick.json'))) if os.path.exists(os.path.join(os.path.dirname(__file__), 'imported_photo_pick.json')) else {}
HAVE = json.load(open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'img', 'photos.json'))) if os.path.exists(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'img', 'photos.json')) else {}
# the old cards sometimes made bad singulars ("Which countrie fits...")
BADSING = re.compile(r'\b(countr|cit|compan|part|theor|strateg|philosoph|dynast|centur|industr|econom|entit|polic|societ|technolog|universit|categor|territor|galax|famil|librar|agenc|deit|ministr|bod)ie\b', re.I)
EMOJI = re.compile('[\U0001F000-\U0001FAFF☀-➿️‍]')

def clean(s):
    s = EMOJI.sub('', str(s or '')).replace('\n', ' ').strip()
    return re.sub(r'\s+', ' ', s)

def slug(s, n=40):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')[:n].strip('-') or 'x'

def sentence(s):
    s = clean(s)
    if s and s[-1] not in '.?!': s += '.'
    return s[:1].upper() + s[1:] if s else s

KIND = {'people': 'person', 'canada history': 'moment in Canadian history', 'europe history': 'moment in European history', 'us history': 'moment in US history',
        'nature & landmark': 'natural wonder or landmark', 'item': 'thing', 'us president': 'US president'}
def sing(w):
    if w in ('series', 'species', 'chess', 'news', 'physics', 'economics', 'politics', 'bus', 'gas', 'press'): return w
    if w.endswith('ies'): return w[:-3] + 'y'
    if w.endswith('ie'): return w[:-2] + 'y'
    if w.endswith(('che', 'she')): return w[:-1]
    if w.endswith(('ches', 'shes', 'sses', 'xes')): return w[:-2]
    if w.endswith('s') and not w.endswith(('ss', 'us', 'is')): return w[:-1]
    return w
def natural(q):  # "Which team fits this description: Won the 2013 title." -> "Won the 2013 title. Which team is this?"
    m = re.match(r'^Which (.+?) fits this description:\s*(.+?)\??$', q)
    if not m: return q
    kind = m.group(1).strip().lower()
    kind = KIND.get(kind) or ' or '.join(' '.join(sing(w) for w in part.split()) for part in kind.split(' & '))
    desc = m.group(2).strip()
    desc = desc if desc.endswith(('."', '"', '!', '.')) else desc + '.'
    return f'{desc[0].upper() + desc[1:]} Which {kind} is this?'
def field(s):  # one line, no characters that break the question format
    return BADSING.sub(lambda m: m.group(1) + 'y', clean(s).replace(';', ','))

PREFIX = re.compile(r'^(Which|What|Who|Name the)\s+[\w\s,&/()-]{0,40}?\s+(fits|matches|is described by|is known for)\s+(this|the following)\s*(description|clue)?\s*:\s*', re.I)

def untrunc(q):
    """The old questions were cut at 200 characters: drop a half sentence left at the end."""
    q = clean(q)
    if len(q) >= 190 and q[-1] not in '.?!)"':
        cut = q.rfind('. ')
        if cut > len(q) // 3: q = q[:cut + 1]
    return q

def fact(card):
    """One plain statement of what the card teaches."""
    t, q, a = clean(card.get('t')), untrunc(card.get('question')), clean(card.get('answer'))
    if len(a.split()) <= 6 and PREFIX.match(q):  # 'Which club fits this description: ...' -> the description is the content
        return f'{a}: {sentence(PREFIX.sub("", q).rstrip("?"))}'
    m = re.match(r'^(?:In )?which (?:city|country|place) (?:would you find|is home to|has) (?:the )?(.+?)\?$', q, re.I)
    if m: return sentence(f'{m.group(1)} is in {a.rstrip(".")}')     # "In which city would you find X? Y" -> "X is in Y."
    return f'{sentence(q)} {sentence(a)}' 

def base(t):
    return re.split(r':\s*(clue|who and when|where|when|what it is)\b', clean(t), flags=re.I)[0].strip()

def countries_in(text):
    found, low = [], ' ' + text.lower() + ' '
    for c in COUNTRIES:
        if len(c) > 3 and re.search(r'[^a-z]' + re.escape(c.lower()) + r'[^a-z]', low) and not any(c in f for f in found):
            # a person's name is not a place: "Michael Jordan", "Chad Kelly", "Georgia Hale"
            if c == 'Georgia': continue          # nearly always the US state or the Strait of Georgia in these decks
            if c in ('Jordan', 'Chad', 'Turkey', 'Guinea') and not re.search(r"\b(in|of|from|to|across|near|visit|visited) " + re.escape(c) + r"\b", text):
                continue           # names first ("Jordan's partner"), countries only when the text says so
            if re.search(r"[A-Z][a-z'.-]+ " + re.escape(c) + r"\b|\b" + re.escape(c) + r" [A-Z][a-z]", text) and not re.search(r"\b(in|of|from|to|across|near) " + re.escape(c) + r"\b", text):
                continue
            found.append(c)
    return found[:12]

# Basics first: units about rules, positions and fundamentals come before teams, players and deep dives
FIRST = re.compile(r'\b(rules?|positions?|basics?|fundamentals?|core|essentials?|introduction|intro|how .* works|foundations?|overview|key concepts?|terms|vocabulary|everyday|getting started|scoring|equipment|pieces|order and years)\b', re.I)
LAST = re.compile(r'\b(extra|deep dive|depth|advanced|more|beyond|legends|records|trivia|famous monuments|champions|championships|history)\b', re.I)
def unit_rank(name):
    return -1 if re.search(r'\brules?\b|basics', name, re.I) else 0 if FIRST.search(name) else 2 if LAST.search(name) else 1

def chunk(cards):
    n = len(cards)
    k = min(MAX_LESSONS_PER_UNIT, max(1, math.ceil(n / 8)))
    size = math.ceil(n / k)
    parts = [cards[i:i + size] for i in range(0, n, size)]
    if len(parts) > 1 and len(parts[-1]) < 3: parts[-2] += parts.pop()
    return parts

def title_for(cards):
    ts = []
    for c in cards:
        b = base(c.get('t') or c.get('answer'))
        if b and b not in ts: ts.append(b)
    if len(ts) == 1: return ts[0] if len(ts[0]) <= 60 else ts[0][:58].rsplit(' ', 1)[0] + '…'
    ts = ts[:3]
    # "NBA Finals 1947, NBA Finals 1948 and NBA Finals 1949" -> "NBA Finals 1947, 1948 and 1949"
    ws = [t.split() for t in ts]; k = 0
    while all(len(w) > k + 1 for w in ws) and len({w[k] for w in ws}) == 1: k += 1
    if k >= 1:
        head = ' '.join(ws[0][:k]); rest = [' '.join(w[k:]) for w in ws]
        return head + ' ' + ', '.join(rest[:-1]) + ' and ' + rest[-1]
    ts = [t if len(t) <= 34 else t[:32].rsplit(' ', 1)[0] + '…' for t in ts]
    return ', '.join(ts[:-1]) + ' and ' + ts[-1]

def question(card, pool, rng):
    a = field(card.get('answer'))
    if not a or not card.get('question'): return None
    qn = field(untrunc(card['question'])).lower()
    if len(a) > 3 and len(a.split()) <= 6 and a.lower() in qn: return None     # the question gives its answer away
    short = len(a.split()) <= 6
    others = [x for x in pool if x != a and (len(x.split()) <= 6) == short]
    rng.shuffle(others)
    why = ' '.join(sentence(x) for x in (plain(card, 'mechanism'), plain(card, 'commonTrap') or plain(card, 'tradeoff')) if x)
    lines = [f'Type: {"short" if short else "recall"}', f'Q: {natural(field(untrunc(card["question"])))}', f'A: {a}']
    t = base(card.get('t') or '')
    if short and t and t.lower() != a.lower() and len(t.split()) <= 6 and t.lower() in a.lower(): lines.append(f'Also: {field(t)}')
    if len(others) >= 2: lines.append(f'Choices: {field(others[0])} ; {field(others[1])}')
    if why: lines.append(f'Why: {field(why)}')
    return '\n'.join(lines)

BOILER = set()     # explanation lines the old deck repeats with only the name changed ("Link X to Y ... not just its name")
def shape(c, s):
    s = clean(s)
    for w in {base(c.get('t') or ''), clean(c.get('answer'))}:
        if w: s = s.replace(w, 'X')
    return re.sub(r'\d+', '0', re.sub(r"\b[A-Z][\w'.-]*", 'X', s))
def plain(c, key):
    v = clean(c.get(key) or '')
    return v if v and shape(c, v) not in BOILER else ''

def lesson_md(lid, title, unit, pre, cards, primer, deck, course_title, rng, pool, first, course_id=''):
    seen, uniq = set(), []
    for c in cards:
        b = base(c.get('t') or c.get('answer')).lower()
        if b not in seen: seen.add(b); uniq.append(c)
    topics = [field(base(c.get('t') or c.get('answer')))[:40] for c in uniq][:8]
    why = [sentence(c['whyItMattersInCourse']) for c in uniq if clean(c.get('whyItMattersInCourse'))][:2]
    why_txt = ' '.join(why) if why else (sentence(primer) if first else '')
    basic = [fact(c) for c in uniq]
    how = [f'{base(c.get("t") or "")}: {sentence(plain(c, "mechanism"))}' if base(c.get('t') or '') else sentence(plain(c, 'mechanism'))
           for c in uniq if plain(c, 'mechanism')]
    watch = [f'{base(c.get("t") or "")}: {sentence(plain(c, "commonTrap") or plain(c, "tradeoff"))}' for c in uniq
             if plain(c, 'commonTrap') or plain(c, 'tradeoff')]
    pick = PICK.get(f'{course_id}/{lid}') if f'{course_id}/{lid}' in HAVE else None    # only once the photo is downloaded
    visuals = ['photo:' + pick] if pick else ['cmap:' + ' ; '.join(t.replace('|', '/') for t in topics)]
    places = countries_in(' '.join(basic + how))
    if places: visuals.append('map:' + ' ; '.join(places))
    visuals.append('links')
    out = ['---', f'id: {lid}', f'title: {field(title)}', f'unit: {unit}', f'visuals: {" | ".join(visuals)}']
    if pre: out.append(f'builds_on: {pre}')
    out += ['---', '']
    allt = [field(base(c.get('t') or c.get('answer')))[:40] for c in uniq]
    summary = f'In this lesson: {", ".join(allt[:-1]) + " and " + allt[-1] if len(allt) > 1 else allt[0]}.' if allt else ''
    out += ['## Why it matters', '', summary, ''] + ([why_txt, ''] if why_txt else [])
    if not (how or watch or why_txt) and len(basic) > 1:  # facts only: split them so the lesson reads in two parts
        h = math.ceil(len(basic) / 2)
        out += ['## The basic idea', '', *[p + '\n' for p in basic[:h]], '## More to know', '', *[p + '\n' for p in basic[h:]]]
    else:
        out += ['## The basic idea', '', *[p + '\n' for p in basic]]
    if how: out += ['## How it works', '', *[p + '\n' for p in how]]
    if watch: out += ['## Watch out for', '', *[p + '\n' for p in watch]]
    # questions: spread across the lesson, one per topic first
    qcards = uniq + [c for c in cards if c not in uniq]
    if len(qcards) > MAX_Q:
        step = len(qcards) / MAX_Q
        qcards = [qcards[int(i * step)] for i in range(MAX_Q)]
    qs, seenq = [], set()
    for x in (question(c, pool, rng) for c in qcards):                       # no repeated questions in a lesson
        if x and x.split('\n')[1] not in seenq: seenq.add(x.split('\n')[1]); qs.append(x)
    names = ', '.join(topics[:4])
    qs.append(f'Type: explain\nQ: In two to four sentences of your own, explain the main ideas of this lesson ({field(names)}).\n'
              f'Model: {field(" ".join(basic[:3]))[:600]}')
    # harder questions, added after the existing ones so review history keeps its place
    named = [(field(base(c.get('t') or c.get('answer')))[:60], field(fact(c))) for c in uniq if field(base(c.get('t') or c.get('answer')))]
    for k in range(0, min(len(named) - 1, 4), 2):                             # compare two ideas from the lesson
        (a1, f1), (a2, f2) = named[k], named[k + 1]
        qs.append(f'Type: explain\nQ: Compare {a1} and {a2}. What is each one, and what is the key difference between them?\nModel: {f1} {f2}'[:900])
    dated = []
    for nm, f in named:                                                       # put dated ideas in order
        y = re.search(r'\b(1[0-9]{3}|20[0-2][0-9])\b', f)
        if y and nm and all(int(y.group(1)) != d[0] for d in dated): dated.append((int(y.group(1)), nm))
    if len(dated) >= 3:
        dated = sorted(dated[:5])
        qs.append('Type: order\nQ: Put these in order by the year the lesson gives for each, earliest first.\nItems: ' + ' ; '.join(nm.replace(';', ',') for _, nm in dated)
                  + '\nWhy: ' + '. '.join(f'{nm}: {y}' for y, nm in dated) + '.')
    out += ['## Questions', '', '\n\n'.join(qs), '']
    return '\n'.join(out)

def main():
    rng = random.Random(7)
    seen = collections.Counter()
    for subj in LEG:
        for d in subj['decks']:
            for c in d['cards']:
                for k in ('mechanism', 'commonTrap', 'tradeoff'):
                    if clean(c.get(k)): seen[shape(c, c[k])] += 1
    BOILER.update(k for k, v in seen.items() if v > 5)
    taken = {d for d in os.listdir(CONTENT) if not os.path.exists(os.path.join(CONTENT, d, '.imported'))}
    for d in os.listdir(CONTENT):  # clear earlier imports
        if os.path.exists(os.path.join(CONTENT, d, '.imported')): shutil.rmtree(os.path.join(CONTENT, d))
    made, lessons_total = 0, 0
    for order, subj in enumerate(LEG):
        name = subj['name']
        if name in SKIP: continue
        title = RENAME.get(name, clean(name))
        cid = slug(title, 32)
        if cid in taken: cid = 'more-' + cid
        taken.add(cid)
        group = subj.get('group', 'Other')
        decks = []
        for d in subj['decks']:  # a deck with fewer than three cards joins the one before it
            cs = [c for c in d['cards'] if not c.get('hide') and c.get('question') and c.get('answer')]
            if not cs: continue
            if len(cs) < 3 and decks: decks[-1]['cards'] = decks[-1]['cards'] + cs
            else: decks.append({'name': d['name'], 'cards': cs})
        if not decks: continue
        decks = sorted(decks, key=lambda d: unit_rank(d['name']))  # stable: keeps the old order inside each rank
        cdir = os.path.join(CONTENT, cid); os.makedirs(cdir)
        open(os.path.join(cdir, '.imported'), 'w').write('made by tools/import_legacy.py\n')
        units, n = [], 0
        for di, deck in enumerate(decks):
            uid = slug(deck['name'], 24) or f'u{di}'
            while uid in [u['id'] for u in units]: uid += 'x'
            cards = [c for c in deck['cards'] if not c.get('hide') and c.get('question') and c.get('answer')]
            if not cards: continue
            units.append({'id': uid, 'title': clean(deck['name']), 'question': f'What should you know about {clean(deck["name"]).lower()}?'})
            pool = list(dict.fromkeys(field(c['answer']) for c in cards))
            prev = None
            for k, group_cards in enumerate(chunk(cards)):
                n += 1
                lid = f'{uid}-{k + 1}'
                md = lesson_md(lid, title_for(group_cards), uid, prev, group_cards, subj.get('primer', ''), clean(deck['name']), title, rng, pool, k == 0 and len(units) == 1, cid)
                open(os.path.join(cdir, f'{n:03d}-{lid}.md'), 'w', encoding='utf-8').write(md)
                prev = lid
        gi = GROUP_ORDER.index(group) if group in GROUP_ORDER else len(GROUP_ORDER)
        json.dump({'id': cid, 'title': title, 'promise': sentence(subj.get('primer') or f'The essentials of {title}.'),
                   'accent': ACCENTS.get(group, '#4f5f6f'), 'group': group, 'order': 100 + gi * 1000 + order,
                   'timeline': False, 'imported': True, 'units': units, **({'merged': MERGED[cid]} if cid in MERGED else {})},
                  open(os.path.join(cdir, 'course.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        made += 1; lessons_total += n
    dedupe_all(); combine(); extra_cities(); tidy_cities(); rewrites()
    print(f'made {made} courses, {lessons_total} lessons')

def move(src, dst, units=None, label=None):
    """Copy units (all, or the listed ids) and their lessons from course src into dst."""
    sd, dd = os.path.join(CONTENT, src), os.path.join(CONTENT, dst)
    if not (os.path.isdir(sd) and os.path.isdir(dd)): print('combine: missing', src, dst); return None, None
    sc, dc = json.load(open(os.path.join(sd, 'course.json'))), json.load(open(os.path.join(dd, 'course.json')))
    have = {u['id'] for u in dc['units']}
    ren = {}
    for u in sc['units']:
        if units is not None and u['id'] not in units: continue
        nu = u['id']
        while nu in have: nu += 'x'
        ren[u['id']] = nu; have.add(nu)
        t = label(u['title']) if label else u['title'] if u['title'] not in [x['title'] for x in dc['units']] else f"{u['title']} ({sc['title']})"
        dc['units'].append({**u, 'id': nu, 'title': t})
    n = max([int(f[:3]) for f in os.listdir(dd) if f.endswith('.md') and f[:3].isdigit()] or [0]); seen_sigs = set()
    for f in sorted(f for f in os.listdir(sd) if f.endswith('.md')):
        md = open(os.path.join(sd, f), encoding='utf-8').read()
        head, body = md.split('\n---\n', 1)
        uid = re.search(r'^unit: *(.+)$', head, re.M).group(1).strip()
        if uid not in ren: continue
        sig = (re.search(r'^title: *(.+)$', head, re.M).group(1).strip(), re.search(r'^In this lesson: (.+)$', body, re.M).group(1) if re.search(r'^In this lesson: (.+)$', body, re.M) else '')
        if sig in seen_sigs:                                           # the old flashcards sometimes repeat a whole lesson
            if units is not None: os.remove(os.path.join(sd, f))
            continue
        seen_sigs.add(sig)
        def fix(m):
            k, v = m.group(1), m.group(2)
            if k == 'unit': return f'{k}: {ren.get(v, v)}'
            return f'{k}: ' + ' , '.join(ren.get(x.strip().rsplit('-', 1)[0], x.strip().rsplit('-', 1)[0]) + '-' + x.strip().rsplit('-', 1)[1] for x in v.split(','))
        head = re.sub(r'^(id|unit|pre|builds_on): *(.+)$', fix, head, flags=re.M)
        old_lid = re.search(r'^id: *(.+)$', md, re.M).group(1).strip()
        lid = re.search(r'^id: *(.+)$', head, re.M).group(1).strip()
        if 'photo_from:' not in head: head += f'\nphoto_from: {src}/{old_lid}'
        n += 1; open(os.path.join(dd, f'{n:03d}-{lid}.md'), 'w', encoding='utf-8').write(head + '\n---\n' + body)
        if units is not None: os.remove(os.path.join(sd, f))
    if units is not None:
        sc['units'] = [u for u in sc['units'] if u['id'] not in ren]
        json.dump(sc, open(os.path.join(sd, 'course.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    dc['title'] = RETITLE.get(dst, dc['title'])
    json.dump(dc, open(os.path.join(dd, 'course.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    return sc, dc

# a course whose units belong in several other courses: unit id -> course id
SPLIT = {'international-cities': {'north-america': 'north-america', 'south-america': 'africa-south-america', 'sub-saharan-africa': 'africa-south-america',
                                  'europe': 'europe', 'middle-east-north-africa': 'asia-middle-east-oceania', 'south-asia': 'asia-middle-east-oceania',
                                  'east-asia': 'asia-middle-east-oceania', 'southeast-asia': 'asia-middle-east-oceania',
                                  'oceania-central-asia-the': 'asia-middle-east-oceania'}}
SPLIT_KEEP = {'international-cities': ('Famous Monuments of the World', 'The landmarks every traveller should recognise: what each one is, where it stands and why it matters.')}


# The world's biggest and most important cities that the old flashcards missed, so every continent course covers the top 100.
EXTRA_CITIES = {
 'asia-middle-east-oceania': [
  ('China', 'Tianjin, Shenyang, Dalian and Jinan', [
   ('Tianjin', 'China', 'A giant port city next to Beijing on the Bohai Sea, with old foreign-concession streets', '39.1°N, 117.2°E', 'the Haihe River'),
   ('Shenyang', 'China', 'The industrial capital of the northeast and the early Qing dynasty capital, with the Mukden Palace', '41.8°N, 123.4°E', 'the Mukden Palace'),
   ('Dalian', 'China', 'A seaside port on the Liaodong Peninsula, known for shipbuilding and its beaches', '38.9°N, 121.6°E', 'Xinghai Square'),
   ('Jinan', 'China', 'The capital of Shandong, called the City of Springs', '36.7°N, 117.0°E', 'Baotu Spring')]),
  ('China', 'Dongguan and Foshan', [
   ('Dongguan', 'China', 'A manufacturing hub of the Pearl River Delta, between Guangzhou and Shenzhen', '23.0°N, 113.7°E', 'the factories of the Pearl River Delta'),
   ('Foshan', 'China', 'A Pearl River Delta city beside Guangzhou, famous for ceramics, lion dance and Wing Chun kung fu', '23.0°N, 113.1°E', 'the Ancestral Temple')]),
  ('India', 'Ahmedabad, Surat and Pune', [
   ('Ahmedabad', 'India', "Gujarat's largest city on the Sabarmati River, home of Gandhi's Sabarmati Ashram and India's first World Heritage City", '23.0°N, 72.6°E', 'the Sabarmati Ashram'),
   ('Surat', 'India', 'A Gujarat port where most of the world\'s diamonds are cut and polished', '21.2°N, 72.8°E', 'its diamond and textile trade'),
   ('Pune', 'India', 'A hill city near Mumbai, once the seat of the Maratha Peshwas and now an education and IT hub', '18.5°N, 73.9°E', 'Shaniwar Wada')])],
 'africa-south-america': [
  ('Brazil', 'Belo Horizonte, Salvador and Fortaleza', [
   ('Belo Horizonte', 'Brazil', 'The planned capital of Minas Gerais, founded in 1897, with Oscar Niemeyer\'s modernist Pampulha buildings', '19.9°S, 43.9°W', 'the Pampulha complex'),
   ('Salvador', 'Brazil', "Brazil's first capital, on the Bay of All Saints, a centre of Afro-Brazilian culture", '13.0°S, 38.5°W', 'the Pelourinho old town'),
   ('Fortaleza', 'Brazil', 'A large Atlantic beach city and the capital of Ceará in the northeast', '3.7°S, 38.5°W', 'Iracema Beach')])]}

def extra_cities():
    for cid, groups in EXTRA_CITIES.items():
        d = os.path.join(CONTENT, cid); p = os.path.join(d, 'course.json'); c = json.load(open(p))
        c['units'].append({'id': 'more-cities', 'title': 'Major cities: more of the biggest', 'question': 'Which big cities complete the top 100?'})
        json.dump(c, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        n = max([int(f[:3]) for f in os.listdir(d) if f.endswith('.md') and f[:3].isdigit()] or [0])
        pool = [x for _, _, cs in groups for x in cs]
        for k, (country, title, cs) in enumerate(groups):
            lid = f'more-cities-{k + 1}'; names = [x[0] for x in cs]
            topics = ', '.join(names[:-1]) + ' and ' + names[-1]
            qs = []
            for i, (nm, co, what, ll, anchor) in enumerate(cs):
                oth = [x for x in pool if x[0] != nm]
                ch = [oth[(i + 1) % len(oth)], oth[(i + 3) % len(oth)]]
                qs.append(f"Type: recall\nQ: Where is {nm}, and what is it best known for?\nA: {co}. {what}.\nChoices: {ch[0][1]}. {ch[0][2]}. ; {ch[1][1]}. {ch[1][2]}.\nWhy: {nm} is at about {ll}. Anchor it to {co} first, then to {anchor}.")
                qs.append(f"Type: short\nQ: Which city is known for this: {what[0].lower() + what[1:]}?\nA: {nm}, {co}.\nAlso: {nm}\nChoices: {ch[0][0]}, {ch[0][1]}. ; {ch[1][0]}, {ch[1][1]}.\nWhy: {nm} is at about {ll}.")
            qs.append(f"Type: explain\nQ: In two to four sentences of your own, explain what makes {topics} important.\nModel: " + ' '.join(f'{x[0]}, in {x[1]}: {x[2][0].lower() + x[2][1:]}.' for x in cs[:3]))
            md = f"""---
id: {lid}
title: {title}
unit: more-cities
visuals: cmap:{' ; '.join(names)} | map:{country} | links
---

## Why it matters

In this lesson: {topics}.

These are among the world's largest cities by population, or among the most important to their country's economy and history. Knowing where they are makes news, trade and travel easier to follow.

## The basic idea

""" + '\n\n'.join(f'{nm} ({co}): {what}.' for nm, co, what, _, _ in cs) + """

## How it works

""" + '\n\n'.join(f'{nm}: about {ll}. Anchor it to {co} first, then to {anchor}.' for nm, co, _, ll, anchor in cs) + "\n\n## Questions\n\n" + '\n\n'.join(qs) + '\n'
            n += 1; open(os.path.join(d, f'{n:03d}-{lid}.md'), 'w', encoding='utf-8').write(md)

def tidy_cities():
    for f in glob.glob(os.path.join(CONTENT, '*', '*.md')):
        t = open(f, encoding='utf-8').read()
        u = t.replace(' Each card shows a drawn scene and a map with the city marked. Add your own photos in Subjects > Add logos & photos, named after the city.', '')
        if u != t: open(f, 'w', encoding='utf-8').write(u)

def dedupe_all():
    """The old flashcards sometimes repeat a whole lesson inside one course: keep the first copy."""
    for d in glob.glob(os.path.join(CONTENT, '*')):
        if not os.path.exists(os.path.join(d, '.imported')): continue
        seen = set()
        for f in sorted(glob.glob(os.path.join(d, '*.md'))):
            t = open(f, encoding='utf-8').read()
            m = re.search(r'^In this lesson: (.+)$', t, re.M)
            sig = (re.search(r'^title: *(.+)$', t, re.M).group(1), m.group(1) if m else f)
            if sig in seen: os.remove(f)
            else: seen.add(sig)

def rewrites():
    """Hand-written lessons in tools/rewrites/<course>/<lesson id>.md replace the converted text of that lesson,
    keeping its id, unit and pictures."""
    base = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'rewrites')
    for f in glob.glob(os.path.join(base, '*', '*.md')):
        cid, lid = os.path.basename(os.path.dirname(f)), os.path.basename(f)[:-3]
        hits = glob.glob(os.path.join(CONTENT, cid, f'*-{lid}.md'))
        if not hits: print('rewrite: no lesson', cid, lid); continue
        new = open(f, encoding='utf-8').read(); nh, nb = new.split('\n---\n', 1)
        old = open(hits[0], encoding='utf-8').read(); oh, ob = old.split('\n---\n', 1)
        t = re.search(r'^title: *(.+)$', nh, re.M)
        if t: oh = re.sub(r'^title: *.+$', 'title: ' + t.group(1).replace('\\', ''), oh, flags=re.M)
        vz = re.search(r'^visuals: *(.+)$', nh, re.M)     # a rewrite can replace the lesson's pictures
        if vz: oh = re.sub(r'^visuals: *.+$', 'visuals: ' + vz.group(1).replace('\\', '\\\\'), oh, flags=re.M)
        src = re.search(r'^sources: *(.+)$', nh, re.M)
        if src: oh = oh.rstrip('\n') + '\nsources: ' + src.group(1)
        open(hits[0], 'w', encoding='utf-8').write(oh + '\n---\n' + nb)

def combine():
    for src, m in SPLIT.items():
        for dst in sorted(set(m.values())):
            move(src, dst, [u for u, d in m.items() if d == dst], label=lambda t: f'Major cities: {t}')
        p = os.path.join(CONTENT, src, 'course.json'); sc = json.load(open(p))
        sc['title'], sc['promise'] = SPLIT_KEEP[src]; json.dump(sc, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    for src, dst in COMBINE.items():
        sc, dc = move(src, dst)
        if not sc: continue
        dc['promise'] = dc['promise'].rstrip('.') + ('. Now includes ' if 'Now includes' not in dc['promise'] else ' and ') + sc['title'] + '.'
        json.dump(dc, open(os.path.join(CONTENT, dst, 'course.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        sc['merged'] = dst
        json.dump(sc, open(os.path.join(CONTENT, src, 'course.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

if __name__ == '__main__':
    main()
