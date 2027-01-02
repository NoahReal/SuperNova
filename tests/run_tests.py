"""End-to-end checks for Supernova. Run from the repository root:  python3 tests/run_tests.py
Needs: pip install playwright && playwright install chromium"""
import asyncio, glob, json, os, subprocess, sys, threading, http.server, socketserver, functools
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = 8791
fails = []
def check(ok, msg):
    print(('PASS ' if ok else 'FAIL ') + msg)
    if not ok: fails.append(msg)

# 1. the content build must pass its own validation
r = subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'build.py')], capture_output=True, text=True)
check(r.returncode == 0, 'content build: ' + r.stdout.strip().splitlines()[-1])

def serve():
    h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
    h.log_message = lambda *a: None
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(('127.0.0.1', PORT), h) as s: s.serve_forever()
threading.Thread(target=serve, daemon=True).start()

CLR = "localStorage.clear();localStorage.setItem('supernova-mode', JSON.stringify({who:'guest'}))"

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 1280, 'height': 900})
        errs = []
        async def through_cards():   # Hockey's lessons are cards: answer each card's question, then continue to the quiz
            for _ in range(16):
                if await pg.locator('.cardbar').count() == 0: return
                if await pg.locator('.lcq.cur').count() and not await pg.locator('.lcq.cur[data-done]').count(): await pg.locator('.lcq.cur .lcqopt').first.click(); await pg.wait_for_timeout(150)
                await pg.click('.cbnext'); await pg.wait_for_timeout(350)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        base = f'http://127.0.0.1:{PORT}/'
        await pg.goto(base); await pg.evaluate(CLR); await pg.goto(base + '#/welcome'); await pg.wait_for_timeout(500)
        index = json.loads(await pg.evaluate("fetch('data/index.json').then(r=>r.text())"))

        # 2. every lesson has at least one visual, and every lesson page renders without errors
        missing, bad = [], []
        await pg.evaluate("localStorage.setItem('supernova-v2', JSON.stringify({v:2,enrolled:['religions','history','philosophy'],active:'religions',lessons:{},q:{},drills:{},log:{},settings:{theme:'light'}}))")
        for c in index:
            course = json.loads(await pg.evaluate(f"fetch('data/{c['id']}.json').then(r=>r.text())"))
            # mark all passed so every page is open
            await pg.evaluate("(ids)=>{const s=JSON.parse(localStorage.getItem('supernova-v2'));ids.forEach(k=>s.lessons[k]={passed:1});localStorage.setItem('supernova-v2',JSON.stringify(s))}", [f"{c['id']}/{l['id']}" for l in course['lessons']])
            await pg.reload(); await pg.wait_for_timeout(300)
            # every lesson must have a visual; hand-written courses render every page, imported ones a sample (first, last, any with a map)
            sample = course['lessons'] if not c.get('imported') else [l for i, l in enumerate(course['lessons']) if i in (0, len(course['lessons']) - 1) or any(v['kind'] == 'map' for v in l['visuals'])][:4]
            missing += [f"{c['id']}/{l['id']}" for l in course['lessons'] if not l['visuals']]
            for l in sample:
                n0 = len(errs)
                await pg.goto(base + f"#/c/{c['id']}/{l['id']}")
                try:
                    await pg.wait_for_selector('.lesson figure', timeout=4000, state='attached'); ok = True
                except Exception: ok = False
                if not ok or len(errs) > n0: bad.append(f"{c['id']}/{l['id']}")
        check(not missing, f'every lesson has a visual ({sum(len(c["lessons"]) for c in index)} lessons)' + (': missing ' + ', '.join(missing[:5]) if missing else ''))
        check(not bad, f'lesson pages render with their visuals and no errors ({len(index)} courses)' + (': ' + ', '.join(bad[:5]) if bad else ''))
        # only photos a lesson shows: photos.json also lists ones held back after the check by eye
        used = {v['src'] for f in glob.glob(os.path.join(ROOT, 'data', '*.json')) for d in [json.load(open(f))] if isinstance(d, dict) and isinstance(d.get('lessons'), list) for l in d['lessons'] if isinstance(l, dict) for v in l.get('visuals', []) if v.get('kind') == 'photo'}
        gone = sorted(s for s in used if not os.path.exists(os.path.join(ROOT, s)))
        check(not gone, f'{len(used)} lesson photos exist on disk' + (': missing ' + ', '.join(gone[:5]) if gone else ''))

        # 3. a fresh learner: pick a course, take the first lesson, miss one question, retry, pass
        await pg.evaluate(CLR); await pg.goto(base); await pg.wait_for_timeout(400)
        check(await pg.evaluate("location.hash") == '#/welcome' and await pg.locator('.stcard').count() >= 8, 'a new visitor lands on "What do you want to learn?" with popular courses')
        await pg.click('.stcard >> nth=0'); await pg.wait_for_timeout(1200)
        check((await pg.evaluate("location.hash")).count('/') == 3 and await pg.locator('.lesson h1').count() == 1, 'tapping a course opens its first lesson straight away')
        st0 = json.loads(await pg.evaluate("localStorage.getItem('supernova-v2')"))
        check(st0['goal']['min'] == 30 and st0['setup'] and len(st0['enrolled']) == 1, 'a new learner starts with the default goal, changeable later')
        cid, lid = (await pg.evaluate("location.hash")).split('/')[2:4]
        course = json.loads(await pg.evaluate(f"fetch('data/{cid}.json').then(r=>r.text())"))
        L = next(l for l in course['lessons'] if l['id'] == lid)
        check(await pg.locator('.qfacts').count() == 1, 'the lesson quiz explains what it covers before you start')
        await through_cards(); await pg.click('text=Start the quiz'); await pg.wait_for_timeout(100)
        if (L.get('level') or 'basic') == 'basic':
            check(await pg.locator('.qbox .opts .opt').count() >= 3 and await pg.locator('.qbox input, .qbox textarea').count() == 0, 'a Basic quiz is multiple choice, with no typing')
        byq = {q['q']: q for q in L['questions']}
        async def answer(q, right=True):
            if q['type'] == 'order':
                for it in q['items']: await pg.click(f".order button:has-text({json.dumps(it)})")
            elif await pg.locator('.qbox .opts').count():   # Basic: multiple choice
                opts = await pg.locator('.qbox .opts .opt').all_inner_texts()
                pick = q['a'] if right else next(o for o in opts if o != q['a'])
                await pg.locator('.qbox .opts .opt').nth(opts.index(pick)).click()
            elif not right:
                await pg.click("#check >> text=I don't know")
            else:
                text = q.get('model') or q.get('a')
                if q['type'] == 'explain': text = text + ' This is my explanation in my own words.'
                await pg.fill('.qbox input, .qbox textarea', text); await pg.click('.qbox >> text=Check')
            await pg.wait_for_timeout(80)
            if await pg.locator('.rubric').count():
                for box in await pg.locator('.rubric input').all(): await box.check()
                await pg.click('text=Done marking')
            if await pg.locator('.fb >> text=Did your answer').count(): await pg.click('.fb >> text=Yes')
            await pg.click('.fb >> text=Next'); await pg.wait_for_timeout(80)
        async def run_quiz(wrong):
            n = 0
            while await pg.locator('#check .qbox').count():
                text = await pg.inner_text('#check .qbox p.q'); q = byq.get(text)
                if q is None:  # a question from an earlier lesson: just skip it
                    if await pg.locator('#check .qbox .opts').count(): await pg.click('#check .qbox .opts .opt >> nth=0')
                    else: await pg.click("#check >> text=I don't know")
                    await pg.click('.fb >> text=Next'); await pg.wait_for_timeout(80); continue
                await answer(q, right=not (q['type'] not in ('explain', 'order') and n < wrong)); n += q['type'] not in ('explain', 'order')
        ngr = len([q for q in L['questions'] if q['type'] not in ('explain', 'order')])
        await run_quiz(wrong=max(2, int(ngr * 0.3) + 1))       # enough wrong to fall under the 70% pass mark
        check(await pg.locator('.result.bad').count() == 1 and await pg.locator('ol.missed li').count() >= 2, 'a failed quiz shows a score, results by section and what to fix')
        await pg.click('text=Retake the'); await pg.wait_for_timeout(80)
        await run_quiz(wrong=0)
        check(await pg.locator('.result.ok').count() == 1 and await pg.locator('.ring').count() == 1, 'retaking only the missed questions can pass the lesson')
        st = json.loads(await pg.evaluate("localStorage.getItem('supernova-v2')"))
        nq = len([q for q in L['questions'] if not ((L.get('level') or 'basic') == 'basic' and q['type'] == 'explain')])
        check(f'{cid}/{lid}' in st['lessons'] and len([k for k in st['q'] if k.startswith(f'{cid}/{lid}/')]) == nq, 'passing a lesson schedules all its quiz questions for review')

        # 4. reviews come only from the course you are in
        await pg.evaluate("const s=JSON.parse(localStorage.getItem('supernova-v2'));for(const k in s.q)s.q[k].due=Date.now()-1000;s.sess=null;s.day=null;localStorage.setItem('supernova-v2',JSON.stringify(s))")
        await pg.goto(base + '#/'); await pg.reload(); await pg.wait_for_timeout(400)
        await pg.click('.tdcard a.btn[href="#/day"]'); await pg.wait_for_timeout(500)
        check((await pg.evaluate("location.hash")) == '#/day' and 'warm-up' in (await pg.inner_text('#rv .eyebrow')).lower(), "today's session starts with a warm-up review")
        froms = set()
        for _ in range(10):
            if not await pg.locator('.qbox').count(): break
            froms.add(await pg.inner_text('#rv p.muted a'))
            if await pg.locator('.order').count():
                while await pg.locator('.order button:not([disabled])').count(): await pg.click('.order button:not([disabled]) >> nth=0')
            elif await pg.locator('.qbox .opts').count(): await pg.click('.qbox .opts .opt >> nth=0')
            else: await pg.click("text=I don't know")
            await pg.wait_for_timeout(60); await pg.click('.fb >> text=Next'); await pg.wait_for_timeout(60)
        check(froms == {L['title']}, f'reviews only come from lessons you passed in this course ({len(froms)} source)')
        await pg.wait_for_timeout(400)
        check((await pg.evaluate("location.hash")).startswith(f'#/c/{cid}/'), 'after the warm-up, the session moves on to the next lesson')

        # 5. typed answers: right, wrong and unsure are told apart
        m = await pg.evaluate("import('./js/core.js').then(c=>[c.match('Edict of milan',['Edict of Milan']),c.match('x',['Hajj']),c.match('nicaea',['Council of Nicaea'])].join(','))")
        check(m == '1,0,-1', f'answer matching ({m})')
        m = await pg.evaluate("import('./js/core.js').then(c=>[c.match('the USA',['United States']),c.match('fertile crescents',['The Fertile Crescent']),c.match('it was in the Fertile Crescent',['Fertile Crescent']),c.match('WW2',['Second World War']),c.match('Rome',['Athens'])].join(','))")
        check(m == '1,1,1,1,0', f'close answers count: short forms, plurals, answers inside a sentence ({m})')

        # 6. World Religions reference and a scripture list drilled to completion
        n0 = len(errs)
        for r in ['religions', 'religions/islam', 'scripture', 'trees', 'timeline', 'figures', 'texts']:
            await pg.goto(base + '#/ref/' + r); await pg.wait_for_timeout(120)
        await pg.goto(base + '#/drill/pillars'); await pg.wait_for_timeout(200)
        items = ['Shahada', 'Salat', 'Zakat', 'Sawm', 'Hajj']
        for _ in range(80):
            if await pg.locator('text=List complete').count(): break
            if await pg.locator('.fb >> text=Next').count(): await pg.click('.fb >> text=Next'); await pg.wait_for_timeout(30); continue
            q = await pg.inner_text('.qbox .q')
            import re
            if 'first' in q: ans = items[0]
            elif m2 := re.search(r'after (.+?)[\?\.]$', q): ans = items[items.index(m2.group(1)) + 1]
            elif m2 := re.search(r'before (.+?)\?$', q): ans = items[items.index(m2.group(1)) - 1]
            elif m2 := re.search(r'What number is (.+?) in', q): ans = 'Number ' + str(items.index(m2.group(1)) + 1)
            else: ans = None
            if await pg.locator('.qbox input').count(): await pg.fill('.qbox input', ans); await pg.press('.qbox input', 'Enter')
            else: await pg.click(f".opts button:text-is({json.dumps(ans)})")
            await pg.wait_for_timeout(30)
        check(await pg.locator('text=List complete').count() == 1 and len(errs) == n0, 'reference pages render and a scripture list can be drilled to completion')


        # 8. unit review, connection questions, timeline, people, feedback, pilot
        n0 = len(errs)
        await pg.set_viewport_size({'width': 1280, 'height': 900})
        rel = json.loads(await pg.evaluate("fetch('data/religions.json').then(r=>r.text())"))
        u1 = [l['id'] for l in rel['lessons'] if l['unit'] == rel['units'][0]['id']]
        await pg.evaluate("(ids)=>{const s=JSON.parse(localStorage.getItem('supernova-v2'));s.enrolled=['religions'];s.active='religions';ids.forEach(k=>s.lessons['religions/'+k]={passed:Date.now()-2*864e5});s.units={};localStorage.setItem('supernova-v2',JSON.stringify(s))}", u1)
        await pg.reload(); await pg.wait_for_timeout(200); await pg.goto(base + f"#/unit/religions/{rel['units'][0]['id']}"); await pg.wait_for_timeout(300)
        for _ in range(15):
            if not await pg.locator('#ts .qbox').count(): break
            if await pg.locator('.order').count():
                while await pg.locator('.order button:not([disabled])').count(): await pg.click('.order button:not([disabled]) >> nth=0')
            else: await pg.click("text=I don't know")
            await pg.wait_for_timeout(40); await pg.click('.fb >> text=Next'); await pg.wait_for_timeout(40)
        await pg.wait_for_timeout(200)
        st = json.loads(await pg.evaluate("localStorage.getItem('supernova-v2')"))
        check(f"religions/{rel['units'][0]['id']}" in st['units'], 'a unit review can be taken once its lessons are passed, and its score is saved')
        conn = await pg.evaluate("import('./js/core.js').then(async c=>{const d=await c.getCourse('religions');return c.dueQuestions(d).filter(x=>x.conn).length})")
        check(conn > 0, f'connection questions come due between lessons you passed ({conn})')
        for h in ['#/timeline/religions', '#/timeline/history', '#/people/philosophy', '#/people/religions/Paul']:
            await pg.goto(base + h); await pg.wait_for_timeout(150)
        ok = await pg.evaluate("document.querySelectorAll('.figs div').length > 0")
        await pg.goto(base + f"#/c/religions/{u1[0]}"); await pg.wait_for_timeout(300)
        await pg.click('.lfb summary'); await pg.click('.fbk button >> nth=0'); await pg.wait_for_timeout(80)
        fb = await pg.evaluate("JSON.parse(localStorage.getItem('supernova-v2')).feedback.length")
        await pg.goto(base + '#/settings'); await pg.wait_for_timeout(200)
        await pg.fill('#pc', 'TEST-01'); await pg.click('text=Join'); await pg.wait_for_timeout(100)
        async with pg.expect_download() as dl:
            await pg.click('text=Download results file')
        d = await dl.value
        check(ok and fb == 1 and d.suggested_filename.startswith('supernova-pilot-TEST-01') and len(errs) == n0, 'timeline, people, feedback and pilot export all work')

        # 6b. levels, placement, goals, path and audio
        hist = json.loads(await pg.evaluate("fetch('data/history.json').then(r=>r.text())"))
        lvls = [l['level'] for l in hist['lessons']]
        check(lvls[0] == 'basic' and lvls[-1] == 'advanced' and lvls == sorted(lvls, key=['basic', 'moderate', 'advanced'].index), 'courses run Basic, then Moderate, then Advanced')
        await pg.evaluate("const s=JSON.parse(localStorage.getItem('supernova-v2'));s.enrolled=['history'];s.lessons={};localStorage.setItem('supernova-v2',JSON.stringify(s))")
        await pg.goto(base + '#/c/history'); await pg.reload(); await pg.wait_for_timeout(500)
        check(await pg.locator('section.level').count() == 3 and await pg.locator('section.level.locked').count() == 2, 'the course page shows three levels, with Moderate and Advanced locked')
        await pg.goto(base + '#/place/history/moderate'); await pg.wait_for_timeout(500)
        basic = {l['id']: l for l in hist['lessons'] if l['level'] == 'basic'}
        for _ in range(12):
            if not await pg.locator('.qbox').count(): break
            qtext = await pg.inner_text('.qbox .q')
            btns = set(await pg.locator('.order button').all_inner_texts()) if await pg.locator('.order').count() else None
            q = next((q for l in basic.values() for q in l['questions'] if q['q'] == qtext and (btns is None or set(q.get('items', [])) == {b.split('\n')[-1].strip() for b in btns})), None)
            if q is None: q = next((q for l in basic.values() for q in l['questions'] if q['q'] == qtext), None)
            await answer(q)
        st = json.loads(await pg.evaluate("localStorage.getItem('supernova-v2')"))
        check(st['levels'].get('history/moderate'), 'passing the placement check opens the next level')
        await pg.goto(base + '#/c/history'); await pg.wait_for_timeout(400)
        nxt = await pg.inner_text('.chead .btn')
        mod_titles = [l['title'] for l in hist['lessons'] if l['level'] == 'moderate']
        check(any(t in nxt for t in mod_titles), 'after placement, your next lesson starts in the new level')
        await pg.evaluate("const s=JSON.parse(localStorage.getItem('supernova-v2'));const d=new Date().toLocaleDateString('en-CA');const y=new Date(Date.now()-864e5).toLocaleDateString('en-CA');s.goal.min=30;s.time={[d]:1900,[y]:1000};localStorage.setItem('supernova-v2',JSON.stringify(s))")
        await pg.goto(base + '#/progress'); await pg.reload(); await pg.wait_for_timeout(500)
        streak_n = await pg.evaluate("document.querySelector('.progress b').textContent")
        check(streak_n == '2' and await pg.locator('.week .st.met').count() == 1 and await pg.locator('.week .st.part').count() == 1, 'a met day and a half-met day both count toward the streak')
        await pg.goto(base + '#/path'); await pg.wait_for_timeout(400)
        check(await pg.locator('.year').count() == 5, 'the Path page shows five years')
        await pg.goto(base + f'#/c/history/{hist["lessons"][0]["id"]}'); await pg.wait_for_timeout(400)
        check(await pg.locator('.audiobar').count() == 1 and await pg.evaluate("import('./js/audio.js').then(m => m.rankedVoices().every(v => !/compact|espeak/i.test(v.name)))"), 'lessons can be listened to, with human-sounding voices only')

        # 6c. maths: every generator accepts its own answer; a maths lesson gives practice problems with worked steps
        bad = await pg.evaluate("import('./js/maths.js').then(m => { let b = []; for (const [k, f] of Object.entries(m.GEN)) for (let i = 0; i < 50; i++) { const p = f(); if (!p.check(p.a) || !p.steps.length) b.push(k); } return [...new Set(b)]; })")
        check(not bad, 'maths generators: every problem accepts its own answer and has steps' + (': ' + ', '.join(bad) if bad else ''))
        await pg.evaluate("const s=JSON.parse(localStorage.getItem('supernova-v2'));s.enrolled=['maths-foundations'];localStorage.setItem('supernova-v2',JSON.stringify(s))")
        await pg.goto(base + '#/c/maths-foundations/place'); await pg.reload(); await pg.wait_for_timeout(500)
        await pg.click('text=Give me a problem'); await pg.wait_for_timeout(100)
        await pg.click('#practice >> text=Show me how'); await pg.wait_for_timeout(100)
        check(await pg.locator('#practice ol.steps li').count() >= 2 and await pg.locator('.mathviz').count() >= 1, 'maths lessons have a diagram and practice problems with step-by-step solutions')

        # 6d. World History has all three levels; merged courses carry progress over; photo credits page
        hd = json.load(open(os.path.join(ROOT, 'data', 'history.json')))
        lvn = {x: sum(1 for l in hd['lessons'] if l['level'] == x) for x in ('basic', 'moderate', 'advanced')}
        check(all(v >= 8 for v in lvn.values()), f'World History has lessons at every level {lvn}')
        he = json.load(open(os.path.join(ROOT, 'data', 'history-essentials.json')))
        await pg.evaluate("ids => {const s=JSON.parse(localStorage.getItem('supernova-v2'));s.enrolled=['history-essentials'];s.mergedDone={};s.levels={};ids.forEach(i=>s.lessons['history-essentials/'+i]={passed:Date.now()});localStorage.setItem('supernova-v2',JSON.stringify(s))}", [l['id'] for l in he['lessons']])
        await pg.goto(base + '#/library'); await pg.reload(); await pg.wait_for_timeout(500)
        st = await pg.evaluate("JSON.parse(localStorage.getItem('supernova-v2'))")
        check('history' in st['enrolled'] and st['levels'].get('history/moderate'), 'progress in History Essentials carries over to World History')
        await pg.goto(base + '#/credits'); await pg.wait_for_timeout(600)
        check(await pg.locator('.credits tr').count() > 100, 'the photo credits page lists every photo')

        # 6f. geography: real flags and highlighted maps in the questions
        await pg.evaluate("const s=JSON.parse(localStorage.getItem('supernova-v2'));s.enrolled=['world-geography'];localStorage.setItem('supernova-v2',JSON.stringify(s))")
        await pg.goto(base + '#/c/world-geography/north-america'); await pg.reload(); await pg.wait_for_timeout(600)
        check(await pg.locator('.flist img[data-flag]').count() == 3 and await pg.locator('.wmap, .gmap').count() == 1, 'geography lessons show real flags and a map')
        await through_cards(); await pg.click('text=Start the quiz'); await pg.wait_for_timeout(400); seen = 0
        for _ in range(6):
            seen += await pg.locator('.qflag, .wmap.quiz').count()
            if seen: break
            if await pg.locator("text=I don't know").count(): await pg.click("text=I don't know")
            elif await pg.locator('.qbox .opts .opt').count(): await pg.locator('.qbox .opts .opt').first.click()
            else:   # an ordering question came up: start the quiz again, its questions come in a new order
                await pg.reload(); await pg.wait_for_timeout(600); await through_cards(); await pg.click('text=Start the quiz'); await pg.wait_for_timeout(400); continue
            await pg.wait_for_timeout(150); await pg.click('.fb >> text=Next'); await pg.wait_for_timeout(250)
        check(seen > 0, 'flag and map questions show the flag or the highlighted map')

        # 6h. finding courses: interests, gaps, time, a spot check, then three courses with reasons; subjects scroll sideways
        await pg.evaluate("const s=JSON.parse(localStorage.getItem('supernova-v2'));s.enrolled=[];s.profile=null;localStorage.setItem('supernova-v2',JSON.stringify(s))")
        await pg.goto(base + '#/find'); await pg.reload(); await pg.wait_for_selector('.oopt')
        await pg.click('.oopt:has-text("Understand the world")'); await pg.click('#onext')
        await pg.click('.oopt:has-text("Science, space")'); await pg.click('#onext'); await pg.click('.ochip:has-text("Stars, planets")'); await pg.click('#onext')
        await pg.click('.oopt:has-text("Maths and numbers")'); await pg.click('#onext'); await pg.wait_for_selector('.oans')
        bank = json.load(open(os.path.join(ROOT, 'data', 'placement.json'))); first = None
        for _ in range(8):   # answer every level question on the first course correctly, then say "I don't know"
            if not await pg.locator('.oans:not(:disabled)').count(): break
            name = await pg.locator('.ocq span').inner_text(); first = first or name; q = await pg.locator('.ocheck h2').inner_text()
            right = next((v[1] for c in bank.values() for v in c.values() if v[0] == q), None)
            if name == first and right: await pg.locator('.oans', has_text=right).first.click()
            else: await pg.click('.oans.dk')
            await pg.click('#onext'); await pg.wait_for_timeout(150)
        await pg.wait_for_selector('.opick'); picks = await pg.locator('.opick h2').all_inner_texts(); why = await pg.locator('.opb').all_inner_texts()
        check(len(picks) == 3 and 'Astronomy' in picks[0] and 'Maths Foundations' in picks and all('Because' in x and 'Starts with' in x for x in why), f'the course finder gives a plan of three fitting courses, each with a reason and a starting point: {picks}')
        check('Moderate level' in why[0], 'someone who already knows the basics starts at the Moderate level')
        await pg.click('[data-do=swap] >> nth=2'); await pg.wait_for_timeout(300); check((await pg.locator('.opick h2').all_inner_texts())[2] != picks[2], 'any course in the plan can be swapped')
        reach = await pg.evaluate("import('./js/onboard.js').then(m => m.courseIds())"); lost = [c['id'] for c in index if not c.get('merged') and c['id'] not in reach]
        check(not lost and set(bank) == set(reach), 'every course can be recommended and has its level questions' + (': ' + ', '.join(lost[:5]) if lost else ''))
        await pg.click('#onext'); await pg.wait_for_timeout(500); sv = json.loads(await pg.evaluate("localStorage.getItem('supernova-v2')"))
        check(len(sv['enrolled']) == 3 and bool(sv['levels'].get('astronomy/moderate')), 'and starts them at the right level')
        await pg.goto(base + '#/library'); await pg.wait_for_selector('.lrow'); await pg.wait_for_timeout(300)
        rows = await pg.evaluate("[...document.querySelectorAll('.lrow')].map(r => r.scrollWidth > r.clientWidth)")
        await pg.locator('.shelfnav button:not([hidden]):not(:disabled)').first.click(); await pg.wait_for_timeout(800)
        check(sum(rows) >= 10 and await pg.evaluate("Math.max(...[...document.querySelectorAll('.lrow')].map(r => r.scrollLeft))") > 100, 'subject rows scroll sideways')

        # 6i. the encyclopedia: every deck loads and every game in it can be played
        decks = json.load(open(os.path.join(ROOT, 'data', 'decks.json')))
        for dk in decks:
            n0 = len(errs); played = []
            await pg.goto(base + f"#/know/{dk['id']}"); await pg.wait_for_selector('.egames'); games = [h.split('/')[-1] for h in await pg.evaluate("[...document.querySelectorAll('.egames a')].map(a => a.getAttribute('href'))")]
            for g in games:
                await pg.goto(base + f"#/know/{dk['id']}/{g}"); await pg.wait_for_selector('#eg > *'); await pg.wait_for_timeout(80)
                if await pg.locator('.eclues li, .eopts button, .eboard .spot, .ecard').count(): played.append(g)
            first = await pg.evaluate("id => fetch('data/deck-' + id + '.json').then(r => r.json()).then(d => [d.lists[0].id, d.lists[0].items.find(i => !/^No /.test(i[1]))[1], Object.keys(d.kinds)[0]])", dk['id'])
            await pg.goto(base + f"#/know/{dk['id']}/list/{first[0]}"); await pg.wait_for_selector('#ei'); await pg.fill('#ei', first[1]); await pg.wait_for_timeout(80); filled = await pg.locator('.egrid .ok').count()
            await pg.goto(base + f"#/know/{dk['id']}/cards/{first[2]}"); await pg.wait_for_selector('.emini'); album = await pg.locator('.emini').count()
            check(played == games and len(games) >= 4 and filled >= 1 and album >= 5 and len(errs) == n0, f"encyclopedia deck {dk['id']}: {dk['n']} entries, games {', '.join(games)}" + (f' (played {played}, filled {filled}, album {album}, errors {errs[n0:][:2]})' if played != games or not filled or len(errs) > n0 else ''))
        # lesson text is rendered, never shown with its markup
        raw = await pg.evaluate("""async () => { const idx = await (await fetch('data/index.json')).json(), pick = [];
            for (const c of idx.filter(c => !c.merged)) { const d = await (await fetch('data/' + c.id + '.json')).json(); const hit = d.lessons.find(l => JSON.stringify(l.sections).match(/\\*\\*|\\\\n- |\\\\n\\\\|/)); if (hit) pick.push(c.id + '/' + hit.id); } return pick; }""")
        keep = await pg.evaluate("localStorage.getItem('supernova-v2')"); who = await pg.evaluate("Object.keys(localStorage).filter(k => k.includes('mode')).map(k => [k, localStorage.getItem(k)])")
        await pg.evaluate("ks => ks.forEach(([k]) => localStorage.setItem(k, JSON.stringify({ who: 'admin' })))", who); await pg.reload(); marks = []
        for r in raw:
            await pg.goto(base + '#/c/' + r); await pg.wait_for_selector('.lesson'); await pg.wait_for_timeout(40)
            bad = await pg.evaluate("[...document.querySelectorAll('.lsum, .recap, .lsec p, .lsec li, .lsec dd, .lsec dt, .lsec td')].map(e => { const c = e.cloneNode(true); c.querySelectorAll('code').forEach(x => x.remove()); return c.textContent; }).filter(t => /\\*\\*|^\\s*- |^\\||```/.test(t)).slice(0, 2)")
            if bad: marks.append((r, bad[0][:60]))
        await pg.evaluate("([ks, s]) => { ks.forEach(([k, v]) => localStorage.setItem(k, v)); localStorage.setItem('supernova-v2', s); }", [who, keep]); await pg.reload(); await pg.wait_for_timeout(300)
        check(len(raw) > 20 and not marks, f'bold, lists and tables display properly (one lesson from each of {len(raw)} courses) {marks[:3]}')
        # careers and the code runner
        for cr in json.load(open(os.path.join(ROOT, 'data', 'careers.json'))):
            have = {c['id']: c for c in json.load(open(os.path.join(ROOT, 'data', 'index.json')))}
            refs = [r for s in cr['stages'] for r in s['lessons'] if '#' not in r]
            lost = [r for r in refs if r.split('/')[0] not in have or r.split('/')[1] not in {l['id'] for l in have[r.split('/')[0]]['lessons']} or have[r.split('/')[0]].get('merged')]
            check(not lost, f"every lesson on the {cr['title']} path exists {lost[:3]}")
            await pg.goto(base + f"#/careers/{cr['id']}"); await pg.wait_for_selector('.ccol'); parts_n = await pg.locator('.ccol a').count(); n = 0
            for i in range(parts_n):
                await pg.goto(base + f"#/careers/{cr['id']}/{i + 1}"); await pg.wait_for_selector('.cplist'); n += await pg.locator('.cplist a').count()
            await pg.goto(base + f"#/careers/{cr['id']}"); await pg.wait_for_selector('.carready')
            await pg.locator('.carready input').first.check(); await pg.reload(); await pg.wait_for_selector('.carready')
            check(parts_n == len(cr['stages']) and n >= len(refs) and await pg.locator('.carready input').first.is_checked(), f"{cr['title']} is a collection of {parts_n} courses in order, {n} lessons, and remembers what you tick")
        ran = {}
        for lang, sign in (('js', 'Waterfront 240'), ('ts', '240'), ('python', 'Ghosts 225'), ('sql', '240')):
            await pg.goto(base + f'#/code/{lang}'); await pg.wait_for_selector('.codelab [data-a=run]'); await pg.click('.codelab [data-a=run]')
            try: await pg.wait_for_selector('.labprint, .ltable', timeout=40000); ran[lang] = sign in await pg.locator('.labcon').inner_text()
            except Exception: ran[lang] = False
        await pg.goto(base + '#/code/react'); await pg.wait_for_selector('.codelab [data-a=run]'); await pg.click('.codelab [data-a=run]'); fr = pg.frame_locator('.labview iframe')
        try: await fr.locator('button').click(timeout=15000); ran['react'] = '1' in await fr.locator('button').inner_text()
        except Exception: ran['react'] = False
        check(all(ran.values()), f'the code pad runs every language ({ran})')

        # 6g. game layer: XP, quick wins, daily quiz, mistakes, achievements
        await pg.evaluate("const s=JSON.parse(localStorage.getItem('supernova-v2'));s.enrolled=['history'];s.setup=true;s.lessons['history/agri']={passed:Date.now()-864e5};s.q['history/agri/0']={s:1,d:5,last:Date.now()-864e5,due:Date.now()+9e9,reps:1,lapses:1,failedLast:true};s.xp=null;s.ach={};s.quick={};localStorage.setItem('supernova-v2',JSON.stringify(s))")
        await pg.goto(base + '#/reviews'); await pg.reload(); await pg.wait_for_timeout(800)
        check(await pg.locator('.extras >> text=Daily quiz').count() == 1 and await pg.locator('.extras >> text=Fix your mistakes').count() == 1, 'Review shows the daily quiz and mistakes')
        await pg.goto(base + '#/progress'); await pg.wait_for_timeout(800)
        check(await pg.locator('.xpline').count() == 1, 'You shows your level')
        await pg.goto(base + '#/quick'); await pg.wait_for_timeout(600)
        for _ in range(5):
            if await pg.locator('#rv .pass').count(): break
            await pg.click("#rv >> text=I don't know"); await pg.wait_for_timeout(150); await pg.click('#rv .fb >> text=Next'); await pg.wait_for_timeout(200)
        st = await pg.evaluate("JSON.parse(localStorage.getItem('supernova-v2'))")
        check(await pg.locator('#rv .pass').count() == 1 and st['xp']['total'] >= 20 and st['ach'].get('first'), 'daily quiz finishes, gives XP and unlocks achievements')
        await pg.goto(base + '#/progress'); await pg.wait_for_timeout(600)
        check(await pg.locator('.ach.got').count() >= 1, 'progress page lists achievements')

        # 6e. sync across devices, against a stand-in Supabase server
        sent = {}
        remote = {'v': 2, 'mod': 1, 'enrolled': ['history'], 'lessons': {'history/agri': {'passed': 1000}}, 'q': {'history/agri/0': {'s': 5, 'd': 5, 'last': 2000, 'due': 9e12, 'reps': 3}}, 'time': {'2026-01-01': 600}, 'settings': {'theme': 'auto'}}
        async def fake(route):
            u, m = route.request.url, route.request.method
            if '/auth/v1/otp' in u: return await route.fulfill(json={})
            if '/auth/v1/verify' in u: return await route.fulfill(json={'access_token': 'A', 'refresh_token': 'R', 'expires_in': 3600, 'user': {'id': 'u1', 'email': 'n@example.com'}})
            if '/rest/v1/progress' in u and m == 'GET': return await route.fulfill(json=[{'state': remote}])
            if '/rest/v1/progress' in u and m == 'POST': sent['body'] = json.loads(route.request.post_data); return await route.fulfill(status=201, body='')
            await route.fulfill(status=404, body='')
        await pg.route('https://demo.supabase.co/**', fake)
        await pg.evaluate("const s=JSON.parse(localStorage.getItem('supernova-v2'));s.settings.tutorKey='sk-secret';s.lessons['history/writing']={passed:5};localStorage.setItem('supernova-v2',JSON.stringify(s));localStorage.removeItem('supernova-sync')")
        await pg.goto(base + '#/settings'); await pg.reload(); await pg.wait_for_timeout(400)
        await pg.click('details.adv summary'); await pg.fill('#su', 'https://demo.supabase.co'); await pg.fill('#sk', 'anon'); await pg.click('#sync >> text=Save')
        await pg.fill('#se', 'n@example.com'); await pg.click('text=Email me a code'); await pg.wait_for_timeout(300)
        await pg.fill('#sc', '123456'); await pg.click('#sync >> text=Sign in'); await pg.wait_for_timeout(800)
        st = await pg.evaluate("JSON.parse(localStorage.getItem('supernova-v2'))")
        body = sent.get('body', {}).get('state', {})
        check('history/agri' in st['lessons'] and 'history/writing' in st['lessons'] and st['q'].get('history/agri/0'), 'sync: signing in merges this device with the saved progress')
        check('history/writing' in body.get('lessons', {}) and 'tutorKey' not in json.dumps(body) and await pg.locator('#sync >> text=Signed in as').count() == 1, 'sync: merged progress is uploaded, without the tutor key')
        await pg.evaluate("localStorage.removeItem('supernova-sync')")

        # 6b. guest or admin: the sign-in screen, a wrong passcode, admin unlocks, the new-visitor preview
        await pg.evaluate("localStorage.removeItem('supernova-mode')"); await pg.goto(base + '#/c/history/agri'); await pg.reload(); await pg.wait_for_timeout(900)
        check(await pg.locator('.lesson h1').count() == 1, 'a lesson link opens the lesson, for someone who has never visited')
        await pg.evaluate("localStorage.removeItem('supernova-mode')"); await pg.goto(base + '#/'); await pg.reload(); await pg.wait_for_timeout(600)
        check(await pg.locator('.stcard').count() >= 8 and await pg.locator('text=What do you want to learn?').count() == 1, 'sign-in: a first visit asks what you want to learn')
        check(not await pg.locator('#aem').is_visible(), 'sign-in: the admin form stays folded away')
        await pg.click('.adminx summary'); await pg.wait_for_timeout(200)
        await pg.fill('#aem', 'someone@example.com'); await pg.fill('#apc', 'not-the-passcode'); await pg.click('text=Sign in as admin'); await pg.wait_for_timeout(300)
        check('not the registered admin' in await pg.inner_text('#aerr'), 'sign-in: only the registered admin email is accepted')
        check(await pg.evaluate("localStorage.getItem('supernova-mode')") is None, 'sign-in: a refused admin sign-in leaves you signed out')
        await pg.click('.stall button'); await pg.wait_for_timeout(900)
        check(await pg.evaluate("JSON.parse(localStorage.getItem('supernova-mode')).who") == 'guest' and await pg.locator('.modebar').count() == 0, 'sign-in: guests get the normal site, with no admin bar')
        last = index[[c['id'] for c in index].index('history')]['lessons'][-1]['id']
        await pg.goto(base + f'#/c/history/{last}'); await pg.wait_for_timeout(400)
        check(await pg.locator('text=opens after you pass').count() == 1, 'guests see locked lessons')
        await pg.evaluate("localStorage.setItem('supernova-mode', JSON.stringify({who:'admin'}))"); await pg.goto(base + f'#/c/history/{last}'); await pg.reload(); await pg.wait_for_timeout(500)
        check(await pg.locator('text=opens after you pass').count() == 0 and await pg.locator('.modebar >> text=Dashboard').count() == 1, 'admin: every lesson opens, with the admin bar')
        await pg.goto(base + '#/admin'); await pg.wait_for_timeout(400)
        check(await pg.locator('#adt tbody tr').count() > 50, 'admin: the dashboard lists every course')
        before = await pg.evaluate("localStorage.getItem('supernova-v2')")
        await pg.click('text=Preview as a new visitor'); await pg.wait_for_timeout(900)
        check(await pg.locator('.modebar.preview').count() == 1 and 'welcome' in pg.url, 'admin: preview starts a fresh new-visitor profile')
        await pg.click('text=Back to admin'); await pg.wait_for_timeout(900)
        check(await pg.evaluate("localStorage.getItem('supernova-v2')") == before and 'admin' in pg.url, 'admin: leaving the preview keeps real progress untouched')
        await pg.evaluate("localStorage.setItem('supernova-mode', JSON.stringify({who:'guest'}))")

        # 7. phone width: no sideways scrolling on the main screens
        await pg.set_viewport_size({'width': 390, 'height': 844}); over = []
        for h in ['#/', f'#/c/{cid}', f'#/c/{cid}/{lid}', '#/courses', '#/settings', '#/ref/religions/christianity', '#/path', '#/progress', '#/setup', '#/library', '#/c/maths-foundations/pythag', '#/credits', '#/c/history', '#/c/history/rwanda', '#/c/world-geography/north-america']:
            await pg.goto(base + h); await pg.wait_for_timeout(150)
            if await pg.evaluate('document.documentElement.scrollWidth > innerWidth + 1'): over.append(h)
        check(not over, 'no sideways scrolling on a phone' + (': ' + ', '.join(over) if over else ''))

        # 7b. a first visit on a phone: the start screen fits, every course card can really be tapped, and the quiz needs no typing
        dlg = []; pg.on('dialog', lambda d: (dlg.append(d.message), asyncio.ensure_future(d.dismiss())))
        await pg.evaluate("localStorage.clear()"); await pg.goto(base + '#/'); await pg.reload(); await pg.wait_for_timeout(600)
        def tappable(sel): return pg.evaluate("s => { const b = document.querySelector(s); if (!b) return 'missing'; b.scrollIntoView({block: 'center'}); const r = b.getBoundingClientRect(), e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return e && (e === b || b.contains(e)) ? 'ok' : 'covered by ' + (e ? (e.closest('[class]') || e).className : 'nothing'); }", sel)
        h = await pg.evaluate('document.body.scrollHeight')
        check(h < 844 * 2.2, f'phone: the start screen is about two screens tall ({h} px)')
        r1, r2 = await tappable('.stcard'), await tappable('.stall button')
        check(r1 == 'ok' and r2 == 'ok', f'phone: course cards and "Browse all" can be tapped ({r1}, {r2})')
        await pg.click('.stcard:has-text("Hockey")'); await pg.wait_for_timeout(1500)
        check('#/c/hockey/' in pg.url, 'phone: tapping a course starts its first lesson')
        await through_cards()
        check(await pg.locator('.cardbar').count() == 0, 'phone: the last card leads to the quiz')
        await through_cards(); await pg.click('text=Start the quiz'); await pg.wait_for_timeout(200)
        r3 = await tappable('.qbox .opts .opt')
        check(r3 == 'ok' and await pg.locator('.qbox input, .qbox textarea').count() == 0, f'phone: Basic quiz answers are big buttons, no typing ({r3})')
        # 7c. two failed tries: the learner may move on, and the misses come back in reviews
        async def fail_all():
            for _ in range(12):
                if not await pg.locator('#check .qbox').count(): break
                if await pg.locator("#check >> text=I don't know").count(): await pg.click("#check >> text=I don't know")
                else: await pg.fill('.qbox textarea', 'no idea ' * 12); await pg.click('.qbox >> text=Check'); await pg.wait_for_timeout(80)
                if await pg.locator('.rubric').count(): await pg.click('text=Done marking')
                if await pg.locator('.fb >> text=Did your answer').count(): await pg.click('.fb >> text=No')
                await pg.click('.fb >> text=Next'); await pg.wait_for_timeout(60)
        await pg.click('text=Start over') if await pg.locator('text=Start over').count() else None
        await pg.goto(pg.url); await pg.reload(); await pg.wait_for_timeout(800); await through_cards(); await pg.click('text=Start the quiz'); await pg.wait_for_timeout(150)
        await fail_all(); first_try = await pg.locator('text=Move on to the next lesson').count()
        await pg.click('text=Start over'); await pg.wait_for_timeout(150); await fail_all()
        check(first_try == 0 and await pg.locator('text=Move on to the next lesson').count() == 1, 'after two failed tries the learner can move on (not after one)')
        here = pg.url; await pg.click('text=Move on to the next lesson'); await pg.wait_for_timeout(700)
        stm = json.loads(await pg.evaluate("localStorage.getItem('supernova-v2')"))
        check(pg.url != here and any(v.get('movedOn') for v in stm['lessons'].values()), 'moving on opens the next lesson and marks the last one for review')
        # 7d. four sections, Courses tabs, sources on rewritten lessons, the tester link
        tabs = await pg.locator('.tabbar a span').all_inner_texts()
        check(tabs == ['Today', 'Learn', 'Play', 'Review', 'Explore', 'You'], f'phone: six places in the tab bar ({tabs})')
        await pg.goto(base + '#/path'); await pg.wait_for_timeout(600)
        sub = await pg.locator('.subtabs a').all_inner_texts()
        check(sub == ['My courses', 'Path', 'Careers'] and await pg.locator('.subtabs a.on').inner_text() == 'Path', f'Learn holds My courses, Path and Careers as tabs ({sub})')
        await pg.goto(base + '#/reviews'); await pg.wait_for_timeout(700)
        check(await pg.locator('.nightcard h1').count() == 1 and await pg.locator('.tabbar a.on span').inner_text() == 'Review', 'the Review tab gathers reviews, the daily quiz, mistakes and flashcards')
        foot = await pg.locator('footer.foot').inner_text()
        check('Premium' not in foot and 'Old version' not in foot, 'footer keeps only credits and source')
        await pg.goto(base + '#/c/hockey/rules-1'); await pg.wait_for_timeout(900)
        top = await pg.evaluate("Math.round(document.querySelector('.lsec p').getBoundingClientRect().top)")
        check(top < 700, f'phone: the lesson starts above the fold ({top}px)')
        check(await pg.locator('.srcs a').count() >= 2, 'rewritten lessons list the sources they were checked against')
        # Hockey is the card trial: one card at a time, a question between cards; "Read as one page" switches back
        cards = {k: await pg.locator(k).count() for k in ('.cardbar', '.lcq', '.lsec.cur')}
        check(cards['.cardbar'] == 1 and cards['.lcq'] >= 1 and cards['.lsec.cur'] == 1, f'Hockey lessons show as cards with questions between them ({cards})')
        await pg.click('text=Read as one page'); await pg.wait_for_timeout(900)
        check(await pg.locator('.cardbar').count() == 0 and await pg.locator('.cardmode').count() == 0, 'Read as one page shows the whole lesson')
        parts = {k: await pg.locator(k).count() for k in ('.lesson h1', '.exbox', '.recap li', 'b.kt', '.midq')}
        check(parts['.lesson h1'] == 1 and await pg.locator('.lsum').count() == 0 and parts['.exbox'] >= 1 and parts['.recap li'] >= 3 and parts['b.kt'] >= 2 and parts['.midq'] == 1, f'a rewritten lesson has its summary, example box, key terms, quick check and recap ({parts})')
        await pg.locator('.midq .opt[data-ok="1"]').click(); await pg.wait_for_timeout(100)
        check(await pg.locator('.midq .opt.right').count() == 1 and await pg.locator('.midq .midwhy').is_visible(), 'the quick check marks the answer and explains it, without a score')
        check(not await pg.evaluate("fetch('js/audio.js').then(r => r.text()).then(t => /handing|bridge/.test(t))"), 'a lesson is read in one voice from start to finish')
        # recorded narration: a recorded lesson plays at once, with no voice download, and the highlight follows it
        rec = json.loads(await pg.evaluate("fetch('data/audio.json').then(r=>r.ok?r.text():'{}')"))
        if 'hockey/rules-1' in rec:
            await pg.click('#au-play'); await pg.wait_for_timeout(2500)
            st = await pg.evaluate("[document.querySelector('#au-play b').textContent, !!document.querySelector('.speaking'), document.querySelector('#au-note').textContent]")
            check(st[0] == 'Pause' and st[1] and 'Loading' not in st[2], f'a recorded lesson starts reading at once, with the highlight on ({st})')
            await pg.click('#au-stop'); await pg.wait_for_timeout(300)
        await pg.goto(base + '#/join/sn-07'); await pg.wait_for_timeout(900)
        stj = json.loads(await pg.evaluate("localStorage.getItem('supernova-v2')"))
        check((stj.get('pilot') or {}).get('code') == 'SN-07', 'a tester link (#/join/CODE) joins the pilot study')
        check(not dlg, 'no browser pop-ups anywhere (Claude blocks them)' + (': ' + dlg[0] if dlg else ''))
        # every drawn diagram, wide and narrow: no label cut short, off the edge, or too small to read on a phone
        vs = [(f"{c['id']}/{l['id']}", v) for c in index for l in json.load(open(os.path.join(ROOT, 'data', c['id'] + '.json')))['lessons'] for v in l['visuals'] if isinstance(v.get('arg'), str)]
        faults = await pg.evaluate("""async vs => { const { diagram, KINDS } = await import('./js/diagrams.js'), out = []; const h = document.createElement('div'); h.className = 'lesson'; h.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden'; document.body.append(h); await document.fonts.ready; const fs = document.createElement('style'); fs.textContent = '.lesson svg text{font-family:"DejaVu Sans",Verdana!important}'; document.head.append(fs);
          for (const narrow of [false, true]) { h.style.width = narrow ? '350px' : '620px';
            for (const [id, v] of vs) { if (!KINDS.includes(v.kind) || v.kind === 'chess') continue; h.innerHTML = diagram(v, narrow); const s = h.querySelector('svg'); if (!s) continue; const R = s.getBoundingClientRect(), k = s.getScreenCTM().a;
              for (const t of s.querySelectorAll('text')) { const r = t.getBoundingClientRect(), x = t.textContent; if (!x.trim()) continue;
                const why = r.left < R.left - 3 || r.right > R.right + 3 || r.bottom > R.bottom + 3 ? 'off the edge' : x.includes('…') && !v.arg.includes('…') ? 'cut short' : parseFloat(getComputedStyle(t).fontSize) * k < 8.5 ? 'too small' : '';
                if (why) out.push(`${id} ${narrow ? 'phone' : 'wide'} ${why}: ${x}`); } } }
          h.remove(); fs.remove(); return out; }""", vs)
        check(not faults, f'every diagram label fits and can be read, on computers and phones ({len(vs)} pictures)' + (f': {len(faults)} faults, ' + '; '.join(faults[:12]) if faults else ''))
        check(not errs, 'no errors in the browser console' + (': ' + '; '.join(errs[:3]) if errs else ''))
        await b.close()

asyncio.run(main())
print('\nAll checks passed.' if not fails else f'\n{len(fails)} check(s) failed.')
sys.exit(1 if fails else 0)
