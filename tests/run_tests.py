"""Supernova end-to-end checks. Run from the repo root:

    pip install playwright && python3 -m playwright install chromium
    python3 tests/run_tests.py

Starts a local server, opens the app in headless Chromium and fails if any page
throws an error, any mind-map check is malformed, an explainer breaks, or
progress does not survive a reload.
"""
import asyncio, os, sys, subprocess, time, socket

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
def free_port():
    s = socket.socket(); s.bind(('127.0.0.1', 0)); p = s.getsockname()[1]; s.close(); return p

PORT = free_port()
URL = f'http://127.0.0.1:{PORT}/'
FAIL = []
def check(ok, msg):
    print(('PASS ' if ok else 'FAIL ') + msg, flush=True)
    if not ok: FAIL.append(msg)

KILL = "[...document.querySelectorAll('body *')].filter(e=>getComputedStyle(e).position==='fixed'&&e.innerText&&e.innerText.includes('Skip setup')).forEach(e=>e.remove())"

async def main():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 1280, 'height': 900})
        errs, reqs = [], []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('response', lambda r: reqs.append(r.url.rsplit('/', 1)[-1]))
        await pg.goto(URL)
        await pg.wait_for_function('KB.length>100', timeout=60000)
        await pg.wait_for_timeout(1500)
        check(await pg.evaluate('KB.length') >= 100, 'data loads (subjects: %d)' % await pg.evaluate('KB.length'))
        check('data.json.gz' in reqs or 'data.json' in reqs, 'data file requested (%s)' % ('compressed' if 'data.json.gz' in reqs else 'plain'))
        await pg.evaluate(KILL)

        # 1. every major page renders without errors
        routes = ["go('home')", "go('mindmaps')", "go('profile')"]
        maps = await pg.evaluate('Object.keys(MMDATA)')
        for m in maps:
            routes.append(f"go('mindmap',{{m:'{m}'}})")
            first = await pg.evaluate(f"MMDATA['{m}'].nodes[0].id")
            routes.append(f"go('mmnode',{{m:'{m}',n:'{first}'}})")
        n_sub = await pg.evaluate('KB.length')
        for si in range(0, n_sub, 7):
            routes += [f"go('subject',{{s:{si}}})", f"go('lesson',{{s:{si},d:0,p:0}})", f"go('flash',{{s:{si},d:0}})"]
        for name in ['History', 'Corporate Finance & Valuation', 'Computer Science Fundamentals']:
            si = await pg.evaluate(f"KB.findIndex(s=>s.name==={name!r})")
            if si >= 0:
                routes += [f"go('timeline',{{s:{si}}})", f"go('project',{{s:{si}}})", f"go('task',{{s:{si}}})", f"go('codelab',{{s:{si}}})", f"go('mtest',{{s:{si}}})"]
        before = len(errs)
        for r in routes:
            try:
                await pg.evaluate(r); await pg.wait_for_timeout(80)
            except Exception as e:
                errs.append(f'{r}: {e}')
        check(len(errs) == before, f'{len(routes)} pages render without errors' + ('' if len(errs) == before else ': ' + '; '.join(errs[before:before + 3])))

        # 2. mind map integrity
        bad = await pg.evaluate("""(()=>{const out=[];Object.keys(MMDATA).forEach(m=>{const ids=new Set(MMDATA[m].nodes.map(n=>n.id));
          MMDATA[m].nodes.forEach(n=>{n.pre.forEach(p=>{if(!ids.has(p))out.push(m+'.'+n.id+' missing prerequisite '+p)});
           (n.xl||[]).forEach(([m2,i2])=>{if(!MMDATA[m2]||!MMDATA[m2].nodes.find(x=>x.id===i2))out.push(m+'.'+n.id+' bad link '+m2+'.'+i2)});
           n.checks.forEach((f,i)=>{for(let k=0;k<15;k++){const q=f();if(q.kind==='num'&&!isFinite(q.a))out.push(m+'.'+n.id+' check '+i+' has no answer');
             if(q.kind==='mc'&&q.opts.filter(o=>o[1]).length!==1)out.push(m+'.'+n.id+' check '+i+' needs exactly one right option');
             if(q.kind==='ord'&&q.items.length<2)out.push(m+'.'+n.id+' order question too short')}})});
          const st={},ok=new Set();let grew=true;while(grew){grew=false;MMDATA[m].nodes.forEach(n=>{if(!ok.has(n.id)&&n.pre.every(p=>ok.has(p))){ok.add(n.id);grew=true}})}
          if(ok.size!==MMDATA[m].nodes.length)out.push(m+': '+(MMDATA[m].nodes.length-ok.size)+' ideas can never be unlocked')});return [...new Set(out)]})()""")
        total = await pg.evaluate('Object.values(MMDATA).reduce((a,d)=>a+d.nodes.length,0)')
        check(not bad, f'{len(maps)} mind maps, {total} ideas: prerequisites, links and checks valid' + ('' if not bad else ': ' + '; '.join(bad[:5])))

        # 3. every explainer opens and animates
        names = await pg.evaluate('Object.keys(VZ)')
        before = len(errs)
        for n in names:
            await pg.evaluate(f"vzOpen('{n}')")
            await pg.evaluate("(()=>{const b=document.querySelectorAll('#vzmodal .vzbtn button');if(b[2])b[2].click();const r=document.querySelector('#vzmodal input[type=range]');if(r){r.value=r.max;r.dispatchEvent(new Event('input'))}})()")
            await pg.evaluate('vzClose()')
        check(len(errs) == before, f'{len(names)} explainers open and step without errors')


        # 5. the learning loop: pass once -> learning, confirm a day later -> mastered, fail -> cooldown
        ANS = """(()=>{const N=__mmQ();N.qs.forEach((q,i)=>{if(q.kind==='num')document.getElementById('mmq'+i).value=q.a;else if(q.kind==='explain')document.getElementById('mmq'+i).value='each position is worth ten times the one to its right';else if(q.kind==='ord')N.ans[i]=q.items.map((_,k)=>k);else N.ans[i]=q.opts.findIndex(o=>o[1])})})()"""
        await pg.evaluate("P.mm.math={};save()")
        await pg.evaluate("go('mmnode',{m:'math',n:'count'})"); await pg.wait_for_timeout(200)
        await pg.evaluate('mmStart()'); await pg.evaluate(ANS); await pg.evaluate('mmSubmit()'); await pg.evaluate("document.querySelector('.mmself .btn').click()")
        s1 = await pg.evaluate("[__mmQ().outcome, mmState('math',MMDATA.math.nodes.find(n=>n.id==='count')), mmState('math',MMDATA.math.nodes.find(n=>n.id==='addsub'))].join(',')")
        await pg.evaluate("P.mm.math.count.p1=Date.now()-21*36e5;save()")
        await pg.evaluate('mmStart()'); await pg.evaluate(ANS); await pg.evaluate('mmSubmit()'); await pg.evaluate("document.querySelector('.mmself .btn').click()")
        s2 = await pg.evaluate("[__mmQ().outcome, mmState('math',MMDATA.math.nodes.find(n=>n.id==='count'))].join(',')")
        check(s1 == 'first,learning,open' and s2 == 'confirmed,done', f'learning loop: first pass {s1}; next day {s2}')
        await pg.evaluate("P.mm.math={};save()")
        await pg.evaluate("tabAct('learn')"); nav = await pg.evaluate('view.name')
        check(nav == 'mindmaps', 'Learn tab opens the maps')

        # 4. progress survives a reload
        await pg.evaluate("P.mm=P.mm||{};P.mm.math=P.mm.math||{};P.mm.math.count={ok:1,tries:1,lvl:0,next:0};P.pass=P.pass||{};P.pass.__t={ap:{ok:1}};P.xp=4321;save()")
        await pg.reload(); await pg.wait_for_function('KB.length>100'); await pg.wait_for_timeout(800)
        kept = await pg.evaluate("!!(P.mm&&P.mm.math&&P.mm.math.count&&P.mm.math.count.ok)&&!!(P.pass&&P.pass.__t)&&P.xp>=4321")
        check(kept, 'progress (ideas, passes, XP) survives a reload')
        await pg.evaluate("delete P.pass.__t;delete P.mm.math.count;save()")
        await b.close()

srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    time.sleep(1.0)
    asyncio.run(main())
finally:
    srv.terminate()
print('\n' + ('All checks passed.' if not FAIL else f'{len(FAIL)} check(s) failed.'))
sys.exit(1 if FAIL else 0)
