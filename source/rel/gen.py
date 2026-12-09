"""Build Religious Studies + Great Books content into data.json, rel_data.js and photo picks. Idempotent."""
import json, re, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from religions import R
from bible import OT, NT, DEUT, OT_SECTIONS, NT_SECTIONS
from canons import L, SURAHS, Q
from texts import T
from figures import F
from denoms import D
from events import E
from lit import STORIES, MYTHS, PHIL

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'pkg/supernova/data.json')
data = json.load(open(DATA))
# remove previous generated content
data = [s for s in data if s.get('gen') != 'rel']
for s in data:
    s['decks'] = [d for d in s['decks'] if d.get('gen') != 'rel']

def year(s):
    s = str(s)
    m = re.search(r'(\d{1,4})\s*(BCE|BC)', s)
    if m: return -int(m.group(1))
    m = re.search(r'(\d{3,4})', s)
    if m: return int(m.group(1))
    m = re.search(r'(\d{1,2})(st|nd|rd|th) century', s)
    if m: return (int(m.group(1)) - 1) * 100 + 50 if 'BCE' not in s else -(int(m.group(1)) * 100 - 50)
    return None

def card(t, fields, q, key=None, y=None, diff=1):
    f = [[k, str(v)] for k, v in fields if v not in (None, '')]
    c = {'t': t, 'f': f, 'v': {}, 'schema': 1, 'difficulty': diff, 'question': q, 'answer': t, 'mechanism': None, 'tradeoff': None}
    if y is not None: c['v']['y'] = y
    return c

def deck(name, key, cards):
    d = {'name': name, 'key': key, 'ic': '\U0001F4DC', 'cards': cards, 'gen': 'rel'}
    if sum(1 for c in cards if c['v'].get('y') is not None) >= len(cards) * 0.6: d['tl'] = True
    return d

decks = []
# 1. religions in depth
decks.append(deck('Religions in Depth', 'Religion', [card(r['name'], [('Family', r['fam']), ('Founded', r['founded']), ('Founder', r['founder']), ('Where', r['place']), ('Followers (approx.)', r['adherents']), ('In one paragraph', r['summary'])], f"Which religion is this: {r['summary']}") for r in R]))
# 2. tenets, practices, holy days, sites
for k, nm, lab in (('tenets', 'Core Beliefs', 'Belief'), ('practices', 'Practices', 'Practice'), ('holidays', 'Holy Days & Festivals', 'Festival'), ('sites', 'Holy Sites', 'Site')):
    cs = []
    for r in R:
        for t, ex in r.get(k, []):
            cs.append(card(t, [('Religion', r['name']), ('Meaning', ex or t)], f"In {r['name']}, what is this: {ex}" if ex else f"Which {lab.lower()} of {r['name']} is this?"))
    decks.append(deck(nm, lab, cs))
# 3. Bible
bcs = []
for tes, books, secs in (('Old Testament', OT, OT_SECTIONS), ('New Testament', NT, NT_SECTIONS), ('Deuterocanonical (Catholic and Orthodox)', DEUT, {})):
    for i, b in enumerate(books):
        name, genre, author, date, aud, read, summ = b
        sec = secs.get(name, 'Minor prophets (the Twelve)' if tes == 'Old Testament' else 'Deuterocanon')
        bcs.append(card(name, [('Testament', tes), ('Section', sec), ('Position', f'{i+1} of {len(books)}'), ('Genre', genre), ('Author', author), ('Date written', date), ('First audience and context', aud), ('How it was meant to be read', read), ('What it contains', summ)],
                        f'Which book of the Bible is this: {summ}', y=year(date)))
decks.append(deck('Books of the Bible', 'Book', bcs))
# 4. Quran
qcs = []
for line in Q.split('\n'):
    n, ar, en, v, p = line.split('|')
    note = SURAHS[int(n) - 1][1]
    qcs.append(card(ar, [('Number', n), ('Meaning', en), ('Verses', v), ('Revealed in', 'Mecca' if p == 'M' else 'Medina'), ('About', note)], f'Which surah is number {n}, "{en}"?'))
decks.append(deck('Surahs of the Quran', 'Surah', qcs))
# 5. texts
decks.append(deck('Sacred Texts in Depth', 'Text', [card(t[0], [('Religion', t[1]), ('Genre', t[2]), ('Author', t[3]), ('Date', t[4]), ('First audience and context', t[5]), ('How it was meant to be read', t[6]), ('What it contains', t[7])], f'Which text is this: {t[7]} ({t[2]})', y=year(t[4])) for t in T]))
# 6. figures by religion
byrel = {}
for n, rel, d, era, role, why in F:
    byrel.setdefault(rel, []).append(card(n, [('Religion', rel), ('Era', era), ('Dates', d), ('Role', role), ('Why they matter', why or role)], f'Who is this: {why or role} ({rel})', y=year(d)))
for rel in ['Judaism', 'Christianity', 'Islam', 'Hinduism', 'Buddhism', 'Sikhism', 'Jainism', 'Other traditions']:
    decks.append(deck(f'Figures: {rel}', 'Name', byrel[rel]))
# 7. denominations
dcs = []
for rel, nodes in D.items():
    byid = {x['id']: x for x in nodes}
    for x in nodes:
        par = byid[x['parent']]['name'] if x['parent'] else 'Origin'
        dcs.append(card(x['name'], [('Religion', rel), ('Branched from', par), ('Year', x['year']), ('Why it split', x['why']), ('What makes it distinct', x['distinct']), ('Size today', x['size'])], f'Which {rel} branch is this: {x["distinct"]}', y=year(x['year'])))
decks.append(deck('Denominations & Splits', 'Branch', dcs))
# 8. history
decks.append(deck('Timeline of Religious History', 'Event', [card(name, [('Date', lab), ('Religion', rel), ('What happened', why or name)], f'Which event is this ({lab}): {why}' if why else f'What happened in {lab} ({rel})?', y=y) for y, lab, rel, name, why in E]))

subj = {'name': 'Religious Studies', 'group': 'Humanities', 'gen': 'rel', 'ic': '',
        'primer': 'A full course in the world\'s religions: what each believes and practises, its scriptures (every book of the Bible, Tanakh and Quran in order, with genre, audience and context), hundreds of figures, every major denomination and why it split, and the history from Abraham and the Vedas to the Edict of Milan, the Reformation and today.',
        'decks': decks}
data.append(subj)

# Literature and philosophy decks on existing subjects
def addto(sname, d):
    s = next(x for x in data if x['name'] == sname); s['decks'].append(d)
addto('Literature & Mythology', deck('Great Stories to Know', 'Work', [card(x[0], [('Author', x[1]), ('Date', x[2]), ('Form', x[3]), ('First audience and context', x[4]), ('How it was meant to be read', x[5]), ('The story', x[6])], f'Which work is this: {x[6]}', y=year(x[2])) for x in STORIES]))
addto('Literature & Mythology', deck('Myths & Sacred Stories', 'Story', [card(x[0], [('Tradition', x[1]), ('The story', x[2])], f'Which story is this: {x[2]}') for x in MYTHS]))
addto('Philosophy & Religion', deck('Great Works of Philosophy', 'Work', [card(x[0], [('Author', x[1]), ('Date', x[2]), ('Form', x[3]), ('First audience and context', x[4]), ('How it was meant to be read', x[5]), ('Key ideas', x[6])], f'Which work is this: {x[6]}', y=year(x[2])) for x in PHIL]))
THEO = [t for t in T if t[0] in ('Confessions', 'City of God', 'Summa Theologica', 'Institutes of the Christian Religion', 'Guide for the Perplexed', 'Ihya Ulum al-Din', 'Masnavi', 'Zohar')]
addto('Philosophy & Religion', deck('Great Works of Theology', 'Work', [card(t[0], [('Religion', t[1]), ('Author', t[3]), ('Date', t[4]), ('Form', t[2]), ('First audience and context', t[5]), ('How it was meant to be read', t[6]), ('Key ideas', t[7])], f'Which work is this: {t[7]}', y=year(t[4])) for t in THEO]))

json.dump(data, open(DATA, 'w'), ensure_ascii=False, separators=(',', ':'))
ncards = sum(len(d['cards']) for d in decks)
print('Religious Studies decks', len(decks), 'cards', ncards)

# rel_data.js for the hub page
bible = {'OT': [dict(n=b[0], g=b[1], a=b[2], d=b[3], au=b[4], r=b[5], s=b[6], sec=OT_SECTIONS.get(b[0], 'Minor prophets (the Twelve)')) for b in OT],
         'NT': [dict(n=b[0], g=b[1], a=b[2], d=b[3], au=b[4], r=b[5], s=b[6], sec=NT_SECTIONS[b[0]]) for b in NT],
         'DEUT': [dict(n=b[0], g=b[1], a=b[2], d=b[3], au=b[4], r=b[5], s=b[6], sec='Deuterocanon') for b in DEUT]}
RD = {'religions': R, 'canons': L, 'texts': [dict(n=t[0], rel=t[1], g=t[2], a=t[3], d=t[4], au=t[5], r=t[6], s=t[7]) for t in T], 'bible': bible,
      'denoms': D, 'events': [dict(y=e[0], l=e[1], rel=e[2], n=e[3], w=e[4]) for e in E],
      'figures': [dict(n=x[0], rel=x[1], d=x[2], era=x[3], role=x[4], w=x[5]) for x in F]}
open(os.path.join(ROOT, 'rel_data.js'), 'w').write('window.RELDATA=' + json.dumps(RD, ensure_ascii=False, separators=(',', ':')) + ';')
print('rel_data.js', os.path.getsize(os.path.join(ROOT, 'rel_data.js')))

# photo picks: Subject::Deck|hint|Title=Wiki;...
def clean(s): return s.replace(';', ',').replace('=', '-').replace('|', '/')
lines = []
lines.append('Religious Studies::Sacred Texts in Depth|religious text|' + ';'.join(f'{clean(t[0])}={t[8]}' for t in T))
lines.append('Religious Studies::Books of the Bible|book of the Bible|' + ';'.join(f'{clean(b[0])}=' + ('Book of ' + b[0] if b[0] not in ('Psalms', 'Proverbs', 'Song of Songs', 'Lamentations', 'Matthew', 'Mark', 'Luke', 'John', 'Acts', 'Romans', 'Hebrews', 'James', 'Jude', 'Revelation', 'Ecclesiastes', 'Sirach (Ecclesiasticus)', 'Wisdom of Solomon', 'Baruch', 'Tobit', 'Judith', '1 Maccabees', '2 Maccabees') and not b[0][0].isdigit() and not b[0] in ('Galatians','Ephesians','Philippians','Colossians','Titus','Philemon') else {'Psalms':'Psalms','Proverbs':'Book of Proverbs','Song of Songs':'Song of Songs','Lamentations':'Book of Lamentations','Matthew':'Gospel of Matthew','Mark':'Gospel of Mark','Luke':'Gospel of Luke','John':'Gospel of John','Acts':'Acts of the Apostles','Romans':'Epistle to the Romans','Hebrews':'Epistle to the Hebrews','James':'Epistle of James','Jude':'Epistle of Jude','Revelation':'Book of Revelation','Ecclesiastes':'Ecclesiastes','Sirach (Ecclesiasticus)':'Book of Sirach','Wisdom of Solomon':'Book of Wisdom','Baruch':'Book of Baruch','Tobit':'Book of Tobit','Judith':'Book of Judith','1 Maccabees':'1 Maccabees','2 Maccabees':'2 Maccabees','Galatians':'Epistle to the Galatians','Ephesians':'Epistle to the Ephesians','Philippians':'Epistle to the Philippians','Colossians':'Epistle to the Colossians','Titus':'Epistle to Titus','Philemon':'Epistle to Philemon'}.get(b[0], b[0])) for b in OT + NT + DEUT))
lines.append('Religious Studies::Religions in Depth|religion|' + ';'.join(f'{clean(r["name"])}={r["name"].split(" (")[0]}' for r in R))
lines.append('Religious Studies::Holy Sites|holy site|' + ';'.join(clean(t) for r in R for t, _ in r['sites']))
lines.append('Religious Studies::Denominations & Splits|denomination|' + ';'.join(clean(x['name']) for v in D.values() for x in v))
lines.append('Religious Studies::Timeline of Religious History|event|' + ';'.join(clean(e[3]) for e in E))
lines.append('Religious Studies::Holy Days & Festivals|festival|' + ';'.join(clean(t) for r in R for t, _ in r['holidays']))
lines.append('Literature & Mythology::Great Stories to Know|literary work|' + ';'.join(f'{clean(x[0])}={x[7]}' for x in STORIES))
lines.append('Literature & Mythology::Myths & Sacred Stories|story|' + ';'.join(f'{clean(x[0])}={x[3]}' for x in MYTHS))
lines.append('Philosophy & Religion::Great Works of Philosophy|book|' + ';'.join(f'{clean(x[0])}={x[7]}' for x in PHIL))
lines.append('Philosophy & Religion::Great Works of Theology|book|' + ';'.join(f'{clean(t[0])}={t[8]}' for t in THEO))
# existing book decks that had no photo yet
for s in data:
    for d in s['decks']:
        if (s['name'], d['name']) in (('Philosophy & Religion', 'Sacred Texts'), ('Literature & Mythology', 'Novels & Books'), ('World Literature & Classics', 'Ancient & Medieval'), ('World Literature & Classics', 'Early Modern & 19th Century'), ('World Literature & Classics', 'Modern & Global')):
            lines.append(f"{s['name']}::{d['name']}|book|" + ';'.join(clean(c['t']) for c in d['cards']))
open(os.path.join(ROOT, 'rel/picks.txt'), 'w').write('\n'.join(lines) + '\n')
print('picks', sum(l.count(';') + 1 for l in lines))
