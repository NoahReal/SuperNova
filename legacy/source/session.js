(function(){
/* ===== Today's session: reviews from memory, confirmations, one new idea, then done ===== */
const today=()=>new Date().toISOString().slice(0,10);
const MAXC=15;
const focusMaps=()=>{try{const a=JSON.parse(localStorage.getItem('sn-focus3')||'null');if(Array.isArray(a)&&a.length)return a.filter(k=>MMDATA[k])}catch(e){}return ['rel','history','phil'].filter(k=>MMDATA[k])};
function nextNew(){for(const m of focusMaps()){const n=window.spNextIdea&&spNextIdea(m);if(n)return{m,n:n.id,t:n.t}}return null}
const clue=c=>{const x=(window.spClue&&spClue(c))||'';return x||c.question||''};
function plan(){const cards=(typeof dueCards==='function'?dueCards():[]).filter(c=>window.spGoodClue?spGoodClue(c):clue(c)).sort((a,b)=>(P.due[a.id]||0)-(P.due[b.id]||0)).slice(0,MAXC);
 const ideas=(window.spDueIdeas?spDueIdeas():[]).slice(0,4).map(([m,n])=>({m,n:n.id,t:n.t}));return{cards:cards.map(c=>c.id),ideas,nw:nextNew()}}
function S(){P.sess=P.sess||{};if(P.sess.date!==today())P.sess={date:today(),started:0,cd:0,ok:0,ideasDone:[],newDone:0};return P.sess}
const byId=id=>ALL.find(c=>c.id===id);
let RUN=null;
window.snSessionInfo=()=>{const p=plan(),s=S();const mins=Math.max(5,Math.round(p.cards.length*.5+p.ideas.length*2+(p.nw&&!s.newDone?8:0)));return{...p,mins,done:s.newDone&&!p.cards.length&&!p.ideas.length,s}};
window.snStart=()=>{const p=plan(),s=S();s.started=s.started||Date.now();save();RUN={p,ci:0,show:false,typed:'',judge:null};go('session')};
function step(){if(!RUN)RUN={p:plan(),ci:0,show:false};const p=RUN.p,s=S();
 if(RUN.ci<p.cards.length)return'cards';
 const pend=p.ideas.filter(x=>!s.ideasDone.includes(x.m+'.'+x.n)&&window.mmState&&(()=>{const r=(mmProg(x.m)||{})[x.n];return r&&((r.ok&&r.next&&r.next<=Date.now())||(!r.ok&&r.p1))})());
 if(pend.length)return'ideas';if(p.nw&&!s.newDone){const r=(mmProg(p.nw.m)||{})[p.nw.n];if(r&&(r.p1||r.ok)){s.newDone=1;save()}else return'new'}return'done'}
const bar=()=>{const p=RUN.p,s=S();const tot=p.cards.length+p.ideas.length+(p.nw?1:0)||1;const dn=Math.min(RUN.ci,p.cards.length)+s.ideasDone.length+(s.newDone?1:0);return `<div class="ssbar"><div style="width:${Math.min(100,dn/tot*100)}%"></div></div>`};
function page(){const st=step(),p=RUN.p,s=S();let body='';
 if(st==='cards'){const c=byId(p.cards[RUN.ci]);if(!c){RUN.ci++;return page()}const ans=cleanT(c.t);
  body=`<div class="sslabel">Review ${RUN.ci+1} of ${p.cards.length} · from memory</div><div class="ssq">${esc(clue(c))}</div><div class="small sssrc">${esc(KB[c.d.s]?KB[c.d.s].name:'')} · ${esc(c.d.name)}</div>
  ${RUN.show?`<div class="ssyou">You wrote: <b>${esc(RUN.typed||'(nothing)')}</b></div><div class="ssans">${esc(ans)}</div>${window.spAnswer&&spAnswer(c)&&spAnswer(c)!==clue(c)?`<p class="small">${esc(spAnswer(c))}</p>`:''}
   <div class="ssgr"><button class="btn alt" onclick="snGrade(0)">Missed it</button><button class="btn ${RUN.judge===1?'':'alt'}" onclick="snGrade(1)">Got it</button></div>`
  :`<input id="ssin" class="mmrec" autocomplete="off" placeholder="Type the answer, then press Enter" onkeydown="if(event.key==='Enter')snReveal()"><div class="ssgr"><button class="btn" onclick="snReveal()">Check</button><button class="btn alt" onclick="snReveal(1)">I don't know</button></div>`}`}
 else if(st==='ideas'){const pend=p.ideas.filter(x=>!s.ideasDone.includes(x.m+'.'+x.n));
  body=`<div class="sslabel">Confirm what you learned before</div><p>These ideas are due for a check. Answer from memory; passing keeps them on a longer schedule.</p><div class="ssideas">${pend.map(x=>`<button onclick="snIdea('${x.m}','${x.n}')"><b>${esc(x.t)}</b><span class="small">${esc(MMDATA[x.m].name)}</span></button>`).join('')}</div><button class="btn alt" onclick="snSkipIdeas()">Skip these today</button>`}
 else if(st==='new'){const D=MMDATA[p.nw.m],n=D.nodes.find(x=>x.id===p.nw.n);
  body=`<div class="sslabel">One new idea · ${esc(D.name)}</div><h2 class="ssh">${esc(n.t)}</h2><p class="sswhy">${esc(n.why)}</p><p>Read it, explain it in your own words, then answer the questions from memory. That's the whole session.</p><button class="btn" onclick="snIdea('${p.nw.m}','${p.nw.n}',1)">Learn this idea</button>`}
 else{if(!s.end){s.end=Date.now();P.sessLog=P.sessLog||{};P.sessLog[today()]={cards:s.cd,ok:s.ok,ideas:s.ideasDone.length,nw:s.newDone?1:0,mins:Math.round((s.end-(s.started||s.end))/60000)};save()}
  const lg=P.sessLog||{},days=Object.keys(lg).length;
  body=`<div class="sslabel">Done for today</div><h2 class="ssh">That's today's session.</h2><p>${s.cd?`${s.ok} of ${s.cd} reviews recalled. `:''}${s.ideasDone.length?`${s.ideasDone.length} idea${s.ideasDone.length>1?'s':''} confirmed. `:''}${s.newDone?'One new idea learned. ':''}Short daily sessions beat long irregular ones: what you learned today comes back at the right moment to be confirmed.</p><p class="small">${days} session${days===1?'':'s'} so far.</p>
  <div class="snbkb"><button class="btn" onclick="go('home')">Back home</button>${nextNew()?`<button class="btn alt" onclick="snMore()">One more idea</button>`:''}</div>`}
 $('#app').innerHTML=`<div class="ssw">${bar()}${body}</div>`;const i=document.getElementById('ssin');if(i)setTimeout(()=>i.focus(),30)}
window.snReveal=dk=>{const c=byId(RUN.p.cards[RUN.ci]);RUN.typed=dk?'':((document.getElementById('ssin')||{}).value||'').trim();RUN.judge=RUN.typed&&window.snRecallMatch?snRecallMatch(RUN.typed,cleanT(c.t)):0;RUN.show=true;page()};
window.snGrade=ok=>{const c=byId(RUN.p.cards[RUN.ci]),s=S();try{const before=P.lv[c.id]||0;P.seen[c.id]=1;if(ok){P.lv[c.id]=Math.min(IV.length-1,before+1);P.due[c.id]=Date.now()+IV[P.lv[c.id]];s.ok++}else{P.lv[c.id]=Math.min(before,1);P.due[c.id]=Date.now()+10*60000}s.cd++;save()}catch(e){}RUN.ci++;RUN.show=false;RUN.typed='';RUN.judge=null;page()};
window.snIdea=(m,n,isNew)=>{const s=S();s.cur={m,n,isNew:!!isNew};save();go('mmnode',{m,n})};
window.snSkipIdeas=()=>{const s=S();RUN.p.ideas.forEach(x=>{if(!s.ideasDone.includes(x.m+'.'+x.n))s.ideasDone.push(x.m+'.'+x.n)});save();page()};
window.snMore=()=>{const s=S();s.newDone=0;delete s.end;RUN={p:{cards:[],ideas:[],nw:nextNew()},ci:0};page()};
window.snBack=()=>{const s=S();if(s.cur){const r=(mmProg(s.cur.m)||{})[s.cur.n];if(s.cur.isNew&&r&&(r.p1||r.ok))s.newDone=1;if(!s.cur.isNew&&!s.ideasDone.includes(s.cur.m+'.'+s.cur.n))s.ideasDone.push(s.cur.m+'.'+s.cur.n);delete s.cur;save()}if(!RUN)RUN={p:plan(),ci:9999};go('session')};
const _rr=rerender;rerender=function(f){if(KB.length&&view.name==='session')return page();return _rr(f)};
/* on an idea page reached from the session: a quiet bar to return, and extras folded away */
function deco(){if(typeof view==='undefined')return;const app=document.getElementById('app');if(!app)return;app.classList.toggle('snread',['mmnode','session','relr','canon'].includes(view.name));
 if(view.name==='mmnode'){const s=P.sess;if(s&&s.cur&&s.cur.m===view.m&&s.cur.n===view.n&&!app.querySelector('.ssret')){app.insertAdjacentHTML('afterbegin',`<div class="ssret"><span>Today's session</span><button class="btn alt" onclick="snBack()">Back to session</button></div>`)}
  const extra=[...app.querySelectorAll(':scope > .spcards, :scope > .apb, :scope > .tut, .mmhome .spcards, .mmhome .apb, .mmhome .tut')].filter(e=>!e.closest('.snmore'));
  if(extra.length){let d=app.querySelector('.snmore');if(!d){d=document.createElement('details');d.className='snmore';d.innerHTML='<summary>Go further: practice cards, apply it, ask the tutor</summary>';(app.querySelector('.mmcheck')||extra[0]).insertAdjacentElement('afterend',d)}extra.forEach(e=>d.appendChild(e))}}}
new MutationObserver(()=>{clearTimeout(window.__ssT);window.__ssT=setTimeout(deco,60)}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
})();
