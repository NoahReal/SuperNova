(function(){
/* ===== Supernova pass system: 4 gates per subject + Code Lab ===== */
const DAY=864e5;
const pk=()=>{P.pass=P.pass||{};return P.pass};
const subjById=id=>KB.find(s=>s.id===id);
const meta=s=>PK_SUB[s.name]||['General Knowledge','Quiz Arena','Mixed timed quizzes'];
const cardsOf=s=>s.decks.flatMap(d=>d.cards).filter(c=>!/: (clue|what it is|country)$/.test(c.t));
const seenPct=s=>{const cs=cardsOf(s);if(!cs.length)return 0;return cs.filter(c=>P.seen&&P.seen[c.id]).length/cs.length};
window.pkState=s=>{const r=pk()[s.id]||{};const learn=seenPct(s);const now=Date.now();
 const mt=r.mt&&r.mt.pass;const ap=!!r.ap;
 const r7due=mt&&!r.r7&&now>=r.mt.at+7*DAY,r30due=mt&&r.r7&&r.r7.pass&&!r.r30&&now>=r.mt.at+30*DAY;
 const status=!learn&&!mt?'Not started':(mt&&ap&&r.r7&&r.r7.pass&&r.r30&&r.r30.pass)?'Passed':(r.lost?'Retest failed: in progress again':'In progress');
 return{r,learn,mt,ap,r7due,r30due,status}};
const fmtD=t=>new Date(t).toLocaleDateString(undefined,{month:'short',day:'numeric'});
const gateRow=(n,title,detail,state)=>`<div class="pkg ${state}"><span class="pkn">${n}</span><div><b>${title}</b><small>${detail}</small></div><span class="pks">${state==='done'?'Done':state==='due'?'Due now':state==='lock'?'Locked':'To do'}</span></div>`;
window.pkPanel=s=>{const m=meta(s),x=pkState(s),r=x.r;
 const bench=m[1],isCode=bench==='Code Lab'&&CL_TASKS[s.name];
 const g1=gateRow(1,'Learn every card',`${Math.round(x.learn*100)}% of cards seen with recall before reveal`,x.learn>=0.999?'done':'todo');
 const g2=gateRow(2,'Mastery test: 85%',r.mt?`Best ${Math.round(r.mt.best*100)}% on ${fmtD(r.mt.at)}`:'20 mixed, timed questions you have not just practised',x.mt?'done':'todo');
 const g3=gateRow(3,`Applied task (${esc(window.PJ&&PJ[s.name]?'Guided project':window.tkBench&&!isCode?tkBench(s):bench)})`,esc(window.PJ&&PJ[s.name]?PJ[s.name].title+': '+PJ[s.name].brief.split('. ')[0]+'.':m[2]),x.ap?'done':'todo');
 const r7=r.r7?(r.r7.pass?'done':'todo'):x.r7due?'due':'lock',r30=r.r30?(r.r30.pass?'done':'todo'):x.r30due?'due':'lock';
 const g4=gateRow(4,'Retention checks: 80% at 7 and 30 days',x.mt?`7-day: ${r.r7?Math.round(r.r7.score*100)+'%':fmtD(r.mt.at+7*DAY)} · 30-day: ${r.r30?Math.round(r.r30.score*100)+'%':fmtD(r.mt.at+30*DAY)}`:'Unlocks after the mastery test',r7==='done'&&r30==='done'?'done':(r7==='due'||r30==='due')?'due':x.mt?'todo':'lock');
 const retest=x.r7due||x.r30due;
 return `<section class="pkpanel"><div class="pkhd"><div><div class="pkfam">${esc(m[0])} family</div><h3>How this subject is passed</h3><p>${esc(PK_STD[m[0]]||'')}</p></div><span class="pkstat ${x.status==='Passed'?'ok':''}">${x.status}</span></div>
 <div class="pkgates">${g1}${g2}${g3}${g4}</div>
 <div class="pkbtns"><button class="btn" onclick="go('mtest',{s:${s.id},kind:'${retest?(x.r7due?'r7':'r30'):'mt'}'})">${retest?'Take retention check':'Take mastery test'}</button>
 ${isCode?`<button class="btn gold" onclick="go('codelab',{s:${s.id}})">Open Code Lab task</button>`:(window.PJ&&PJ[s.name]?`<button class="btn gold" onclick="go('project',{s:${s.id}})">Start guided project</button>`:`<button class="btn gold" onclick="go('task',{s:${s.id}})">Start applied task</button>`)}</div></section>`};
/* ---- subject page hook ---- */
const _sub=subject;subject=function(){const r=_sub.apply(this,arguments);try{const s=KB[view.s];if(s&&!document.querySelector('.pkpanel')){const a=document.querySelector('.mmap')||document.querySelector('.primer')||document.querySelector('.shead');const h=pkPanel(s);if(a)a.insertAdjacentHTML('afterend',h);else $('#app').insertAdjacentHTML('afterbegin',h)}}catch(e){console.warn('pk',e)}return r};
/* ---- mastery test ---- */
let MT=null;
function mtBuild(s){const pool=shuffle(cardsOf(s).slice());const qs=[];for(const c of pool){if(qs.length>=20)break;let q=null;try{q=forcedQ(c,'mc')}catch(e){}if(q&&q.opts&&q.opts.length>=3&&q.ans)qs.push(q)}return qs}
function mtPage(){const s=KB[view.s];if(!s)return go('home');
 if(!MT||MT.sid!==s.id||MT.kind!==view.kind){MT={sid:s.id,kind:view.kind||'mt',qs:mtBuild(s),i:0,ok:0,start:Date.now(),done:false,pick:null}}
 const T=MT.qs.length,lim=T*60e3,left=Math.max(0,lim-(Date.now()-MT.start));
 const label=MT.kind==='r7'?'7-day retention check':MT.kind==='r30'?'30-day retention check':'Mastery test';
 const need=MT.kind==='mt'?0.85:0.8;
 if(!T){$('#app').innerHTML=`<div class="crumb" onclick="go('subject',{s:${s.id}})">← ${esc(s.name)}</div><h1>${label}</h1><p>This subject does not have enough question cards for a test yet.</p>`;return}
 if(MT.done||MT.i>=T||left<=0){if(!MT.done){MT.done=true;const sc=MT.ok/T,R=pk()[s.id]=pk()[s.id]||{};const pass=sc>=need;
   if(MT.kind==='mt'){R.mt={pass:(R.mt&&R.mt.pass)||pass,best:Math.max(sc,(R.mt&&R.mt.best)||0),at:pass?Date.now():((R.mt&&R.mt.at)||Date.now())};if(pass){delete R.r7;delete R.r30;delete R.lost}}
   else{R[MT.kind]={score:sc,pass,at:Date.now()};if(!pass){R.lost=1;R.mt.pass=false}}
   save()}
  const sc=MT.ok/T,pass=sc>=need;
  $('#app').innerHTML=`<div class="crumb" onclick="go('subject',{s:${s.id}})">← ${esc(s.name)}</div><div class="pkres ${pass?'ok':''}"><div class="pkbig">${Math.round(sc*100)}%</div><h2>${label}: ${pass?'passed':'not passed yet'}</h2><p>${MT.ok} of ${T} correct. You needed ${Math.round(need*100)}%.${pass&&MT.kind==='mt'?' Your 7-day retention check unlocks on '+fmtD(Date.now()+7*DAY)+'.':''}${!pass&&MT.kind!=='mt'?' The subject is back to In progress: review the deck, then retake the mastery test.':''}</p><div class="pkbtns"><button class="btn" onclick="MTreset();go('subject',{s:${s.id}})">Back to subject</button>${pass?'':`<button class="btn alt" onclick="MTreset();go('mtest',{s:${s.id},kind:'${MT.kind}'})">Try again</button>`}</div></div>`;return}
 const q=MT.qs[MT.i],mm=Math.floor(left/6e4),ss=Math.floor(left%6e4/1e3);
 $('#app').innerHTML=`<div class="crumb" onclick="go('subject',{s:${s.id}})">← ${esc(s.name)}</div><div class="pktop"><b>${label}</b><span>Question ${MT.i+1} of ${T}</span><span class="pktime">${mm}:${String(ss).padStart(2,'0')}</span></div><div class="pkbar"><i style="width:${MT.i/T*100}%"></i></div>
 <div class="pkq">${q.visual||''}<div class="pkprompt">${q.prompt||esc(cleanT(q.c.t))}</div><small>${q.sub||''}</small><div class="pkopts">${q.opts.map((o,k)=>`<button class="pkopt ${MT.pick!==null?(o===q.ans?'right':k===MT.pick?'wrong':''):''}" ${MT.pick!==null?'disabled':''} onclick="MTpick(${k})">${esc(o)}</button>`).join('')}</div>
 ${MT.pick!==null?`<div class="pkbtns"><button class="btn" onclick="MTnext()">${MT.i+1<T?'Next question':'See result'}</button></div>`:''}</div>`};
window.MTpick=k=>{const q=MT.qs[MT.i];MT.pick=k;if(q.opts[k]===q.ans)MT.ok++;mtPage()};
window.MTnext=()=>{MT.i++;MT.pick=null;mtPage()};
window.MTreset=()=>{MT=null};
setInterval(()=>{if(view&&view.name==='mtest'&&MT&&!MT.done&&MT.pick===null){const el=document.querySelector('.pktime');if(el){const T=MT.qs.length,left=Math.max(0,T*60e3-(Date.now()-MT.start));if(left<=0)mtPage();else el.textContent=Math.floor(left/6e4)+':'+String(Math.floor(left%6e4/1e3)).padStart(2,'0')}}},1000);
/* ---- Code Lab: repositories inside Supernova ---- */
const RKEY='sn-repos-v1';
const repos=()=>{try{return JSON.parse(localStorage.getItem(RKEY)||'{}')}catch(e){return{}}};
const saveRepos=r=>{try{localStorage.setItem(RKEY,JSON.stringify(r))}catch(e){toast&&toast('Could not save: storage is full')}};
const repoOf=name=>{const R=repos();if(!R[name]){const t=CL_TASKS[name];R[name]={files:Object.assign({'README.md':t.readme},JSON.parse(JSON.stringify(t.files))),open:Object.keys(t.files)[0],taskOpen:true,commits:[{id:1,msg:'Starter code',at:Date.now(),files:JSON.parse(JSON.stringify(t.files))}],runs:[]};saveRepos(R)}return R[name]};
let CL={res:null,running:false};
const HARN=`var __R=[],__L=[];
function fmt(v){try{if(v===undefined)return 'undefined';if(typeof v==='function')return 'a function';if(typeof v==='number'&&!Number.isInteger(v))return String(Math.round(v*1e4)/1e4);var j=JSON.stringify(v);return j===undefined?String(v):j}catch(e){return String(v)}}
function __Fail(d){this.d=d}
function chk(call,thunk,exp,opt){var got;try{got=thunk()}catch(e){throw new __Fail({call:call,msg:'it threw an error: '+(e&&e.message||e),err:e})}
 var ok=opt&&opt.test?!!opt.test(got):(exp!==null&&typeof exp==='object')?JSON.stringify(got)===JSON.stringify(exp):got===exp;
 if(!ok)throw new __Fail({call:call,exp:opt&&opt.want?opt.want:fmt(exp),got:fmt(got),undef:got===undefined})}
function need(c,msg){if(!c)throw new __Fail({msg:msg})}
function LOG(m){__L.push(String(m))}
function __where(st){var re=/(blob:[^\\s)]+?):(\\d+):(\\d+)/g,m;while((m=re.exec(st||''))){var n=self.__FM&&self.__FM[m[1]];if(n)return{file:n,line:+m[2]}}return null}
function T(n,meta,f){if(typeof meta==='function'){f=meta;meta={}}var t=Date.now();try{f();__R.push({n:n,ok:true,fn:meta.fn,ms:Date.now()-t})}catch(e){var d=e instanceof __Fail?e.d:{msg:'it threw an error: '+(e&&e.message||e),err:e};var er=d.err||(e instanceof __Fail?null:e);
 __R.push({n:n,ok:false,fn:meta.fn,hint:meta.hint,call:d.call,exp:d.exp,got:d.got,undef:!!d.undef,msg:d.exp===undefined?d.msg:null,where:er&&er.stack?__where(er.stack):null,ms:Date.now()-t})}}`;
const WSRC=`self.onmessage=function(e){var D=e.data;self.__FM={};D.files.forEach(function(f){self.__FM[f.url]=f.name});
 try{importScripts(D.harness)}catch(err){postMessage({err:'Test runner failed to start'});return}
 for(var i=0;i<D.files.length;i++){var f=D.files[i];try{importScripts(f.url)}catch(err){var w=__where(err&&err.stack||'');postMessage({load:{file:f.name,line:w&&w.line,msg:String(err&&err.message||err).replace(/^Failed to execute 'importScripts' on 'WorkerGlobalScope': /,''),kind:err&&err.name}});return}}
 try{importScripts(D.tests)}catch(err){postMessage({err:'The tests could not run: '+(err&&err.message||err),where:__where(err&&err.stack||'')});return}
 postMessage({R:__R,L:__L})};
self.addEventListener('error',function(ev){});`;
function synLine(src){/* find the first line where the file stops parsing */try{new Function(src);return null}catch(e){}
 const lines=src.split('\n');let lo=1,hi=lines.length,bad=lines.length;
 const ok=n=>{const part=lines.slice(0,n).join('\n');try{new Function(part);return true}catch(e){return /Unexpected end of input|missing \) after|Unterminated/.test(e.message)}};
 while(lo<=hi){const m=(lo+hi)>>1;if(ok(m))lo=m+1;else{bad=m;hi=m-1}}return bad}
function runCode(files,tests,done){let fin=false;const finish=v=>{if(!fin){fin=true;done(v)}};
 const url=t=>URL.createObjectURL(new Blob([t],{type:'text/javascript'}));
 const F=files.map(f=>({name:f.name,url:url(f.src)})),H=url(HARN),TS=url(tests);
 try{const w=new Worker(url(WSRC));
  const to=setTimeout(()=>{w.terminate();finish({err:'Stopped after 20 seconds. Your code is probably stuck in an infinite loop: check every while and for loop can end.'})},20000);
  w.onmessage=e=>{clearTimeout(to);w.terminate();const v=e.data;if(v.load&&!v.load.line){const f=files.find(x=>x.name===v.load.file);if(f)v.load.line=synLine(f.src)}finish(v)};
  w.onerror=e=>{e.preventDefault&&e.preventDefault();clearTimeout(to);w.terminate();const f=files.find(x=>F.some(y=>y.url===e.filename&&y.name===x.name));finish({load:{file:f?f.name:'your code',line:e.lineno||(f&&synLine(f.src)),msg:e.message||'error'}})};
  w.postMessage({files:F,harness:H,tests:TS})}
 catch(e){finish({err:'Could not start the test runner: '+e.message})}}
window.CLgoto=(file,{fn,line}={})=>{const s=KB[view.s],R=window.__clR||repos(),rp=R[s.name];let f=file;
 if(fn&&!f){f=Object.keys(rp.files).find(k=>new RegExp('(function\\s+'+fn+'\\b|class\\s+'+fn+'\\b|\\b'+fn+'\\s*\\()').test(rp.files[k])&&k!=='README.md')}
 if(!f)return;rp.open=f;saveRepos(R);window.__clR=null;clPage();
 const ta=document.getElementById('clta');if(!ta)return;const src=ta.value;let a=0,b=0;
 if(line){const ls=src.split('\n');a=ls.slice(0,line-1).join('\n').length+(line>1?1:0);b=a+(ls[line-1]||'').length}
 else if(fn){const m=src.match(new RegExp('(function\\s+'+fn+'\\b|class\\s+'+fn+'\\b|\\n\\s*'+fn+'\\s*\\()'));if(m){a=m.index+(m[0][0]==='\n'?1:0);b=src.indexOf('\n',a);if(b<0)b=src.length}}
 ta.focus();ta.setSelectionRange(a,b);const lh=parseFloat(getComputedStyle(ta).lineHeight)||20;ta.scrollTop=Math.max(0,src.slice(0,a).split('\n').length*lh-ta.clientHeight/3);
 document.querySelectorAll('.clflash').forEach(x=>x.classList.remove('clflash'));ta.classList.add('clflash');setTimeout(()=>ta.classList.remove('clflash'),1200)};
const fileOfFn=(rp,fn)=>Object.keys(rp.files).find(k=>k!=='README.md'&&new RegExp('(function\\s+'+fn+'\\b|class\\s+'+fn+'\\b)').test(rp.files[k]))||Object.keys(rp.files).find(k=>k!=='README.md'&&new RegExp('\\b'+fn+'\\s*\\(').test(rp.files[k]));
function testCard(r,rp){if(r.ok)return `<li class="ok"><b>PASS</b> ${esc(r.n)}</li>`;
 const ff=r.fn?fileOfFn(rp,r.fn):null;
 const tip=r.undef?'Your code returned nothing. Check that every path through the function ends with a <code>return</code>.':'';
 return `<li class="bad"><div class="clt"><b>FAIL</b> ${esc(r.n)}</div>
 ${r.call?`<div class="clkv"><span>Test ran</span><code>${esc(r.call)}</code></div>`:''}
 ${r.exp!==undefined&&r.exp!==null?`<div class="clkv"><span>Expected</span><code class="g">${esc(r.exp)}</code></div><div class="clkv"><span>Your code gave</span><code class="r">${esc(r.got)}</code></div>`:''}
 ${r.msg?`<div class="clkv"><span>Problem</span><em>${esc(r.msg)}</em></div>`:''}
 ${tip?`<div class="cltip">${tip}</div>`:''}
 ${r.hint?`<details class="clhint"><summary>Hint</summary>${esc(r.hint)}</details>`:''}
 <div class="clgo">${r.where?`<button onclick="CLgoto('${esc(r.where.file)}',{line:${r.where.line}})">Go to ${esc(r.where.file)} line ${r.where.line}</button>`:''}${ff?`<button onclick="CLgoto('${esc(ff)}',{fn:'${esc(r.fn)}'})">Go to ${esc(r.fn)} in ${esc(ff)}</button>`:''}</div></li>`}
function clPage(){const s=KB[view.s];if(!s)return go('home');const t=CL_TASKS[s.name];if(!t){$('#app').innerHTML=`<div class="crumb" onclick="go('subject',{s:${s.id}})">← ${esc(s.name)}</div><p>No Code Lab task for this subject yet.</p>`;return}
 const rp=repoOf(s.name),names=Object.keys(rp.files),open=rp.files[rp.open]!==undefined?rp.open:Object.keys(t.files)[0],R=pk()[s.id]||{};
 const res=CL.res&&CL.res.sid===s.id?CL.res.v:null;
 let resHTML;
 if(CL.running)resHTML='<div class="clmsg">Running hidden tests…</div>';
 else if(!res)resHTML='<div class="clmsg">No results yet. Write some code, then press <b>Run tests</b>. Results appear here.</div>';
 else if(res.load)resHTML=`<div class="clsum">Your code did not load</div><ul class="cltests"><li class="bad"><div class="clt"><b>${res.load.kind==='SyntaxError'||/Unexpected|missing|Invalid/.test(res.load.msg)?'SYNTAX ERROR':'ERROR'}</b> in ${esc(res.load.file)}${res.load.line?' on line '+res.load.line:''}</div><div class="clkv"><span>Message</span><em>${esc(res.load.msg)}</em></div><div class="cltip">Nothing else can be tested until this file loads. Common causes: a missing <code>}</code> or <code>)</code>, or a typo in a keyword.</div><div class="clgo"><button onclick="CLgoto('${esc(res.load.file)}',{line:${res.load.line||1}})">Go to ${esc(res.load.file)}${res.load.line?' line '+res.load.line:''}</button></div></li></ul>`;
 else if(res.err)resHTML=`<div class="clmsg bad">${esc(res.err)}</div>`;
 else{const fails=res.R.filter(r=>!r.ok),okn=res.R.length-fails.length;
  resHTML=`<div class="clsum ${fails.length?'':'ok'}">${okn} of ${res.R.length} tests passing</div>${fails.length?`<div class="clstart">Start with: <b>${esc(fails[0].n)}</b></div>`:'<div class="clstart ok">Every hidden test passes. The applied task is complete.</div>'}<ul class="cltests">${fails.map(r=>testCard(r,rp)).join('')}${res.R.filter(r=>r.ok).map(r=>testCard(r,rp)).join('')}</ul>${res.L&&res.L.length?`<pre class="cllog">${esc(res.L.join('\n'))}</pre>`:''}`}
 const starters=Object.keys(t.files),extra=names.filter(n=>n!=='README.md'&&!starters.includes(n));
 const guide=[];const gre=/T\("([^"]+)",\{fn:"(\w+)",hint:"((?:[^"\\]|\\.)*)"\}/g;let gm;while((gm=gre.exec(t.tests))){guide.push({n:gm[1],fn:gm[2],hint:gm[3].replace(/\\(.)/g,'$1')})}
 const last=res&&res.R?res.R:null,stat=n=>!last?'':(last.find(r=>r.n===n)||{}).ok?'ok':'bad';
 const runs=(rp.runs||[]).length,failedRuns=(rp.runs||[]).filter(r=>!r.pass).length;
 const md=x=>esc(x).replace(/^# (.*)$/m,'').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\n- /g,'<br>• ').replace(/\n\n/g,'<br><br>').replace(/^(<br>)+/,'');
 const taskOpen=rp.taskOpen!==false;
 $('#app').innerHTML=`<div class="crumb" onclick="go('subject',{s:${s.id}})">← ${esc(s.name)}</div>
 <div class="clhd"><div><div class="pkfam">Code Lab · applied task</div><h1>${esc(t.title)}</h1></div>${R.ap?`<span class="pkstat ok">Applied task passed${R.ap.help?' (with help)':''}</span>`:''}</div>
 <details class="cltask" ${taskOpen?'open':''} ontoggle="CLtaskT(this.open)"><summary>Your task</summary>
  <div class="cltaskb"><div class="clreadme">${md(t.readme)}</div>
  <ol class="clsteps"><li><b>Pick a file</b> on the left. The starter files hold empty functions for you to fill in.</li><li><b>Write your code</b> inside each function, between its <code>{ }</code>.</li><li><b>Press Run tests.</b> Your work saves automatically.</li><li><b>Fix what fails.</b> Each failure says what it tried, what it expected, and has a button that jumps to the problem.</li></ol></div></details>
 ${guide.length?`<div class="clchecks"><span>Checklist</span>${guide.map(g=>`<button class="clchip ${stat(g.n)}" onclick="CLgoto(null,{fn:'${esc(g.fn)}'})" title="Go to ${esc(g.fn)}">${esc(g.n)}</button>`).join('')}</div>`:''}
 <div class="cl">
  <aside class="cltree"><b>Starter files</b>${starters.map(n=>`<button class="${n===open?'on':''}" onclick="CLopen(this.dataset.n)" data-n="${esc(n)}">${esc(n)}</button>`).join('')}
   <button class="${open==='README.md'?'on':''}" onclick="CLopen('README.md')">README.md</button>
   ${extra.length?`<b>Your extra files</b>${extra.map(n=>`<div class="clxf"><button class="${n===open?'on':''}" onclick="CLopen(this.dataset.n)" data-n="${esc(n)}">${esc(n)}</button><button class="clx" title="Delete this file" onclick="CLdel(this.dataset.n)" data-n="${esc(n)}">Delete</button></div>`).join('')}`:''}
   <details class="clnewd"><summary>Add a file (optional)</summary><small>You only need this for your own helper code. The starter files are enough to pass.</small><div class="clnew"><input id="clnf" placeholder="helpers.js"><button onclick="CLnew()">Add</button></div></details>
   <b>Snapshots</b><small class="clsm">Your work saves automatically. A snapshot is a named copy you can go back to.</small>
   <div class="clnew"><input id="clmsg" placeholder="e.g. Stack works"><button onclick="CLcommit()">Save</button></div>
   <div class="clhist">${rp.commits.slice().reverse().map(c=>`<div><span>${esc(c.msg)}</span><small>${new Date(c.at).toLocaleString()}</small><button onclick="CLrestore(${c.id})">Go back to this</button></div>`).join('')}</div></aside>
  <main class="cled"><div class="clbar"><b>${esc(open)}</b><span class="clsp"></span><button class="btn alt" onclick="CLguide()">${rp.guideOpen?'Hide guide':'Stuck? Open the guide'}</button><button class="btn" ${CL.running?'disabled':''} onclick="CLrun()">${CL.running?'Running…':'Run tests'}</button></div>
   ${rp.guideOpen?`<div class="clguide"><b>Guide: what each part needs</b>${guide.map(g=>`<div class="clgi"><div><b>${esc(g.fn)}</b> · ${esc(g.n)}</div><p>${esc(g.hint)}</p><button onclick="CLgoto(null,{fn:'${esc(g.fn)}'})">Go to ${esc(g.fn)}</button></div>`).join('')}
    ${failedRuns>=3||rp.sawSol?`<div class="clsol"><b>Reference solution</b><p>Still stuck after ${failedRuns} tries? You can look at a working answer. If you view it, your pass is marked "with help". Read it, then write it again yourself in your own words.</p>${rp.sawSol?`<pre>${esc(CL_SOL[s.name]||'')}</pre>`:`<button class="btn alt" onclick="CLsol()">Show the reference solution</button>`}</div>`:`<p class="clsm">After 3 test runs with failures, a reference solution unlocks here (${failedRuns} of 3).</p>`}</div>`:''}
   ${open==='README.md'?`<div class="clread">${md(rp.files[open])}</div>`:`${extra.includes(open)&&!rp.files[open].trim()?'<div class="clnote">This is an extra file you added. It is empty, which is fine: the task only needs the starter files. You can delete it on the left.</div>':''}<textarea id="clta" spellcheck="false" oninput="CLedit(this.value)" onkeydown="CLkey(event)">${esc(rp.files[open])}</textarea>`}
  </main>
  <section class="clout"><b>Test results</b>${resHTML}</section>
 </div>`};
window.CLtaskT=o=>{const s=KB[view.s],R=repos();R[s.name].taskOpen=o;saveRepos(R)};
window.CLguide=()=>{if(window.__clR){saveRepos(window.__clR);window.__clR=null}const s=KB[view.s],R=repos();R[s.name].guideOpen=!R[s.name].guideOpen;saveRepos(R);clPage()};
window.CLsol=()=>{if(!confirm('View the reference solution? Your pass will be marked "with help".'))return;const s=KB[view.s],R=repos();R[s.name].sawSol=true;saveRepos(R);clPage()};
window.CLdel=n=>{if(!confirm('Delete '+n+'?'))return;const s=KB[view.s],R=repos(),rp=R[s.name];delete rp.files[n];if(rp.open===n)rp.open=Object.keys(CL_TASKS[s.name].files)[0];saveRepos(R);clPage()};
window.CLopen=n=>{if(window.__clR){saveRepos(window.__clR);window.__clR=null}const s=KB[view.s],R=repos();R[s.name].open=n;saveRepos(R);clPage()};
let edT=null;window.CLedit=v=>{const s=KB[view.s],R=repos();R[s.name].files[R[s.name].open]=v;clearTimeout(edT);edT=setTimeout(()=>saveRepos(R),300);window.__clR=R};
window.CLkey=e=>{if(e.key==='Tab'){e.preventDefault();const t=e.target,a=t.selectionStart;t.setRangeText('  ',a,t.selectionEnd,'end');CLedit(t.value)}};
window.CLnew=()=>{const n=(document.getElementById('clnf').value||'').trim();if(!/^[\w.-]+\.js$/.test(n))return toast&&toast('Use a name like helpers.js');const s=KB[view.s],R=repos();if(!R[s.name].files[n])R[s.name].files[n]='';R[s.name].open=n;saveRepos(R);clPage()};
window.CLcommit=()=>{const s=KB[view.s],R=window.__clR||repos(),rp=R[s.name];const msg=(document.getElementById('clmsg').value||'').trim()||('Snapshot '+new Date().toLocaleTimeString());const f={};Object.keys(rp.files).forEach(k=>{if(k!=='README.md')f[k]=rp.files[k]});rp.commits.push({id:Date.now(),msg,at:Date.now(),files:f});saveRepos(R);window.__clR=null;toast&&toast('Snapshot saved: '+msg);clPage()};
window.CLrestore=id=>{const s=KB[view.s],R=repos(),rp=R[s.name],c=rp.commits.find(x=>x.id===id);if(!c)return;if(!confirm('Go back to this snapshot? Changes since your last snapshot will be replaced.'))return;Object.assign(rp.files,JSON.parse(JSON.stringify(c.files)));saveRepos(R);clPage()};
window.CLrun=()=>{const s=KB[view.s],t=CL_TASKS[s.name];const R=window.__clR||repos();saveRepos(R);window.__clR=null;const rp=R[s.name];
 const files=Object.keys(rp.files).filter(k=>/\.js$/.test(k)).map(k=>({name:k,src:rp.files[k]}));
 CL.running=true;clPage();runCode(files,t.tests,v=>{CL.running=false;CL.res={sid:s.id,v};const all=!!(v.R&&v.R.length&&v.R.every(r=>r.ok));
  const R2=repos();R2[s.name].runs=(R2[s.name].runs||[]).slice(-19).concat([{at:Date.now(),pass:all,n:v.R?v.R.filter(r=>r.ok).length:0}]);saveRepos(R2);
  if(all){const P2=pk();P2[s.id]=P2[s.id]||{};if(!P2[s.id].ap){P2[s.id].ap={at:Date.now(),help:!!R2[s.name].sawSol};save();toast&&toast('All hidden tests pass: applied task complete')}}
  if(view.name==='codelab')clPage()})};
/* ---- routing ---- */
const _rr=rerender;rerender=function(f){if(!KB.length)return _rr(f);if(view.name!=='mtest'&&MT&&MT.done)MT=null;if(view.name==='mtest')return mtPage();if(view.name==='codelab')return clPage();return _rr(f)};
})();
