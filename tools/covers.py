"""Fetch a real, freely licensed photo as the cover of each course that has no photos of its own.

For each course it tries Wikipedia articles in order (an explicit "cover" article in course.json first,
then the course title and its parts) and takes the first lead image that is free and not of a person.
Writes img/covers/<course>.webp and img/covers.json, which tools/build.py uses for course covers.
Run:  python3 tools/covers.py   then   python3 tools/build.py
"""
import json, os, re, io, glob, sys, urllib.parse
sys.path.insert(0, os.path.dirname(__file__))
from PIL import Image
import wiki as fp
from dl_helper import commons_fetch
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUTDIR = os.path.join(ROOT, 'img', 'covers'); os.makedirs(OUTDIR, exist_ok=True)
JS = os.path.join(ROOT, 'img', 'covers.json')
out = json.load(open(JS)) if os.path.exists(JS) else {}

# Better articles for titles that do not name one subject
PICK = {'football-soccer': 'Association football', 'american-football': 'American football', 'fighting-martial-arts': 'Martial arts',
        'world-countries-capitals': 'World map', 'flags-currencies-transit': 'Flags of the world', 'international-cities': 'Skyline',
        'history-essentials': 'History', 'history-essentials-ii': 'Archaeology', 'philosophy-religion': 'Philosophy',
        'general-knowledge': 'Encyclopedia', 'core-general-knowledge-250': 'Library', 'comedy': 'Commedia dell\'arte',
        'math-science': 'Mathematics', 'body-medicine-psychology': 'Human body', 'space-animals-nature': 'Nature',
        'technology-ai': 'Computer', 'business-economics-finance': 'Stock exchange', 'politics-law-world-affairs': 'Parliament',
        'arts-music-theatre': 'Theatre', 'film-tv-video-games': 'Film', 'architecture-fashion-design': 'Architecture',
        'debate-rhetoric': 'Rhetoric', 'morality-ethics': 'Ethics', 'logic-critical-thinking': 'Logic', 'logic-iq-training': 'Puzzle',
        'aviation-airline-economics': 'Airliner', 'maritime-shipping-chokepoints': 'Container ship', 'rail-trucking': 'Freight train',
        'power-grids-mega-projects': 'Electrical grid', 'retail-grocery-margins': 'Supermarket', 'hospitality-real-estate': 'Hotel',
        'pharma-healthcare-systems': 'Hospital', 'sports-entertainment-business': 'Stadium', 'energy-commodities': 'Oil refinery',
        'geographic-constraints-resource': 'Strait of Hormuz', 'military-logistics-basing': 'Military logistics',
        'maritime-international-law': 'Law of the sea', 'trade-sanctions': 'Port of Rotterdam', 'how-modern-tech-works': 'Data center',
        'food-agricultural-supply-chains': 'Combine harvester', 'urban-planning-construction': 'Urban planning',
        'history-of-economic-technologica': 'Industrial Revolution', 'chess-rules-pieces-openings': 'Chess', 'poker-card-games': 'Playing card',
        'french-vocabulary-idioms': 'Paris', 'spanish-italian-german-essential': 'Madrid', 'etymology-latin-greek-roots': 'Latin',
        'world-writing-systems-alphabets': 'Rosetta Stone', 'probability-statistics-decision': 'Dice', 'non-western-history-power': 'Forbidden City',
        'everyday-chemistry-physics': 'Laboratory glassware', 'personal-finance-taxes': 'Coin', 'medicine-clinical-reasoning': 'Stethoscope',
        'law-contracts': 'Gavel', 'engineering-fundamentals': 'Bridge', 'software-cloud-cybersecurity': 'Server (computing)',
        'audit-investment-banking': 'Wall Street', 'agriculture-forestry-fisheries': 'Agriculture', 'journalism-diplomacy-intelligenc': 'Printing press',
        'culinary-food-science': 'Cooking', 'first-aid-wilderness-survival': 'First aid kit', 'home-auto-maintenance': 'Toolbox',
        'negotiation-body-language': 'Handshake', 'church-history-ecumenical-counci': 'First Council of Nicaea', 'asia-middle-east-oceania': 'Asia',
        'africa-south-america': 'Africa', 'human-anatomy-physiology': 'Human skeleton', 'corporate-finance-valuation': 'Stock market',
        'financial-accounting': 'Ledger', 'motorsport-racing': 'Formula One car', 'olympics-tennis-golf': 'Olympic Stadium (Athens)',
        'stratigraphy-paleontology-evolut': 'Stratigraphy', 'atmospheric-science-oceanography': 'Cumulus cloud', 'organic-polymer-industrial-chemi': 'Polymer',
        'molecular-biology-genetics-immun': 'DNA', 'astronomy-astrophysics-cosmology': 'Milky Way', 'discrete-math-combinatorics-grap': 'Graph theory',
        'number-theory-algebra-geometry-c': 'Euclidean geometry', 'decision-theory-game-theory-risk': 'Game theory', 'canadian-history-government-geog': 'Parliament Hill',
        'art-history-music': 'Louvre', 'great-inventions-discoveries-bio': 'Steam engine', 'ecology-environmental-science': 'Ecosystem',
        'nutrition-fitness-sleep-science': 'Vegetable', 'political-ideologies-systems-of': 'Ballot box', 'military-history-strategy': 'Castle',
        'english-mastery-advanced-vocabul': 'Dictionary', 'english-mastery-phrasal-verbs-id': 'Oxford English Dictionary', 'english-mastery-usage-collocatio': 'Typewriter',
        'english-mastery-speaking-registe': 'Lectern', 'psychology-cognitive-science': 'Human brain', 'philosophy-great-thinkers': 'Plato\'s Academy mosaic',
        'micro-macroeconomics': 'Economics', 'computer-science-fundamentals': 'Integrated circuit', 'calculus-linear-algebra-concepts': 'Calculus',
        'world-literature-classics': 'Book', 'us-history-civics': 'United States Capitol', 'language-starter-mandarin-japane': 'Chinese characters',
        'canadian-prime-ministers': 'Centre Block', 'canadian-civics-deep-dive': 'Supreme Court of Canada', 'world-civics-snapshots': 'United Nations',
        'adult-essentials-economy-news-li': 'Newspaper', 'neural-networks-deep-learning': 'Artificial neural network', 'literature-mythology': 'Parthenon',
        'north-america': 'Rocky Mountains', 'europe': 'Alps', 'baseball': 'Baseball field', 'basketball': 'Basketball court', 'hockey': 'Ice hockey'}

PICK.update({'africa-south-america': 'Victoria Falls', 'flags-currencies-transit': 'Banknote', 'language-starter-mandarin-japane': 'Calligraphy', 'pre-course-biology': 'Microscope', 'pre-course-physics': 'Pendulum', 'pre-course-finance': 'New York Stock Exchange', 'pre-course-statistics-probabilit': 'Galton board', 'pre-course-micro-macroeconomics': 'Marketplace', 'pre-course-psychology': 'Brain', 'pre-course-economics': 'Market (place)', 'pre-course-organizational-behavi': 'Office', 'calculus-linear-algebra-concepts': 'Slide rule', 'power-grids-mega-projects': 'Hoover Dam', 'pre-course-computer-science': 'Computer keyboard', 'micro-macroeconomics': 'Bazaar', 'discrete-math-combinatorics-grap': 'Seven Bridges of Königsberg', 'pre-course-health-basics': 'Fruit', 'pre-course-accounting': 'Abacus', 'pre-course-calculus-linear-algeb': 'Blackboard', 'pre-course-chemistry': 'Test tube', 'film-tv-video-games': 'Movie projector', 'asia-middle-east-oceania': 'Mount Fuji', 'pre-course-business-law': 'Courthouse', 'financial-accounting': 'Calculator', 'world-civics-snapshots': 'Palace of Westminster'})
PICK.update({'arts-music-theatre': 'Palais Garnier', 'comedy': 'Theatre of Dionysus', 'english-mastery-speaking-registe': 'Microphone', 'engineering-fundamentals': 'Golden Gate Bridge', 'football-soccer': 'Wembley Stadium', 'american-football': 'Lambeau Field', 'hockey': 'Hockey puck', 'pre-course-calculus-linear-algeb': 'Slide rule', 'pre-course-marketing-operations': 'Billboard', 'technology-ai': 'Data center', 'pre-course-physics': "Newton's cradle", 'pre-course-micro-macroeconomics': 'Market stall', 'pre-course-computer-science': 'Motherboard'})
courses = []
for cj in glob.glob(os.path.join(ROOT, 'content', '*', 'course.json')):
    c = json.load(open(cj)); cid = c['id']
    if not c.get('imported') or cid in out: continue
    title = re.sub(r'^Pre-Course:\s*', '', c['title'])
    cands = [PICK.get(cid)] if PICK.get(cid) else []
    cands += [title] + [p.strip() for p in re.split(r',|&| and |:', title) if len(p.strip()) > 3]
    courses.append((cid, [x for x in dict.fromkeys(cands) if x]))
titles = sorted({t for _, cs in courses for t in cs}); info = {}
for i in range(0, len(titles), 50):
    b = titles[i:i + 50]
    d = fp.get(fp.WP, {'action': 'query', 'format': 'json', 'titles': '|'.join(b), 'prop': 'pageprops', 'ppprop': 'page_image_free|wikibase-shortdesc', 'redirects': 1})
    q = d.get('query', {}); back = {t: t for t in b}
    for x in q.get('normalized', []): back[x['to']] = x['from']
    for x in q.get('redirects', []): back[x['to']] = back.get(x['from'], x['from'])
    for p in q.get('pages', {}).values():
        pp = p.get('pageprops', {}); f = pp.get('page_image_free')
        if not f or fp.person_desc(pp.get('wikibase-shortdesc', '')) or fp.SKIP_FILE.search(f) or f.lower().endswith('.svg'): continue
        info[back.get(p['title'], p['title'])] = (p['title'], f)
files = {}
for cid, cs in courses:
    for t in cs:
        if t in info: files[cid] = info[t]; break
cred = fp.credits({f.replace(' ', '_') for _, f in files.values()}) if files else {}
for cid, (pt, f) in files.items():
    b = commons_fetch(f, sizes=(500, 330, 960))
    if not b: continue
    try:
        im = Image.open(io.BytesIO(b))
        if im.mode in ('RGBA', 'LA', 'P'):
            im = im.convert('RGBA'); bg = Image.new('RGB', im.size, 'white'); bg.paste(im, mask=im.split()[-1]); im = bg
        im = im.convert('RGB'); im.thumbnail((640, 640)); im.save(os.path.join(OUTDIR, f'{cid}.webp'), 'WEBP', quality=70)
    except Exception as e:
        print('bad', cid, e); continue
    u = f.replace(' ', '_')
    out[cid] = {'kind': 'photo', 'src': f'img/covers/{cid}.webp', 'alt': pt, 'credit': cred.get(u, '') or 'Wikimedia Commons',
                'link': 'https://commons.wikimedia.org/wiki/File:' + urllib.parse.quote(u), 'w': im.width, 'h': im.height}
    print('ok', cid, pt, flush=True)
json.dump(out, open(JS, 'w'), ensure_ascii=False, indent=1)
print('covers', len(out), 'missing', [c for c, _ in courses if c not in out])
