"""Turn every subject of the old Supernova (legacy/data.json) into a course in the new format.

Run:  python3 tools/import_legacy.py   then   python3 tools/build.py

Each old subject becomes a course, each of its decks a unit, and its cards are grouped into
lessons of a few cards each. A lesson's text is written from its cards (answer, how it works,
what to watch out for), and the cards become its questions. Every lesson gets a concept map of
what it covers, and lessons that name countries also get a map.

Hand-written courses (religions, history, philosophy) are never touched: only folders this
script made (they hold a .imported marker) are rewritten.
"""
import json, math, os, re, shutil, sys, unicodedata, random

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
COMBINE = {'logic-iq-training': 'logic-critical-thinking', 'human-anatomy-physiology': 'body-medicine-psychology',
           'world-literature-classics': 'literature-mythology', 'canadian-civics-deep-dive': 'canadian-history-government-geog',
           'political-ideologies-systems-of': 'politics-law-world-affairs', 'philosophy-great-thinkers': 'philosophy-religion',
           'how-modern-tech-works': 'technology-ai', 'core-general-knowledge-250': 'general-knowledge',
           'pre-course-micro-macroeconomics': 'pre-course-economics'}
RETITLE = {'logic-critical-thinking': 'Logic, Reasoning & IQ', 'body-medicine-psychology': 'Body, Medicine & Anatomy',
           'literature-mythology': 'Literature, Classics & Mythology', 'canadian-history-government-geog': 'Canada: History, Government & Civics',
           'politics-law-world-affairs': 'Politics, Ideologies & World Affairs', 'philosophy-religion': 'Philosophy, Religion & Great Thinkers',
           'technology-ai': 'Technology, AI & How Tech Works', 'pre-course-economics': 'Pre-Course: Economics (Micro & Macro)'}
MERGED = {'history-essentials': 'history', 'history-essentials-ii': 'history', 'world-countries-capitals': 'world-geography'}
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
    return f'{sentence(q)} {sentence(a)}' 

def base(t):
    return re.split(r':\s*(clue|who and when|where|when)\b', clean(t), flags=re.I)[0].strip()

def countries_in(text):
    found, low = [], ' ' + text.lower() + ' '
    for c in COUNTRIES:
        if len(c) > 3 and re.search(r'[^a-z]' + re.escape(c.lower()) + r'[^a-z]', low) and not any(c in f for f in found):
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
    ts = [t if len(t) <= 34 else t[:32].rsplit(' ', 1)[0] + '…' for t in ts]
    if len(ts) == 1: return ts[0]
    ts = ts[:3]
    return ', '.join(ts[:-1]) + ' and ' + ts[-1]

def question(card, pool, rng):
    a = field(card.get('answer'))
    if not a or not card.get('question'): return None
    qn = field(untrunc(card['question'])).lower()
    if len(a) > 3 and len(a.split()) <= 6 and a.lower() in qn: return None     # the question gives its answer away
    short = len(a.split()) <= 6
    others = [x for x in pool if x != a and (len(x.split()) <= 6) == short]
    rng.shuffle(others)
    why = ' '.join(sentence(x) for x in (card.get('mechanism'), card.get('commonTrap') or card.get('tradeoff')) if clean(x))
    lines = [f'Type: {"short" if short else "recall"}', f'Q: {natural(field(untrunc(card["question"])))}', f'A: {a}']
    t = base(card.get('t') or '')
    if short and t and t.lower() != a.lower() and len(t.split()) <= 6 and t.lower() in a.lower(): lines.append(f'Also: {field(t)}')
    if len(others) >= 2: lines.append(f'Choices: {field(others[0])} ; {field(others[1])}')
    if why: lines.append(f'Why: {field(why)}')
    return '\n'.join(lines)

def lesson_md(lid, title, unit, pre, cards, primer, deck, course_title, rng, pool, first, course_id=''):
    seen, uniq = set(), []
    for c in cards:
        b = base(c.get('t') or c.get('answer')).lower()
        if b not in seen: seen.add(b); uniq.append(c)
    topics = [field(base(c.get('t') or c.get('answer')))[:40] for c in uniq][:8]
    why = [sentence(c['whyItMattersInCourse']) for c in uniq if clean(c.get('whyItMattersInCourse'))][:2]
    why_txt = ' '.join(why) if why else (sentence(primer) if first else '')
    basic = [fact(c) for c in uniq]
    how = [f'{base(c.get("t") or "")}: {sentence(c["mechanism"])}' if base(c.get('t') or '') else sentence(c['mechanism'])
           for c in uniq if clean(c.get('mechanism'))]
    watch = [f'{base(c.get("t") or "")}: {sentence(c.get("commonTrap") or c.get("tradeoff"))}' for c in uniq
             if clean(c.get('commonTrap') or c.get('tradeoff'))]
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
                md = lesson_md(lid, title_for(group_cards), uid, prev, group_cards, subj.get('primer', ''), clean(deck['name']), title, rng, pool, k == 0, cid)
                open(os.path.join(cdir, f'{n:03d}-{lid}.md'), 'w', encoding='utf-8').write(md)
                prev = lid
        gi = GROUP_ORDER.index(group) if group in GROUP_ORDER else len(GROUP_ORDER)
        json.dump({'id': cid, 'title': title, 'promise': sentence(subj.get('primer') or f'The essentials of {title}.'),
                   'accent': ACCENTS.get(group, '#4f5f6f'), 'group': group, 'order': 100 + gi * 1000 + order,
                   'timeline': False, 'imported': True, 'units': units, **({'merged': MERGED[cid]} if cid in MERGED else {})},
                  open(os.path.join(cdir, 'course.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        made += 1; lessons_total += n
    combine()
    print(f'made {made} courses, {lessons_total} lessons')

def combine():
    for src, dst in COMBINE.items():
        sd, dd = os.path.join(CONTENT, src), os.path.join(CONTENT, dst)
        if not (os.path.isdir(sd) and os.path.isdir(dd)): print('combine: missing', src, dst); continue
        sc, dc = json.load(open(os.path.join(sd, 'course.json'))), json.load(open(os.path.join(dd, 'course.json')))
        have = {u['id'] for u in dc['units']}
        ren = {}
        for u in sc['units']:
            nu = u['id']
            while nu in have: nu += 'x'
            ren[u['id']] = nu; have.add(nu); t = u['title'] if u['title'] not in [x['title'] for x in dc['units']] else f"{u['title']} ({sc['title']})"; dc['units'].append({**u, 'id': nu, 'title': t})
        files = sorted(f for f in os.listdir(dd) if f.endswith('.md')); n = len(files)
        for f in sorted(f for f in os.listdir(sd) if f.endswith('.md')):
            md = open(os.path.join(sd, f), encoding='utf-8').read()
            head, body = md.split('\n---\n', 1)
            def fix(m):
                k, v = m.group(1), m.group(2)
                if k == 'unit': return f'{k}: {ren.get(v, v)}'
                return f'{k}: ' + ' , '.join(ren.get(x.strip().rsplit('-', 1)[0], x.strip().rsplit('-', 1)[0]) + '-' + x.strip().rsplit('-', 1)[1] for x in v.split(','))
            head = re.sub(r'^(id|unit|pre): *(.+)$', fix, head, flags=re.M)
            old_lid = re.search(r'^id: *(.+)$', md, re.M).group(1).strip()
            lid = re.search(r'^id: *(.+)$', head, re.M).group(1).strip()
            head += f'\nphoto_from: {src}/{old_lid}'
            n += 1; open(os.path.join(dd, f'{n:03d}-{lid}.md'), 'w', encoding='utf-8').write(head + '\n---\n' + body)
        dc['title'] = RETITLE.get(dst, dc['title'])
        dc['promise'] = dc['promise'].rstrip('.') + '. Now includes ' + sc['title'] + '.'
        json.dump(dc, open(os.path.join(dd, 'course.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        sc['merged'] = dst
        json.dump(sc, open(os.path.join(sd, 'course.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

if __name__ == '__main__':
    main()
