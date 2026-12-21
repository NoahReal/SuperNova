"""End-to-end checks for Supernova. Run from the repository root:  python3 tests/run_tests.py
Needs: pip install playwright && playwright install chromium"""
import asyncio, json, os, subprocess, sys, threading, http.server, socketserver, functools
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
                    await pg.wait_for_selector('.lesson figure', timeout=4000); ok = True
                except Exception: ok = False
                if not ok or len(errs) > n0: bad.append(f"{c['id']}/{l['id']}")
        check(not missing, f'every lesson has a visual ({sum(len(c["lessons"]) for c in index)} lessons)' + (': missing ' + ', '.join(missing[:5]) if missing else ''))
        check(not bad, f'lesson pages render with their visuals and no errors ({len(index)} courses)' + (': ' + ', '.join(bad[:5]) if bad else ''))
        photos = json.load(open(os.path.join(ROOT, 'img', 'photos.json'))) if os.path.exists(os.path.join(ROOT, 'img', 'photos.json')) else {}
        check(all(os.path.exists(os.path.join(ROOT, v['src'])) for v in photos.values()), f'{len(photos)} lesson photos exist on disk')

        # 3. a fresh learner: pick a course, take the first lesson, miss one question, retry, pass
        await pg.evaluate(CLR); await pg.goto(base); await pg.wait_for_timeout(400)
        check(await pg.evaluate("location.hash") == '#/welcome', 'a new visitor lands on the course picker')
        await pg.click('.lcard >> nth=0'); await pg.click('#pickgo'); await pg.wait_for_timeout(300)
        check(await pg.evaluate("location.hash") == '#/setup', 'after picking courses, a new learner sets a daily goal')
        await pg.click('.choice >> nth=0'); await pg.click('text=Start my first session'); await pg.wait_for_timeout(600)
        st0 = json.loads(await pg.evaluate("localStorage.getItem('supernova-v2')"))
        check(st0['goal']['min'] == 15 and st0['setup'], 'the chosen goal is saved')
        cid, lid = (await pg.evaluate("location.hash")).split('/')[2:4]
        course = json.loads(await pg.evaluate(f"fetch('data/{cid}.json').then(r=>r.text())"))
        L = next(l for l in course['lessons'] if l['id'] == lid)
        check(await pg.locator('.qfacts').count() == 1, 'the lesson quiz explains what it covers before you start')
        await pg.click('text=Start the quiz'); await pg.wait_for_timeout(100)
        byq = {q['q']: q for q in L['questions']}
        async def answer(q, right=True):
            if q['type'] == 'order':
                for it in q['items']: await pg.click(f".order button:has-text({json.dumps(it)})")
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
                    await pg.click("#check >> text=I don't know"); await pg.click('.fb >> text=Next'); await pg.wait_for_timeout(80); continue
                await answer(q, right=not (q['type'] not in ('explain', 'order') and n < wrong)); n += q['type'] not in ('explain', 'order')
        await run_quiz(wrong=2)
        check(await pg.locator('.result.bad').count() == 1 and await pg.locator('ol.missed li').count() >= 2, 'a failed quiz shows a score, results by section and what to fix')
        await pg.click('text=Retake the'); await pg.wait_for_timeout(80)
        await run_quiz(wrong=0)
        check(await pg.locator('.result.ok').count() == 1 and await pg.locator('.ring').count() == 1, 'retaking only the missed questions can pass the lesson')
        st = json.loads(await pg.evaluate("localStorage.getItem('supernova-v2')"))
        check(f'{cid}/{lid}' in st['lessons'] and len([k for k in st['q'] if k.startswith(f'{cid}/{lid}/')]) == len(L['questions']), 'passing a lesson schedules all its questions for review')

        # 4. reviews come only from the course you are in
        await pg.evaluate("const s=JSON.parse(localStorage.getItem('supernova-v2'));for(const k in s.q)s.q[k].due=Date.now()-1000;s.sess=null;s.day=null;localStorage.setItem('supernova-v2',JSON.stringify(s))")
        await pg.goto(base + '#/'); await pg.reload(); await pg.wait_for_timeout(400)
        await pg.click('.session .btn'); await pg.wait_for_timeout(500)
        check((await pg.evaluate("location.hash")) == '#/day' and 'warm-up' in (await pg.inner_text('#rv .eyebrow')).lower(), "today's session starts with a warm-up review")
        froms = set()
        for _ in range(10):
            if not await pg.locator('.qbox').count(): break
            froms.add(await pg.inner_text('#rv p.muted a'))
            if await pg.locator('.order').count():
                while await pg.locator('.order button:not([disabled])').count(): await pg.click('.order button:not([disabled]) >> nth=0')
            else: await pg.click("text=I don't know")
            await pg.wait_for_timeout(60); await pg.click('.fb >> text=Next'); await pg.wait_for_timeout(60)
        check(froms == {L['title']}, f'reviews only come from lessons you passed in this course ({len(froms)} source)')
        await pg.wait_for_timeout(400)
        check((await pg.evaluate("location.hash")).startswith(f'#/c/{cid}/'), 'after the warm-up, the session moves on to the next lesson')

        # 5. typed answers: right, wrong and unsure are told apart
        m = await pg.evaluate("import('./js/core.js').then(c=>[c.match('Edict of milan',['Edict of Milan']),c.match('x',['Hajj']),c.match('nicaea',['Council of Nicaea'])].join(','))")
        check(m == '1,0,-1', f'answer matching ({m})')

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
        await pg.click('.fbk button >> nth=0'); await pg.wait_for_timeout(80)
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
        await pg.click('text=Start the quiz'); await pg.wait_for_timeout(400); seen = 0
        for _ in range(6):
            seen += await pg.locator('.qflag, .wmap.quiz').count()
            if seen: break
            await pg.click("text=I don't know"); await pg.wait_for_timeout(150); await pg.click('.fb >> text=Next'); await pg.wait_for_timeout(250)
        check(seen > 0, 'flag and map questions show the flag or the highlighted map')

        # 6g. game layer: XP, quick wins, daily quiz, mistakes, achievements
        await pg.evaluate("const s=JSON.parse(localStorage.getItem('supernova-v2'));s.enrolled=['history'];s.setup=true;s.lessons['history/agri']={passed:Date.now()-864e5};s.q['history/agri/0']={s:1,d:5,last:Date.now()-864e5,due:Date.now()+9e9,reps:1,lapses:1,failedLast:true};s.xp=null;s.ach={};s.quick={};localStorage.setItem('supernova-v2',JSON.stringify(s))")
        await pg.goto(base + '#/'); await pg.reload(); await pg.wait_for_timeout(800)
        check(await pg.locator('.extras >> text=Daily quiz').count() == 1 and await pg.locator('.extras >> text=Fix your mistakes').count() == 1 and await pg.locator('.xpline').count() == 1, 'home shows level, daily quiz and mistakes')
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
        await pg.evaluate("localStorage.removeItem('supernova-mode')"); await pg.goto(base + '#/c/history'); await pg.reload(); await pg.wait_for_timeout(400)
        check(await pg.locator('.whocard button:has-text("Start learning")').count() == 1, 'sign-in: a first visit has one clear way in')
        check(not await pg.locator('#aem').is_visible(), 'sign-in: the admin form stays folded away')
        await pg.click('.adminx summary'); await pg.wait_for_timeout(200)
        await pg.fill('#aem', 'someone@example.com'); await pg.fill('#apc', 'not-the-passcode'); await pg.click('text=Sign in as admin'); await pg.wait_for_timeout(300)
        check('not the registered admin' in await pg.inner_text('#aerr'), 'sign-in: only the registered admin email is accepted')
        check(await pg.evaluate("localStorage.getItem('supernova-mode')") is None, 'sign-in: a refused admin sign-in leaves you signed out')
        await pg.click('.whocard button:has-text("Start learning")'); await pg.wait_for_timeout(600)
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

        # 7b. a first visit on a phone: sign in, pick a course, and the start button can really be tapped (nothing sits on top of it)
        dlg = []; pg.on('dialog', lambda d: (dlg.append(d.message), asyncio.ensure_future(d.dismiss())))
        await pg.evaluate("localStorage.clear()"); await pg.goto(base + '#/'); await pg.reload(); await pg.wait_for_timeout(500)
        await pg.click('.whocard button:has-text("Start learning")'); await pg.wait_for_timeout(700)
        def tappable(sel): return pg.evaluate("s => { const b = document.querySelector(s); if (!b) return 'missing'; b.scrollIntoView({block: 'center'}); const r = b.getBoundingClientRect(), e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return e && (e === b || b.contains(e)) ? 'ok' : 'covered by ' + (e ? (e.closest('[class]') || e).className : 'nothing'); }", sel)
        await pg.click('#pickgo', force=True); await pg.wait_for_timeout(300)
        check(await pg.locator('.toast.note').count() >= 1 and not dlg, 'phone: starting with nothing picked explains itself in the page, with no browser pop-up')
        await pg.locator('.lcard[aria-pressed]').first.click(); await pg.wait_for_timeout(200)
        check(await pg.locator('.lcard.sel .pickd').count() >= 1 and 'Start with 1 course' in await pg.inner_text('#pickgo'), 'phone: a picked course is marked and the button says what it will do')
        r = await tappable('#pickgo')
        check(r == 'ok', 'phone: the start button is not covered by the tab bar (' + r + ')')
        await pg.click('#pickgo'); await pg.wait_for_timeout(600)
        check('#/setup' in pg.url or pg.url.endswith('#/'), 'phone: tapping start begins the course')
        check(not dlg, 'no browser pop-ups anywhere (Claude blocks them)' + (': ' + dlg[0] if dlg else ''))
        check(not errs, 'no errors in the browser console' + (': ' + '; '.join(errs[:3]) if errs else ''))
        await b.close()

asyncio.run(main())
print('\nAll checks passed.' if not fails else f'\n{len(fails)} check(s) failed.')
sys.exit(1 if fails else 0)
