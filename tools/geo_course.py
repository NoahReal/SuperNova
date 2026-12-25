"""Generate the World Geography course (content/world-geography) from open data:
tools/countries.json (mledoze/countries, ODbL) and img/flags (flag-icons, MIT).
Basic: every country by region, with its flag, capital and place on the map.
Moderate: patterns across countries (size, landlocked, islands, languages, currencies)."""
import json, os, re, random, glob
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'content', 'world-geography')
os.makedirs(OUT, exist_ok=True)
for f in glob.glob(os.path.join(OUT, '*.md')): os.remove(f)
random.seed(7)
D = json.load(open(os.path.join(ROOT, 'tools', 'countries.json')))
WORLD = json.load(open(os.path.join(ROOT, 'data', 'world.json')))
RENAME = {'Ivory Coast': "Côte d'Ivoire (Ivory Coast)", 'DR Congo': 'Democratic Republic of the Congo', 'Congo': 'Republic of the Congo',
          'Cape Verde': 'Cabo Verde', 'Gambia': 'The Gambia', 'Türkiye': 'Turkey (Türkiye)'}
ALSO = {"Côte d'Ivoire (Ivory Coast)": ["Côte d'Ivoire", 'Ivory Coast'], 'Democratic Republic of the Congo': ['DR Congo', 'DRC', 'Congo-Kinshasa'],
        'Republic of the Congo': ['Congo', 'Congo-Brazzaville'], 'Cabo Verde': ['Cape Verde'], 'The Gambia': ['Gambia'], 'Turkey (Türkiye)': ['Turkey', 'Türkiye'],
        'United States': ['USA', 'United States of America', 'America'], 'United Kingdom': ['UK', 'Britain', 'Great Britain'], 'Czechia': ['Czech Republic'],
        'Eswatini': ['Swaziland'], 'North Macedonia': ['Macedonia'], 'Myanmar': ['Burma'], 'Timor-Leste': ['East Timor'], 'Vatican City': ['Vatican', 'Holy See']}
C = []
for x in D:
    if not (x.get('unMember') or x['cca2'] in ('VA', 'PS', 'XK', 'TW')): continue
    n = RENAME.get(x['name']['common'], x['name']['common'])
    C.append({'n': n, 'cc': x['cca2'].lower(), 'c3': x['cca3'], 'cap': (x.get('capital') or ['none'])[0], 'caps': x.get('capital') or [], 'reg': x['region'],
              'sub': x.get('subregion') or x['region'], 'area': x.get('area') or 0, 'borders': x.get('borders') or [], 'land': x.get('landlocked'),
              'lang': list((x.get('languages') or {}).values()), 'cur': {k: v.get('name', k) for k, v in (x.get('currencies') or {}).items()}, 'map': n in WORLD})
BY3 = {c['c3']: c for c in C}
RANK = {c['n']: i + 1 for i, c in enumerate(sorted(C, key=lambda c: -c['area']))}
# a fact from the old Supernova course for each country, where there was one
OLD = {}
try:
    for l in json.load(open(os.path.join(ROOT, 'data', 'world-countries-capitals.json')))['lessons']:
        for s in l['sections']:
            for p in s['p']:
                m = re.match(r'^([^:]{2,60}): (.+)$', p)
                if m: OLD[m.group(1).strip()] = m.group(2).strip()
except Exception: pass
def old(c):
    for k in [c['n']] + ALSO.get(c['n'], []):
        if k in OLD: return OLD[k].rstrip('.') + '.'
    return ''
def area(c): return f"{c['area']:,.0f} km²"
def ordinal(n): return f"{n}{'th' if 10 <= n % 100 <= 20 else {1: 'st', 2: 'nd', 3: 'rd'}.get(n % 10, 'th')}"
THE = {'United States', 'United Kingdom', 'Netherlands', 'Philippines', 'Bahamas', 'Central African Republic', 'Democratic Republic of the Congo', 'Republic of the Congo', 'Dominican Republic', 'United Arab Emirates', 'Maldives', 'Marshall Islands', 'Solomon Islands', 'Comoros', 'Seychelles', 'Vatican City'}
def the(n): return 'the ' + n if n in THE else n
def lst(xs): xs = list(xs); return xs[0] if len(xs) == 1 else ', '.join(xs[:-1]) + ' and ' + xs[-1] if xs else ''
def nb(c): return [the(BY3[b]['n']) for b in c['borders'] if b in BY3]
def where(c):
    if c['land']: return f"{c['n']} is landlocked, with no coastline, and borders {lst(nb(c))}."
    if not c['borders']: return [f"{c['n']} shares no land border with any country; it is surrounded by sea.", f"{c['n']} is an island nation, with no land borders.", f"{c['n']} has no land neighbours: every border is at sea."][len(c['n']) % 3]
    return f"{c['n']} borders {lst(nb(c))}."
def say_lang(c): return f"Main language{'s' if len(c['lang']) > 1 else ''}: {lst(c['lang'][:4])}." if c['lang'] else ''
def say_cur(c): return f"Currency: {lst(list(c['cur'].values())[:2])}." if c['cur'] else ''

N = {}
BASE = {'americas': 100, 'europe': 200, 'asia': 300, 'africa': 400, 'oceania': 500, 'patterns': 600, 'languages': 700}
def write(unit, lid, title, visuals, sections, qs, explain):
    N[unit] = N.get(unit, BASE[unit]) + 1
    fm = ['---', f'id: {lid}', f'title: {title}', f'unit: {unit}', 'visuals: ' + ' | '.join(visuals), '---', '']
    body = []
    for h, ps in sections: body += [f'## {h}', ''] + [p + '\n' for p in ps if p]
    qb = []
    for q in qs:
        lines = [f"Type: {q.get('t', 'short')}", f"Q: {q['q']}"]
        for k, lab in (('flag', 'Flag'), ('map', 'Map')):
            if q.get(k): lines.append(f'{lab}: {q[k]}')
        if q.get('t') == 'order': lines.append('Items: ' + ' ; '.join(q['items']))
        else:
            lines.append(f"A: {q['a']}")
            if q.get('also'): lines.append('Also: ' + ' ; '.join(q['also']))
            if q.get('ch'): lines.append('Choices: ' + ' ; '.join(q['ch']))
        lines.append(f"Why: {q['why']}"); qb.append('\n'.join(lines))
    qb.append(f'Type: explain\nQ: {explain[0]}\nModel: {explain[1]}')
    open(os.path.join(OUT, f'{N[unit]}-{lid}.md'), 'w').write('\n'.join(fm + body) + '\n## Questions\n\n' + '\n\n'.join(qb) + '\n')

def others(c, pool, k=3):
    """Wrong answers that are worth thinking about: neighbours first, then the same subregion, then the rest of the pool. No repeats."""
    seen, tiers = {c['n']}, [[], [], []]
    nbs = set(nb(c)) if c.get('borders') else set()
    for x in pool:
        if x['n'] in seen: continue
        seen.add(x['n']); tiers[0 if x['n'] in nbs else 1 if x['sub'] == c['sub'] else 2].append(x)
    out = []
    for t in tiers: random.shuffle(t); out += t
    return [x['n'] for x in out[:k]]
def flagvis(cs): return 'flags:' + ';'.join(f"{c['cc']}={c['n']}" for c in cs)
def mapvis(cs): return 'map:' + ' ; '.join(c['n'] for c in cs if c['map'])

# ---------- Basic: every country, region by region, biggest first ----------
UNITS = [('americas', 'Americas', ['North America', 'Central America', 'Caribbean', 'South America']),
         ('europe', 'Europe', ['Northern Europe', 'Western Europe', 'Central Europe', 'Southern Europe', 'Southeast Europe', 'Eastern Europe']),
         ('asia', 'Asia', ['Eastern Asia', 'South-Eastern Asia', 'Southern Asia', 'Central Asia', 'Western Asia']),
         ('africa', 'Africa', ['Northern Africa', 'Western Africa', 'Middle Africa', 'Eastern Africa', 'Southern Africa']),
         ('oceania', 'Oceania', ['Australia and New Zealand', 'Melanesia', 'Micronesia', 'Polynesia'])]
REG = {'americas': 'Americas', 'europe': 'Europe', 'asia': 'Asia', 'africa': 'Africa', 'oceania': 'Oceania'}
REGION_WHY = {
 'Northern America': "Three large countries cover most of the continent, and two of them share the world's longest international border.",
 'Central America': 'Seven countries make up the narrow land bridge between North and South America.',
 'Caribbean': 'Island nations whose languages still show who colonised them: Spanish, English, French and Dutch.',
 'South America': 'Twelve countries share a continent shaped by the Andes and the Amazon.',
 'Northern Europe': "The Nordic countries, the Baltic states and the British Isles: long coastlines, cold seas and some of the world's richest, most equal societies.",
 'Western Europe': "The heart of the European Union, with several of its founding members and largest economies.",
 'Central Europe': 'The lands between the Alps and the Baltic, where borders moved again and again in the 20th century.',
 'Southern Europe': 'Mediterranean countries where Greek and Roman civilisation began.',
 'Southeast Europe': 'The Balkans: a crossroads of empires, faiths and languages.',
 'Eastern Europe': "From Russia, the world's largest country, to the countries that left the Soviet Union in 1991.",
 'Western Asia': "Where the first farms, cities and writing appeared, and where much of the world's oil lies today.",
 'Central Asia': 'Former Soviet republics along the old Silk Road, far from any ocean.',
 'Southern Asia': "Home to about a quarter of the world's people, with India at its centre.",
 'Eastern Asia': "China, Japan and the Koreas: some of the world's oldest states and biggest economies.",
 'South-Eastern Asia': "Peninsulas and thousands of islands between the Indian and Pacific Oceans, on some of the world's busiest shipping lanes.",
 'Northern Africa': 'Countries along the Mediterranean and the Sahara, closely tied to Europe and the Arab world.',
 'Western Africa': "Africa's western bulge, from the Sahel to the Gulf of Guinea, including its most populous country, Nigeria.",
 'Middle Africa': "The Congo Basin, with the world's second-largest rainforest.",
 'Eastern Africa': 'The Great Rift Valley and the Horn of Africa, where many of the oldest fossils of human ancestors were found.',
 'Southern Africa': 'Countries rich in minerals, from diamonds to platinum, with South Africa the largest economy.',
 'Australia and New Zealand': 'Australia is a whole continent; New Zealand, about 2,000 km to the south-east, is two main islands and many small ones.',
 'Melanesia': 'Islands north-east of Australia; Papua New Guinea alone has more than 800 languages.',
 'Micronesia': 'Thousands of tiny islands scattered across the western Pacific.',
 'Polynesia': 'A huge triangle of Pacific islands, settled by some of history\'s greatest ocean navigators.'}
used = set()
for uid, uname, subs in UNITS:
    allsubs = subs + sorted({c['sub'] for c in C if c['reg'] == REG[uid]} - set(subs))
    for sub in allsubs:
        cs = sorted([c for c in C if c['sub'] == sub and c['reg'] == REG[uid]], key=lambda c: -c['area'])
        if not cs: continue
        groups = [cs[i:i + 5] for i in range(0, len(cs), 5)]
        if len(groups) > 1 and len(groups[-1]) < 3:
            last = groups.pop(); groups[-1] += last
        for gi, g in enumerate(groups):
            used.update(c['n'] for c in g)
            part = f' {gi + 1}' if len(groups) > 1 else ''
            lid = re.sub(r'[^a-z0-9]+', '-', sub.lower()).strip('-') + (f'-{gi + 1}' if len(groups) > 1 else '')
            title = f"{sub}{part}: {lst([c['n'].split(' (')[0] for c in g])}"
            total = len(cs)
            why = [f"{sub}: {total} {'country' if total == 1 else 'countries'}" + (f", the {'largest' if gi == 0 else 'next'} {len(g)} here." if len(groups) > 1 else ".") + (" " + REGION_WHY[sub] if sub in REGION_WHY else "")]
            FLAGWORDS = re.compile(r'\b(stripes?|bands?|stars?|cross|crescent|triangle|emblem|canton|chevron|tricolou?r|red|white|blue|green|yellow|gold|black)\b', re.I)
            def line(c):
                bits = [f"Capital {c['cap']}", f"{ordinal(RANK[c['n']])} largest country", ' and '.join(c['lang'][:2]) if c['lang'] else '', list(c['cur'].values())[0] if c['cur'] else '',
                        'landlocked' if c['land'] else ('island nation' if not c['borders'] else 'borders ' + lst(nb(c)[:4]) + (' and more' if len(nb(c)) > 4 else ''))]
                f = old(c); f = '' if not f or len(FLAGWORDS.findall(f)) >= 2 else ' ' + f
                s = ' · '.join(b for b in bits if b); return f"{c['n']}: " + s + ('' if s.endswith('.') else '.') + f
            basic = [line(c) for c in g]
            context = [f"Biggest to smallest: {lst([c['n'] for c in g])}."]
            biggest = g[0]
            pool = [c for c in C if c['reg'] == REG[uid]]
            qs = []
            for c in g:
                qs.append({'q': "Which country's flag is this?", 'flag': c['cc'], 'a': c['n'], 'also': ALSO.get(c['n']), 'ch': others(c, g + pool), 'why': f"That's the flag of {c['n']}, in {c['sub']}; its capital is {c['cap']}." if c['cap'] != 'none' else f"That's the flag of {c['n']}, in {c['sub']}."})
                if c['cap'] != 'none':
                    near = [x['cap'] for x in pool if x['cap'] not in ('none', c['cap']) and x['sub'] == c['sub']]; far = [x['cap'] for x in pool if x['cap'] not in ('none', c['cap']) and x['sub'] != c['sub']]
                    random.shuffle(near); random.shuffle(far); caps = near + far
                    qs.append({'q': f"What is the capital of {c['n']}?", 'a': c['cap'], 'ch': caps[:3], 'why': f"{c['cap']} is the capital of {c['n']}, in {c['sub']}. {where(c)}"})
            for c in [x for x in g if x['map']][:3]:
                qs.append({'q': 'Which country is highlighted on the map?', 'map': c['n'], 'a': c['n'], 'also': ALSO.get(c['n']), 'ch': others(c, g + pool), 'why': where(c)})
            if len(g) >= 3:
                qs.append({'t': 'order', 'q': 'Put these countries in order from largest to smallest by area.', 'items': [c['n'] for c in g], 'why': ' '.join(f"{c['n']}: {area(c)}." for c in g)})
            write(uid, lid, title, [flagvis(g), mapvis(g), 'links'], [('Why it matters', why), ('The countries', basic), ('In context', context)], qs,
                  (f"Describe where {biggest['n']} is and one thing that makes it distinctive.", f"{where(biggest)} Its capital is {biggest['cap']}. {old(biggest)}"))
left = [c['n'] for c in C if c['n'] not in used]
if left: print('not placed:', left)

# ---------- Moderate: patterns across countries ----------
def pattern(unit, lid, title, full, why, idea, qname, explain):
    cs = full[:8]
    deeper = [f"{c['n']}: capital {c['cap']}, {area(c)}, in {c['sub']}." for c in cs]
    qs = [{'q': qname, 'a': cs[0]['n'], 'also': [c['n'] for c in full[1:]] + sum((ALSO.get(c['n'], []) for c in full), []), 'why': f"Any of these: {lst([c['n'] for c in cs])}."}]
    rest = [x for x in C if x['n'] not in {c['n'] for c in full}]
    for c in cs[:5]:
        qs.append({'q': 'Which country is highlighted on the map?' if c['map'] else "Which country's flag is this?", **({'map': c['n']} if c['map'] else {'flag': c['cc']}),
                   'a': c['n'], 'also': ALSO.get(c['n']), 'ch': others(c, cs + [x for x in C if x['sub'] == c['sub']]), 'why': f"{c['n']}. {where(c)}"})
    odd = random.choice(rest)
    if len(cs) >= 3: qs.append({'q': f"Which of these does NOT belong in this lesson's group: {lst(sorted([cs[1]['n'], cs[2]['n'], odd['n']]))}?", 'a': odd['n'], 'ch': [cs[1]['n'], cs[2]['n']], 'why': f"{odd['n']} is not one of them; {cs[1]['n']} and {cs[2]['n']} are."})
    write(unit, lid, title, [flagvis(cs), mapvis(cs), 'links'], [('Why it matters', [why]), ('The basic idea', [idea]), ('How it works', [where(c) for c in cs[:6]]), ('Going deeper', deeper),
          ('In context', [f"Of these, {cs[0]['n']} is the largest, at {area(cs[0])}, and {cs[-1]['n']} the smallest, at {area(cs[-1])}." + (f" {lst(sorted({c['reg'] for c in full}))} each have at least one." if len({c['reg'] for c in full}) > 1 else f" All of them are in {full[0]['reg']}.")])], qs, explain)

big = sorted(C, key=lambda c: -c['area'])
pattern('patterns', 'largest', 'The largest countries', big[:8], 'Eight countries cover about half of the world\'s land. Knowing them gives you the outline of the world map.',
        f"From largest: {lst([c['n'] + ' (' + area(c) + ')' for c in big[:8]])}. Russia alone is larger than the next country, Canada, by about 7 million km².",
        'Name one of the eight largest countries by area.', ('Why do the largest countries matter for understanding the world map?', 'The eight largest countries cover about half of the world\'s land, so they shape the outline of every continent: Russia across northern Eurasia, Canada and the United States across North America, Brazil in South America, Australia, China, India and Argentina.'))
small = sorted([c for c in C if c['area'] > 0], key=lambda c: c['area'])
pattern('patterns', 'smallest', 'The smallest countries', small[:8], 'Microstates are tiny but independent, with their own flags, governments and often their own passports.',
        f"From smallest: {lst([c['n'] + ' (' + area(c) + ')' for c in small[:8]])}. Vatican City is smaller than many city parks.",
        'Name one of the eight smallest countries.', ('What do the smallest countries have in common?', 'Most microstates are either small islands, like Nauru, Tuvalu and the Marshall Islands, or enclaves inside larger neighbours in Europe, like Vatican City, Monaco, San Marino and Liechtenstein, that survived as independent states from older times.'))
for reg, name in (('Africa', 'Africa'), ('Europe', 'Europe'), ('Asia', 'Asia'), ('Americas', 'South America')):
    cs = sorted([c for c in C if c['land'] and c['reg'] == reg], key=lambda c: -c['area'])
    pattern('patterns', 'landlocked-' + reg.lower(), f'Landlocked countries of {name}', cs, 'A landlocked country has no coastline, so its trade must cross a neighbour to reach the sea. That shapes its economy and its politics.',
            f"{name} has {len(cs)} landlocked {'country' if len(cs) == 1 else 'countries'}: {lst([c['n'] for c in cs])}.",
            f'Name one landlocked country in {name}.', (f'Why does being landlocked matter for a country in {name}?', 'A landlocked country depends on its neighbours\' roads, railways and ports to trade by sea, which adds cost and delay and makes good relations with coastal neighbours important.'))
isl = sorted([c for c in C if not c['borders'] and not c['land']], key=lambda c: -c['area'])
pattern('patterns', 'islands', 'Island nations', isl, 'Many countries share no land border at all. Islands shape trade, defence and culture.',
        f"The largest countries with no land border: {lst([c['n'] for c in isl[:8]])}. In all, {len(isl)} countries share no land border with any other.",
        'Name a large country that shares no land border with any other.', ('How does being an island nation shape a country?', 'With no land borders, island nations depend on sea and air for trade and contact, are harder to invade, and often developed distinct cultures; many are also exposed to storms and rising seas.'))
most = [c for c in sorted(C, key=lambda c: -len(c['borders'])) if len(c['borders']) >= 10]
pattern('patterns', 'neighbours', 'Countries with the most neighbours', most, 'Some countries touch many others, which makes them crossroads of trade and sometimes of conflict.',
        f"Most land neighbours: {lst([c['n'] + ' (' + str(len(c['borders'])) + ')' for c in most[:8]])}.",
        'Name a country with at least ten land neighbours.', ('Why might having many neighbours be both an advantage and a challenge?', 'Many neighbours means many trading partners and routes, but also more borders to defend and more disputes to manage, which is why countries like China, Russia and Brazil have long and complicated foreign relations.'))
for lang in ('English', 'French', 'Spanish', 'Arabic', 'Portuguese'):
    cs = sorted([c for c in C if lang in c['lang']], key=lambda c: -c['area'])
    pattern('languages', lang.lower(), f'Where {lang} is spoken', cs, f"{lang} is an official or main language in {len(cs)} countries, a map of history: empires, trade and migration spread it.",
            f"The largest countries where {lang} is official: {lst([c['n'] for c in cs[:8]])}.",
            f'Name a country where {lang} is an official language.', (f'Why is {lang} spoken in so many countries?', f'{lang} spread mainly through empire, trade, religion and migration, and many countries kept it after independence as a language of government, education and business.'))
for code, nm in (('EUR', 'the euro'), ('USD', 'the US dollar'), ('XOF', 'the West African CFA franc')):
    cs = sorted([c for c in C if code in c['cur']], key=lambda c: -c['area'])
    pattern('languages', 'cur-' + code.lower(), f'Countries that use {nm}', cs, f'{len(cs)} countries use {nm}. Sharing a currency makes trade easier but means giving up control of interest rates.',
            f"Countries that use {nm}: {lst([c['n'] for c in cs[:8]])}{' and more' if len(cs) > 8 else ''}.",
            f'Name a country that uses {nm}.', ('What are the benefits and costs of sharing a currency?', 'A shared currency makes trade, travel and prices easier across borders, but each country gives up setting its own interest rates and exchange rate, which can hurt in a crisis.'))
json.dump({'id': 'world-geography', 'title': 'World Geography', 'promise': f"All {len(C)} countries: their flags, capitals and places on the map, region by region, then the patterns that connect them: size, coastlines, languages and currencies.",
           'accent': '#2f5d7c', 'group': 'Geography', 'order': 6, 'timeline': False,
           'units': [{'id': u, 'title': t, 'question': q, 'level': lv} for u, t, q, lv in [
               ('americas', 'The Americas', 'Which countries make up North, Central and South America and the Caribbean?', 'basic'),
               ('europe', 'Europe', 'Which countries make up Europe, from Iceland to Russia?', 'basic'),
               ('asia', 'Asia', 'Which countries make up Asia, from Türkiye to Japan?', 'basic'),
               ('africa', 'Africa', "Which countries make up Africa, the continent with the most countries?", 'basic'),
               ('oceania', 'Oceania', 'Which countries make up Australia and the Pacific islands?', 'basic'),
               ('patterns', 'Size, coasts and neighbours', 'What patterns of size and borders run across the world map?', 'moderate'),
               ('languages', 'Languages and currencies', 'How do shared languages and currencies connect countries?', 'moderate')]]},
          open(os.path.join(OUT, 'course.json'), 'w'), indent=1, ensure_ascii=False)
print(len(glob.glob(os.path.join(OUT, '*.md'))), 'lessons')

# hand-written explanations on top of the generated lessons
import sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import geo_intros; geo_intros.apply(OUT)

# fully hand-written lessons (tools/geo_hand/<file>.md) replace the generated file outright
import shutil
for _f in glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'geo_hand', '*.md')):
    shutil.copy(_f, os.path.join(OUT, os.path.basename(_f)))
