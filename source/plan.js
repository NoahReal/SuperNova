(function(){
/* ===== Placement test and course plans ===== */
const prog=m=>(window.mmProg?mmProg(m):{});
const levels=m=>{const L=mmLayout(m),rows={};MMDATA[m].nodes.forEach(n=>{const y=L.pos[n.id].y;(rows[y]=rows[y]||[]).push(n)});return Object.keys(rows).map(Number).sort((a,b)=>a-b).map(y=>rows[y])};
const passedR=(m,id)=>{const r=prog(m)[id];return !!(r&&(r.ok||r.p1))};
/* ---------- placement: adaptive search for the learner's edge in a map ---------- */
let PT=null;
function newQ(){const lv=levels(PT.m)[PT.mid];const pool=lv.filter(n=>!PT.used.includes(n.id));const n=(pool.length?pool:lv)[Math.floor(Math.random()*(pool.length?pool.length:lv.length))];PT.used.push(n.id);
 const f=n.checks[Math.floor(Math.random()*n.checks.length)];let q=f();if(q.kind==='ord'){q.sh=q.items.map((_,k)=>k).sort(()=>Math.random()-.5)}PT.q={n,q,ans:q.kind==='ord'?[]:null,res:null}}
window.placeStart=m=>{const L=levels(m);PT={m,lo:0,hi:L.length-1,mid:Math.floor((L.length-1)/2),round:0,right:0,asked:0,used:[],inLevel:0,levelOk:0,log:[]};newQ();go('place',{m})};
function placePage(){const m=view.m,D=MMDATA[m];if(!PT||PT.m!==m){placeStart(m);return}
 if(PT.done){const L=levels(m);const edge=PT.edge;$('#app').innerHTML=`<div class="crumb" onclick="go('mindmap',{m:'${m}'})">← ${esc(D.name)} map</div><div class="clhd"><div><div class="pkfam">Placement result</div><h1>${edge<0?'Start at the beginning':`You already know levels 1 to ${edge+1}`}</h1></div></div>
  <p>${edge<0?'The first level is the right place to start. Every idea there is open for you now.':`${PT.placed} idea${PT.placed===1?'':'s'} up to level ${edge+1} are marked as passed once. They come back tomorrow for a confirming check, so nothing is mastered on a guess. Your next new ideas start at level ${edge+2}.`}</p>
  <p class="small">${PT.right} of ${PT.asked} placement questions right.</p><button class="btn" onclick="go('mindmap',{m:'${m}'})">Go to the map</button>`;return}
 const {q,res}=PT.q,lvl=PT.mid+1;
 const body=q.kind==='num'?`<input id="plq" inputmode="decimal" ${res?'disabled':''} placeholder="Your answer${q.unit?' ('+q.unit+')':''}" onkeydown="if(event.key==='Enter')placeAnswer()">`
  :q.kind==='ord'?`<div class="mmord">${q.sh.map(k=>{const pos=PT.q.ans.indexOf(k);return `<button class="tkopt ${pos>=0?'sel':''}" ${res||pos>=0?'disabled':''} onclick="placeOrd(${k})">${pos>=0?`<span class="mmon">${pos+1}</span>`:''}${esc(q.items[k])}</button>`}).join('')}</div>`
  :`<div class="mmopts">${q.opts.map((o,j)=>`<button class="tkopt ${res?(o[1]?'right':PT.q.ans===j?'wrong':''):''}" ${res?'disabled':''} onclick="placePick(${j})">${esc(o[0])}</button>`).join('')}</div>`;
 $('#app').innerHTML=`<div class="crumb" onclick="go('mindmap',{m:'${m}'})">← ${esc(D.name)} map</div><div class="clhd"><div><div class="pkfam">Placement test · question ${PT.asked+1}</div><h1>Find your starting point</h1><p class="small">About 8 to 12 questions. Each right answer jumps you deeper into the map, each miss steps back, until it finds the edge of what you know. Skip any you do not know.</p></div></div>
 <div class="mmcheck"><span class="small">Level ${lvl} of ${levels(m).length} · from "${esc(PT.q.n.t)}"</span><div class="mmq"><div class="mmqp">${esc(q.p)}</div>${body}${res?`<div class="mmfb">${res.ok?'<b>Correct.</b>':'<b>Not this time.</b>'} ${esc(q.why||'')}</div>`:''}</div>
 ${res?'<button class="btn" onclick="placeNext()">Next question</button>':`<button class="btn" onclick="placeAnswer()">Answer</button> <button class="btn alt" onclick="placeAnswer(true)">I do not know</button>`}</div>`}
window.placePick=j=>{PT.q.ans=j;placeAnswer()};
window.placeOrd=k=>{PT.q.ans.push(k);if(PT.q.ans.length===PT.q.q.items.length)placeAnswer();else placePage()};
window.placeAnswer=skip=>{const q=PT.q.q;let ok=false;if(!skip){if(q.kind==='num'){const el=document.getElementById('plq');const v=parseFloat(String(el&&el.value||'').replace(/[$,%\s]/g,''));if(isNaN(v)){toast('Type a number, or choose I do not know');return}ok=Math.abs(v-q.a)<=Math.max(q.tol||0,Math.abs(q.a)*1e-9)+1e-9}else if(q.kind==='ord')ok=PT.q.ans.every((v,k)=>v===k);else{if(PT.q.ans==null){toast('Pick an answer');return}ok=!!q.opts[PT.q.ans][1]}}
 PT.q.res={ok};PT.asked++;if(ok)PT.right++;PT.inLevel++;if(ok)PT.levelOk++;placePage()};
window.placeNext=()=>{/* two questions per level: both right = level known */
 if(PT.inLevel<2&&PT.q.res.ok){newQ();placePage();return}
 const known=PT.levelOk>=2;if(known)PT.lo=PT.mid+1;else PT.hi=PT.mid-1;PT.inLevel=0;PT.levelOk=0;
 if(PT.lo>PT.hi||PT.asked>=14){const edge=PT.hi;PT.edge=edge;const now=Date.now(),p=prog(PT.m);let placed=0;levels(PT.m).forEach((row,i)=>{if(i<=edge)row.forEach(n=>{const r=p[n.id]=p[n.id]||{};if(!r.p1&&!r.ok){r.p1=now-1;r.placed=1;placed++;if(window.fsrsIdea)fsrsIdea(r,true)}})});PT.placed=placed;PT.done=true;save();
  P.place=P.place||{};P.place[PT.m]={at:now,edge,right:PT.right,asked:PT.asked};save();placePage();return}
 PT.mid=Math.floor((PT.lo+PT.hi)/2);newQ();placePage()};
/* ---------- course plans: a target and a date ---------- */
function planIdeas(pl){if(!pl)return[];if(pl.kind==='map'){const L=levels(pl.id);return L.flat().map(n=>[pl.id,n])}
 const s=KB.find(x=>x.id===pl.id);if(!s||!window.SPINE)return[];spineBuild();const want=new Map();
 Object.keys(MMDATA).forEach(m=>MMDATA[m].nodes.forEach(n=>{const cs=SPINE.cards[m+'.'+n.id]||[];if(cs.some(c=>KB[c.d.s]===s))want.set(m+'.'+n.id,[m,n])}));
 const add=(m,n)=>{const k=m+'.'+n.id;if(!want.has(k))want.set(k,[m,n]);n.pre.forEach(p=>add(m,MMDATA[m].nodes.find(x=>x.id===p)))};[...want.values()].forEach(([m,n])=>n.pre.forEach(p=>add(m,MMDATA[m].nodes.find(x=>x.id===p))));
 const depth={};const dep=(m,n)=>{const k=m+'.'+n.id;if(depth[k]!=null)return depth[k];return depth[k]=n.pre.length?1+Math.max(...n.pre.map(p=>dep(m,MMDATA[m].nodes.find(x=>x.id===p)))):0};
 return [...want.values()].sort((a,b)=>dep(a[0],a[1])-dep(b[0],b[1]))}
window.planStatus=()=>{const pl=P.plan;if(!pl)return null;const items=planIdeas(pl);const left=items.filter(([m,n])=>!passedR(m,n.id));const conf=items.filter(([m,n])=>{const r=prog(m)[n.id];return r&&r.p1&&!r.ok});
 const days=Math.max(1,Math.ceil((new Date(pl.date+'T23:59:59')-Date.now())/864e5));const per=Math.ceil(left.length/Math.max(1,days-1||1));
 const next=left.find(([m,n])=>n.pre.every(p=>passedR(m,p)));return{pl,items,left,conf,days,per,next}};
window.planSet=()=>{const sel=document.getElementById('plt'),d=document.getElementById('pld');if(!sel||!d||!d.value){toast('Pick a target and a date');return}const [kind,id]=sel.value.split(':');
 P.plan={kind,id:kind==='map'?id:+id,date:d.value,name:sel.options[sel.selectedIndex].text,at:Date.now()};save();toast('Plan saved');go('home')};
window.planClear=()=>{delete P.plan;save();go('plan')};
function planPage(){const st=planStatus();const today=new Date().toISOString().slice(0,10);
 $('#app').innerHTML=`<div class="crumb" onclick="go('home')">← Home</div><div class="clhd"><div><div class="pkfam">Course plan</div><h1>${st?esc(st.pl.name):'Plan for a course or exam'}</h1><p class="small">Pick what you need to know and by when. Supernova works out every idea involved, including the ones it is built on, and tells you how many to do each day.</p></div></div>
 ${st?`<div class="plsum"><div><b>${st.days}</b><span>days left (until ${esc(st.pl.date)})</span></div><div><b>${st.items.length-st.left.length}<small> / ${st.items.length}</small></b><span>ideas passed</span></div><div><b>${st.per}</b><span>new ideas a day to finish a day early</span></div><div><b>${st.conf.length}</b><span>passed once, still to confirm</span></div></div>
  <div class="snbkb" style="margin:10px 0 16px">${st.next?`<button class="btn" onclick="go('mmnode',{m:'${st.next[0]}',n:'${st.next[1].id}'})">Next: ${esc(st.next[1].t)}</button>`:''}<button class="btn alt" onclick="planClear()">Change plan</button></div>
  <h3>Everything in this plan, in order</h3><div class="mmlevels"><div class="mmlev"><div>${st.items.map(([m,n])=>`<button class="mmchip ${mmState(m,n)}" onclick="go('mmnode',{m:'${m}',n:'${n.id}'})">${esc(n.t)}</button>`).join('')}</div></div></div>`
 :`<div class="snbk"><div style="flex:1"><b>Set a plan</b><div class="tutrow" style="margin-top:8px"><select id="plt"><optgroup label="A whole map">${Object.keys(MMDATA).map(m=>`<option value="map:${m}">${esc(MMDATA[m].name)} (map)</option>`).join('')}</optgroup><optgroup label="A subject">${KB.map(s=>`<option value="subject:${s.id}">${esc(s.name)}</option>`).join('')}</optgroup></select><input id="pld" type="date" min="${today}"></div></div><div class="snbkb"><button class="btn" onclick="planSet()">Make my plan</button></div></div>`}`}
const _rr=rerender;rerender=function(f){if(KB.length&&view.name==='place')return placePage();if(KB.length&&view.name==='plan')return planPage();return _rr(f)};
/* entry points: Today and map pages */
function deco(){if(typeof view==='undefined')return;const app=document.getElementById('app');if(!app)return;
 if(view.name==='home'&&app.querySelector('.today')&&!app.querySelector('.plline')){const st=planStatus();const t=app.querySelector('.today .tdfocus');const h=st?`<div class="plline"><b>Course plan: ${esc(st.pl.name)}</b> · ${st.days} day${st.days===1?'':'s'} left · ${st.items.length-st.left.length} of ${st.items.length} passed · aim for ${st.per} new idea${st.per===1?'':'s'} today ${st.next?`<button class="btn" onclick="go('mmnode',{m:'${st.next[0]}',n:'${st.next[1].id}'})">Next: ${esc(st.next[1].t)}</button>`:''}<a onclick="go('plan')">Details</a></div>`:`<div class="plline"><b>Studying for a course or exam?</b> Set a date and get a daily plan. <a onclick="go('plan')">Make a plan</a></div>`;if(t)t.insertAdjacentHTML('beforebegin',h)}
 if(view.name==='mindmap'&&!app.querySelector('.plbtn')){const m=view.m,started=Object.keys(prog(m)).length;const h=app.querySelector('.mmprog');if(h)h.insertAdjacentHTML('afterend',`<div class="plbtn"><button class="btn alt" onclick="placeStart('${m}')">${started?'Retake the placement test':'Know some of this already? Take a 5-minute placement test'}</button><button class="btn alt" onclick="go('plan')">Make a course plan</button></div>`)}}
new MutationObserver(()=>{clearTimeout(window.__plT);window.__plT=setTimeout(deco,90)}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
})();
