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
        ANS = """(()=>{const N=__mmQ();N.qs.forEach((q,i)=>{if(q.kind==='num')document.getElementById('mmq'+i).value=q.a;else if(q.kind==='explain')document.getElementById('mmq'+i).value='each position is worth ten times the one to its right';else if(q.kind==='ord')N.ans[i]=q.items.map((_,k)=>k);else document.getElementById('mmq'+i).value=q.opts.find(o=>o[1])[0]})})()"""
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

        # 6. advanced features: FSRS, apply briefs, placement, course plan, your own maps, panels
        before = len(errs)
        await pg.evaluate("P.mm.math={};save();go('mmnode',{m:'math',n:'count'})"); await pg.wait_for_timeout(200)
        await pg.evaluate('mmStart()'); await pg.evaluate(ANS); await pg.evaluate('mmSubmit()'); await pg.evaluate("document.querySelector('.mmself .btn').click()")
        fs = await pg.evaluate("!!(P.mm.math.count.fs&&P.mm.math.count.fs.s>0&&P.mm.math.count.fs.due>Date.now())")
        check(fs, 'FSRS schedules an idea after a pass')
        badapp = await pg.evaluate("Object.keys(APPLY).filter(k=>{const [m,i]=k.split('.');return !(MMDATA[m]&&MMDATA[m].nodes.some(n=>n.id===i))})")
        check(not badapp, f"{await pg.evaluate('Object.keys(APPLY).length')} apply-it briefs point at real ideas" + ('' if not badapp else ': ' + ', '.join(badapp[:5])))
        await pg.evaluate("P.mm.math={};delete (P.place||{}).math;save();placeStart('math')"); await pg.wait_for_timeout(150)
        for _ in range(30):
            if await pg.evaluate("!!(P.place&&P.place.math)"): break
            await pg.evaluate("(()=>{const b=[...document.querySelectorAll('#app .btn')].find(x=>/I do not know|Next question/.test(x.textContent));if(b)b.click()})()"); await pg.wait_for_timeout(30)
        placed = await pg.evaluate("P.place&&P.place.math&&P.place.math.asked")
        check(bool(placed), f'placement test completes ({placed} questions)')
        await pg.evaluate("P.plan={kind:'map',id:'math',date:new Date(Date.now()+14*864e5).toISOString().slice(0,10),name:'Math',at:Date.now()};save()")
        ps = await pg.evaluate("(()=>{const s=planStatus();return s&&s.items.length&&s.per>0&&s.next?s.items.length:0})()")
        check(ps > 0, f'course plan computes ({ps} ideas, daily pace set)')
        await pg.evaluate("delete P.plan;P.mm.math={};delete P.place.math;save()")
        await pg.evaluate("""localStorage.setItem('sn-custom-maps',JSON.stringify([{id:'t1',name:'Test map',ideas:[{id:'a',t:'First',why:'w',basic:'b',work:'',deep:'',pre:[],qs:[{kind:'mc',p:'Pick A',opts:['A','B'],right:0,why:''}]},{id:'b',t:'Second',why:'w',basic:'b',work:'',deep:'',pre:['a'],qs:[{kind:'num',p:'2+2',a:'4',tol:'0',why:''}]}]}]));authorInstall()""")
        cm = await pg.evaluate("(()=>{const D=MMDATA.my_t1;return D&&D.nodes.length===2&&D.nodes[1].pre[0]==='a'&&D.nodes[0].checks[0]().kind==='mc'&&D.nodes[1].checks[0]().a===4})()")
        await pg.evaluate("go('mindmap',{m:'my_t1'})"); await pg.wait_for_timeout(200); await pg.evaluate("go('mmnode',{m:'my_t1',n:'b'})"); await pg.wait_for_timeout(200)
        await pg.evaluate("localStorage.removeItem('sn-custom-maps');authorInstall()")
        check(cm, 'your own maps load as real maps with checks')
        for r in ["go('author')", "go('plan')", "go('profile')", "go('mmnode',{m:'math',n:'count'})", "go('home')"]:
            await pg.evaluate(r); await pg.wait_for_timeout(250)
        await pg.evaluate("go('profile')"); await pg.wait_for_timeout(900)
        panels = await pg.evaluate("['.tutset','.pilset','.pwaset'].filter(s=>!document.querySelector(s)).join(' ')+(document.body.innerText.includes('Sync with GitHub')?'':' github')")
        check(not panels.strip(), 'Profile shows tutor, GitHub sync, pilot and install panels' + (': missing ' + panels if panels.strip() else ''))
        tut = await pg.evaluate("typeof tutorReady==='function'")
        check(tut and len(errs) == before, 'new pages render without errors' + ('' if len(errs) == before else ': ' + '; '.join(errs[before:before + 3])))

        # 7. religious studies hub, scripture drill to completion, library, focused home
        before = len(errs)
        for t in ['religions','scripture','branches','timeline','figures','texts']:
            await pg.evaluate(f"go('relhub',{{tab:'{t}'}})"); await pg.wait_for_timeout(150)
        for r in await pg.evaluate("RELDATA.religions.map(r=>r.id)"):
            await pg.evaluate(f"go('relr',{{r:'{r}'}})"); await pg.wait_for_timeout(80)
        await pg.evaluate("P.canon={};save();go('canon',{c:'pillars',mode:'drill'})"); await pg.wait_for_timeout(100)
        for _ in range(80):
            if await pg.evaluate("relCanonProg('pillars').complete"): break
            await pg.evaluate("""(()=>{const nx=[...document.querySelectorAll('#app .btn')].find(b=>b.textContent==='Next');if(nx){nx.click();return}
              const c=RELDATA.canons.find(x=>x.id==='pillars');const t=document.querySelector('.mmqp');if(!t)return;const q=t.textContent;
              const ord=document.querySelector('.mmord');if(ord){const btns=[...ord.querySelectorAll('button')];const names=c.items.map(x=>x[0]);btns.sort((a,b)=>names.indexOf(a.textContent.replace(/^\\d/,''))-names.indexOf(b.textContent.replace(/^\\d/,'')));
                for(const nm of names){const b=[...document.querySelectorAll('.mmord button')].find(x=>!x.disabled&&x.textContent===nm);if(b)b.click()}return}
              const opts=[...document.querySelectorAll('.mmopts button')];let ans;const nm=c.items.map(x=>x[0]);
              let m;if(/comes first/.test(q))ans=nm[0];else if(m=q.match(/right after (.*)\\?$/))ans=nm[nm.indexOf(m[1])+1];else if(m=q.match(/right before (.*)\\?$/))ans=nm[nm.indexOf(m[1])-1];else if(m=q.match(/What number is (.*) in/))ans='Number '+(nm.indexOf(m[1])+1);
              const b=opts.find(o=>o.textContent===ans);if(b)b.click()})()"""); await pg.wait_for_timeout(20)
        done = await pg.evaluate("relCanonProg('pillars').complete")
        check(done, 'a scripture list can be drilled to completion (Five Pillars)')
        await pg.evaluate("relRecite('pillars')"); await pg.wait_for_timeout(80)
        for i in range(5):
            await pg.evaluate(f"relRecTap({i})"); await pg.wait_for_timeout(20)
        rec = await pg.evaluate("!!P.canon.pillars.rec&&P.canon.pillars.recErr===0")
        check(rec, 'reciting the whole list in order works')
        await pg.evaluate("P.canon={};save()")
        await pg.evaluate("go('library')"); await pg.wait_for_timeout(200)
        lib = await pg.evaluate("document.querySelectorAll('.libg').length")
        await pg.evaluate("go('home')"); await pg.wait_for_timeout(700)
        foc = await pg.evaluate("document.querySelector('.sscard')?document.querySelectorAll('.sfrow').length-(document.body.innerText.includes('Religious Studies hub')?1:0):0")
        check(lib >= 10 and 1 <= foc <= 3, f'Library lists every group ({lib}); home shows {foc} focus areas')
        nrel = await pg.evaluate("KB.find(s=>s.name==='Religious Studies').decks.reduce((a,d)=>a+d.cards.length,0)")
        check(len(errs) == before and nrel > 900, f'Religious Studies hub, {nrel} cards, pages render without errors' + ('' if len(errs) == before else ': ' + '; '.join(errs[before:before + 3])))

        # 8. recall-first checks and today's session
        before = len(errs)
        rm = await pg.evaluate("[snRecallMatch('Edict of milan','Edict of Milan'),snRecallMatch('x','Hajj'),snRecallMatch('nicaea','Council of Nicaea')].join(',')")
        check(rm == '1,0,-1', f'typed answers: right, wrong and unsure are told apart ({rm})')
        await pg.evaluate("P.mm.math={};save();go('mmnode',{m:'math',n:'count'})"); await pg.wait_for_timeout(200)
        await pg.evaluate('mmStart()'); await pg.wait_for_timeout(100)
        typed = await pg.evaluate("document.querySelectorAll('.mmcheck input.mmrec').length>0&&!document.querySelector('.mmcheck .mmopts')")
        await pg.evaluate("document.querySelector('.mmhint')&&document.querySelector('.mmhint').click()"); await pg.wait_for_timeout(80)
        choices = await pg.evaluate("!!document.querySelector('.mmcheck .mmopts')")
        check(typed and choices, 'checks ask for typed answers first, with choices only on request')
        await pg.evaluate("P.mm.math={};P.sess={};const c=ALL.find(x=>spClue(x));P.due[c.id]=Date.now()-1000;P.lv[c.id]=1;save();window.__c=c;snStart()"); await pg.wait_for_timeout(200)
        st = await pg.evaluate("!!document.getElementById('ssin')")
        await pg.evaluate("document.getElementById('ssin').value=cleanT(__c.t);snReveal()"); await pg.wait_for_timeout(60)
        await pg.evaluate("snGrade(1)"); await pg.wait_for_timeout(60)
        for _ in range(20):
            if not await pg.evaluate("!!document.getElementById('ssin')"): break
            await pg.evaluate("snReveal(1)"); await pg.evaluate("snGrade(0)"); await pg.wait_for_timeout(20)
        await pg.evaluate("snSkipIdeas&&document.querySelector('.ssideas')&&snSkipIdeas()"); await pg.wait_for_timeout(60)
        newstep = await pg.evaluate("document.body.textContent.includes('One new idea')||document.body.textContent.includes('Done for today')")
        check(st and newstep and len(errs) == before, "today's session: reviews from memory, then one new idea" + ('' if len(errs) == before else ': ' + '; '.join(errs[before:before+3])))
        await pg.evaluate("P.sess={};P.mm.math={};save()")
        await b.close()

srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    time.sleep(1.0)
    asyncio.run(main())
finally:
    srv.terminate()
print('\n' + ('All checks passed.' if not FAIL else f'{len(FAIL)} check(s) failed.'))
sys.exit(1 if FAIL else 0)
