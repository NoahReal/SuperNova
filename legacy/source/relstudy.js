(function(){
/* ===== Religious Studies hub: religions in depth, scripture order drills, denomination trees, timeline, figures ===== */
if(!window.RELDATA)return;
const RD=RELDATA;
const COL={'Judaism':'#2563eb','Christianity':'#7c3aed','Islam':'#059669','Hinduism':'#ea580c','Buddhism':'#ca8a04','Sikhism':'#0891b2','Jainism':'#db2777','Zoroastrianism':'#b45309','Bahá\'í Faith':'#9333ea','Confucianism':'#dc2626','Daoism (Taoism)':'#0f766e','Shinto':'#be123c'};
const col=r=>COL[r]||'#64748b';
const relOf=id=>RD.religions.find(r=>r.id===id);
const h=s=>esc(String(s==null?'':s));
const subjIdx=()=>KB.findIndex(s=>s.name==='Religious Studies');
const MAPN={judaism:['israel','exile','second','torahlaw','jewmed','jewmod'],christianity:['jesus','paul','milan','councils','schism','reform','counter','protfam','modchr'],islam:['muhammad','quran','pillars','split','shia','law','sufi','empires','modislam'],hinduism:['vedas','karma','gita','hindutrad'],buddhism:['buddha','truths','anatta','schools','zen'],sikhism:['sikh'],jainism:['jain'],zoroastrianism:['zoro'],bahai:['bahai'],confucianism:['china'],daoism:['china'],shinto:['shinto']};
const TREEK={judaism:'Judaism',christianity:'Christianity',islam:'Islam',hinduism:'Hinduism',buddhism:'Buddhism',sikhism:'Sikhism'};
const EVK=r=>r.name.replace(/ \(.*\)/,'').replace(' Faith','');
const ideaState=(m,id)=>{const n=MMDATA[m]&&MMDATA[m].nodes.find(x=>x.id===id);return n&&window.mmState?mmState(m,n):'locked'};
/* ---------- canon progress ---------- */
const cp=id=>{P.canon=P.canon||{};return P.canon[id]=P.canon[id]||{m:{}}};
const canonOf=id=>RD.canons.find(c=>c.id===id);
const mastered=id=>{const c=canonOf(id),p=cp(id);return c.items.filter((_,i)=>(p.m[i]||0)>=2).length};
window.relCanonProg=id=>({done:mastered(id),total:canonOf(id).items.length,complete:!!cp(id).done});
/* ---------- hub ---------- */
const TABS=[['religions','Religions'],['scripture','Scriptures in order'],['branches','Denominations'],['timeline','Timeline'],['figures','Figures'],['texts','Texts in context']];
function hub(){const tab=view.tab||'religions';const si=subjIdx();
 let body='';
 if(tab==='religions')body=`<div class="rlgrid">${RD.religions.map(r=>`<div class="rlcard" style="--c:${col(r.name)}" onclick="go('relr',{r:'${r.id}'})"><span class="rlfam">${h(r.fam)}</span><b>${h(r.name)}</b><span class="small">${h(r.adherents)}</span><p>${h(r.summary)}</p></div>`).join('')}</div>`;
 if(tab==='scripture'){const groups={};RD.canons.forEach(c=>(groups[c.rel]=groups[c.rel]||[]).push(c));
  const all=RD.canons.length,comp=RD.canons.filter(c=>cp(c.id).done).length;
  body=`<p class="small">Learn each list in order. The drill keeps asking until every item is fixed in memory: an item counts as learned after two right answers in a row, and a miss sends it back. ${comp} of ${all} lists completed.</p>`+Object.entries(groups).map(([g,cs])=>`<h3 class="rlh3">${h(g)}</h3><div class="rlcanons">${cs.map(c=>{const p=relCanonProg(c.id);return `<div class="rlcanon ${p.complete?'done':''}"><div><b>${h(c.name)}</b><span class="small">${p.total} items · ${p.complete?'Completed':p.done+' learned'}</span><div class="tdbar"><div style="width:${p.done/p.total*100}%"></div></div></div><div class="snbkb"><button class="btn alt" onclick="go('canon',{c:'${c.id}',mode:'study'})">Study the list</button><button class="btn" onclick="go('canon',{c:'${c.id}',mode:'drill'})">${p.complete?'Practise again':p.done?'Keep drilling':'Start drill'}</button></div></div>`}).join('')}</div>`).join('')}
 if(tab==='branches')body=Object.keys(RD.denoms).map(k=>`<h3 class="rlh3">${h(k)}</h3>${treeSVG(k)}`).join('')+`<div id="rltd" class="rltd small">Tap any branch to see when and why it split and what makes it distinct.</div>`;
 if(tab==='timeline')body=timelineHTML(view.f||'');
 if(tab==='figures')body=figuresHTML(view.f||'',view.q||'');
 if(tab==='texts')body=textsHTML(view.f||'');
 $('#app').innerHTML=`<div class="crumb" onclick="go('home')">← Home</div><div class="clhd"><div><div class="pkfam">Religious Studies</div><h1>The world's religions, in depth</h1><p class="small">${RD.religions.length} religions, ${RD.canons.length} scripture lists to learn in order, ${RD.figures.length} figures, ${Object.values(RD.denoms).reduce((a,b)=>a+b.length,0)} branches with the reason for every split, and ${RD.events.length} events from Abraham to today.</p>
 <div class="snbkb"><button class="btn" onclick="go('mindmap',{m:'rel'})">Learn it step by step (map with checks)</button>${si>=0?`<button class="btn alt" onclick="go('subject',{s:${si}})">Flashcards: ${KB[si].decks.reduce((a,d)=>a+d.cards.length,0)} cards</button>`:''}</div></div></div>
 <div class="rltabs">${TABS.map(([k,l])=>`<button class="${k===tab?'on':''}" onclick="go('relhub',{tab:'${k}'})">${l}</button>`).join('')}</div>${body}`}
/* ---------- religion page ---------- */
function relPage(){const r=relOf(view.r);if(!r){go('relhub');return}const c=col(r.name),si=subjIdx();
 const ids=MAPN[r.id]||[];const texts=RD.texts.filter(t=>t.rel.includes(EVK(r))||t.rel.includes(r.name.split(' ')[0]));
 const canons=RD.canons.filter(x=>x.rel.includes(EVK(r)));const figs=RD.figures.filter(f=>f.rel===EVK(r));
 const evs=RD.events.filter(e=>e.rel===EVK(r)||e.rel.includes(EVK(r)));const tk=TREEK[r.id];
 const list=(arr,cls)=>`<div class="${cls}">${arr.map(([t,x])=>`<div><b>${h(t)}</b>${x?`<span>${h(x)}</span>`:''}</div>`).join('')}</div>`;
 $('#app').innerHTML=`<div class="crumb" onclick="go('relhub')">← Religious Studies</div>
 <div class="rlhead" style="--c:${c}"><span class="rlfam">${h(r.fam)}</span><h1>${h(r.name)}</h1><p>${h(r.summary)}</p>
 <div class="rlfacts"><div><span>Founded</span>${h(r.founded)}</div><div><span>Founder</span>${h(r.founder)}</div><div><span>Where</span>${h(r.place)}</div><div><span>Followers</span>${h(r.adherents)}</div></div></div>
 <nav class="rlnav">${['History','Beliefs','Practice','Scripture',tk?'Branches':'','Figures','Timeline','Check yourself'].filter(Boolean).map(x=>`<a onclick="document.getElementById('rl-${x.replace(/ /g,'')}').scrollIntoView({behavior:'smooth'})">${x}</a>`).join('')}</nav>
 <section id="rl-History" class="rlsec"><h2>History, in depth</h2>${r.sections.map(([t,x])=>`<h3>${h(t)}</h3><p>${h(x)}</p>`).join('')}</section>
 <section id="rl-Beliefs" class="rlsec"><h2>Core beliefs</h2>${list(r.tenets,'rllist')}</section>
 <section id="rl-Practice" class="rlsec"><h2>Practice</h2>${list(r.practices,'rllist')}<h3>Holy days and festivals</h3>${list(r.holidays,'rllist two')}<h3>Holy sites</h3>${list(r.sites,'rllist two')}</section>
 <section id="rl-Scripture" class="rlsec"><h2>Scripture and texts</h2>${canons.length?`<div class="rlcanons">${canons.map(x=>{const p=relCanonProg(x.id);return `<div class="rlcanon ${p.complete?'done':''}"><div><b>${h(x.name)}</b><span class="small">${p.total} items · ${p.complete?'Completed':p.done+' learned'}</span></div><div class="snbkb"><button class="btn alt" onclick="go('canon',{c:'${x.id}',mode:'study'})">Study</button><button class="btn" onclick="go('canon',{c:'${x.id}',mode:'drill'})">Drill</button></div></div>`}).join('')}</div>`:''}
  ${texts.map(t=>textCard(t)).join('')}</section>
 ${tk?`<section id="rl-Branches" class="rlsec"><h2>Branches and how they split</h2>${treeSVG(tk)}<div id="rltd" class="rltd small">Tap a branch for details.</div>${RD.denoms[tk].map(d=>`<details class="rldn"><summary><b>${h(d.name)}</b> <span class="small">${h(d.year)}</span></summary><p><b>Why:</b> ${h(d.why)}</p><p><b>Distinct:</b> ${h(d.distinct)}</p>${d.size?`<p class="small">${h(d.size)}</p>`:''}</details>`).join('')}</section>`:''}
 <section id="rl-Figures" class="rlsec"><h2>Key figures (${figs.length})</h2>${figList(figs)}</section>
 <section id="rl-Timeline" class="rlsec"><h2>Timeline</h2>${evs.length?evList(evs):'<p class="small">See the full timeline in the hub.</p>'}</section>
 <section id="rl-Checkyourself" class="rlsec"><h2>Check yourself</h2><p class="small">These ideas in the Religious Studies map have checks. Pass one to unlock what builds on it; it comes back a day later to be confirmed.</p><div class="rlideas">${ids.map(id=>{const n=MMDATA.rel&&MMDATA.rel.nodes.find(x=>x.id===id);if(!n)return'';const st=ideaState('rel',id);return `<button class="mmchip ${st}" onclick="go('mmnode',{m:'rel',n:'${id}'})">${h(n.t)}<span class="small"> · ${st==='done'?'mastered':st==='learning'?'confirm soon':st==='open'?'ready':'locked: learn earlier ideas first'}</span></button>`}).join('')}</div>${si>=0?`<button class="btn alt" onclick="go('subject',{s:${si}})">Practise the flashcards</button>`:''}</section>`}
const textCard=t=>`<details class="rltext"><summary><b>${h(t.n)}</b> <span class="small">${h(t.g)} · ${h(t.d)}</span></summary><dl><dt>Religion</dt><dd>${h(t.rel)}</dd><dt>Written by</dt><dd>${h(t.a)}</dd><dt>First audience and context</dt><dd>${h(t.au)}</dd><dt>How it was meant to be read</dt><dd>${h(t.r)}</dd><dt>What it contains</dt><dd>${h(t.s)}</dd></dl></details>`;
const figList=figs=>{const eras={};figs.forEach(f=>(eras[f.era]=eras[f.era]||[]).push(f));return Object.entries(eras).map(([e,fs])=>`<h3>${h(e)}</h3><div class="rlfigs">${fs.map(f=>`<div><b>${h(f.n)}</b><span class="small">${h(f.d)} · ${h(f.role)}</span><span>${h(f.w)}</span></div>`).join('')}</div>`).join('')};
const evList=evs=>`<div class="rltl">${evs.slice().sort((a,b)=>a.y-b.y).map(e=>`<div class="rlev" style="--c:${col(Object.keys(COL).find(k=>k.startsWith(e.rel))||'')}"><span class="rly">${h(e.l)}</span><div><b>${h(e.n)}</b><span class="small"> · ${h(e.rel)}</span>${e.w?`<p>${h(e.w)}</p>`:''}</div></div>`).join('')}</div>`;
function timelineHTML(f){const rels=[...new Set(RD.events.map(e=>e.rel))];const evs=RD.events.filter(e=>!f||e.rel===f);
 const eras=[[-9999,0,'Ancient (before 1 CE)'],[0,600,'Late antiquity (1-600)'],[600,1500,'Middle Ages (600-1500)'],[1500,1800,'Early modern (1500-1800)'],[1800,9999,'Modern (1800-today)']];
 return `<div class="rlchips"><button class="${!f?'on':''}" onclick="go('relhub',{tab:'timeline'})">All</button>${rels.map(r=>`<button class="${f===r?'on':''}" onclick="go('relhub',{tab:'timeline',f:'${r.replace(/'/g,"\\'")}'})">${h(r)}</button>`).join('')}</div>`+eras.map(([a,b,l])=>{const xs=evs.filter(e=>e.y>=a&&e.y<b);return xs.length?`<h3 class="rlh3">${l}</h3>${evList(xs)}`:''}).join('')}
function figuresHTML(f,q){const rels=[...new Set(RD.figures.map(x=>x.rel))];const qq=q.toLowerCase();const fs=RD.figures.filter(x=>(!f||x.rel===f)&&(!qq||(x.n+' '+x.role+' '+x.w).toLowerCase().includes(qq)));
 return `<div class="rlchips"><button class="${!f?'on':''}" onclick="go('relhub',{tab:'figures',q:document.getElementById('rlq').value})">All (${RD.figures.length})</button>${rels.map(r=>`<button class="${f===r?'on':''}" onclick="go('relhub',{tab:'figures',f:'${r}',q:document.getElementById('rlq').value})">${h(r)}</button>`).join('')}</div><input id="rlq" class="rlsearch" placeholder="Search figures (e.g. Nicaea, Karbala, Zen)" value="${h(q)}" onkeydown="if(event.key==='Enter')go('relhub',{tab:'figures',f:'${f}',q:this.value})"><p class="small">${fs.length} figures</p>${figList(fs)}`}
function textsHTML(f){const rels=[...new Set(RD.texts.map(t=>t.rel))];const ts=RD.texts.filter(t=>!f||t.rel===f);const B=RD.bible;
 return `<p class="small">Every text with its genre, its author, the people it was first written for and how it was meant to be read. Context changes meaning: poetry is not history, an apocalypse is coded hope for a persecuted community, a letter answers one church's problems.</p><div class="rlchips"><button class="${!f?'on':''}" onclick="go('relhub',{tab:'texts'})">All</button>${rels.map(r=>`<button class="${f===r?'on':''}" onclick="go('relhub',{tab:'texts',f:'${r.replace(/'/g,"\\'")}'})">${h(r)}</button>`).join('')}</div>${ts.map(textCard).join('')}
 ${!f||f.includes('Christianity')||f.includes('Judaism')?`<h3 class="rlh3">Every book of the Bible in context</h3>${[['Old Testament',B.OT],['New Testament',B.NT],['Deuterocanonical books',B.DEUT]].map(([l,bs])=>`<h3>${l}</h3>${bs.map(b=>`<details class="rltext"><summary><b>${h(b.n)}</b> <span class="small">${h(b.sec)} · ${h(b.g)}</span></summary><dl><dt>Author</dt><dd>${h(b.a)}</dd><dt>Date</dt><dd>${h(b.d)}</dd><dt>First audience and context</dt><dd>${h(b.au)}</dd><dt>How it was meant to be read</dt><dd>${h(b.r)}</dd><dt>What it contains</dt><dd>${h(b.s)}</dd></dl></details>`).join('')}`).join('')}`:''}`}
/* ---------- denomination tree (SVG) ---------- */
function treeSVG(k){const ns=RD.denoms[k];const kids={};ns.forEach(n=>{if(n.parent)(kids[n.parent]=kids[n.parent]||[]).push(n)});const root=ns.find(n=>!n.parent);
 const pos={};let leaf=0,maxd=0;(function lay(n,d){maxd=Math.max(maxd,d);const ch=kids[n.id]||[];if(!ch.length){pos[n.id]={x:d,y:leaf++};return}ch.forEach(c=>lay(c,d+1));const ys=ch.map(c=>pos[c.id].y);pos[n.id]={x:d,y:(Math.min(...ys)+Math.max(...ys))/2}})(root,0);
 const W=176,HH=44,GX=200,GY=54,w=(maxd+1)*GX+10,ht=leaf*GY+10,c=col(k);
 const lines=ns.filter(n=>n.parent).map(n=>{const a=pos[n.parent],b=pos[n.id];const x1=a.x*GX+W+5,y1=a.y*GY+HH/2+5,x2=b.x*GX+5,y2=b.y*GY+HH/2+5;return `<path d="M${x1},${y1} C${x1+12},${y1} ${x2-12},${y2} ${x2},${y2}" fill="none" stroke="${c}" stroke-opacity=".45" stroke-width="2"/>`}).join('');
 const boxes=ns.map(n=>{const p=pos[n.id];const nm=n.name.length>26?n.name.slice(0,25)+'…':n.name;return `<g class="rltn" onclick="relTreePick('${k}','${n.id}')" transform="translate(${p.x*GX+5},${p.y*GY+5})"><rect width="${W}" height="${HH}" rx="8" fill="var(--card,#fff)" stroke="${c}" stroke-width="1.5"/><text x="9" y="18" font-size="12.5" font-weight="600" fill="currentColor">${h(nm)}</text><text x="9" y="34" font-size="11" fill="${c}">${h(n.year)}</text></g>`}).join('');
 return `<div class="rltree"><svg width="${w}" height="${ht}" viewBox="0 0 ${w} ${ht}" role="img" aria-label="${h(k)} denominations tree">${lines}${boxes}</svg></div>`}
window.relTreePick=(k,id)=>{const n=RD.denoms[k].find(x=>x.id===id),par=n.parent&&RD.denoms[k].find(x=>x.id===n.parent);const el=document.getElementById('rltd');if(!el)return;
 el.innerHTML=`<b>${h(n.name)}</b> <span class="small">${h(k)} · ${h(n.year)}${par?' · branched from '+h(par.name):''}</span><p><b>Why it split:</b> ${h(n.why)}</p><p><b>What makes it distinct:</b> ${h(n.distinct)}</p>${n.size?`<p class="small">Size today: ${h(n.size)}</p>`:''}`;el.scrollIntoView({behavior:'smooth',block:'nearest'})};
/* ---------- canon: study and drill ---------- */
let DQ=null;
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const bookInfo=n=>{const B=RD.bible;return [...B.OT,...B.NT,...B.DEUT].find(b=>b.n===n)};
function pickTarget(c){const p=cp(c.id),N=c.items.length;const un=[];for(let i=0;i<N;i++)if((p.m[i]||0)<2)un.push(i);
 if(!un.length)return null;if(Math.random()<.18){const ms=[];for(let i=0;i<N;i++)if((p.m[i]||0)>=2)ms.push(i);if(ms.length)return{i:ms[Math.floor(Math.random()*ms.length)],rev:1}}
 const win=un.slice(0,6);let i=win[Math.floor(Math.random()*win.length)];if(DQ&&DQ.last===i&&win.length>1)i=win.find(x=>x!==i);return{i}}
function makeQ(c,t){const N=c.items.length,nm=i=>c.items[i][0],i=t.i;const near=[i-2,i-1,i+1,i+2,i+3,i-3].filter(x=>x>=0&&x<N&&x!==i);
 const opts=(ans,pool)=>{const o=[ans];shuffle(pool).forEach(x=>{if(o.length<4&&!o.includes(x))o.push(x)});while(o.length<Math.min(4,N)){const r=Math.floor(Math.random()*N);if(!o.includes(r))o.push(r)}return shuffle(o)};
 const kinds=[];if(i===0)kinds.push('first');else kinds.push('after','after');if(i<N-1)kinds.push('before');if(N<=40||i<12)kinds.push('num');if(N>=5)kinds.push('ord');
 const k=kinds[Math.floor(Math.random()*kinds.length)];
 if(k==='first')return{k,i,p:`What comes first in the ${c.name.replace(/^The /,'')}?`,o:opts(0,[1,2,3,4].filter(x=>x<N))};
 if(k==='after')return{k,i,p:`What comes right after ${nm(i-1)}?`,o:opts(i,near)};
 if(k==='before')return{k,i,p:`What comes right before ${nm(i+1)}?`,o:opts(i,near.filter(x=>x!==i+1))};
 if(k==='num'){const ns=shuffle([i-1,i+1,i+2,i-2,i+3].filter(x=>x>=0&&x<N)).slice(0,3);return{k,i,p:`What number is ${nm(i)} in the list?`,o:shuffle([i,...ns]),num:1}}
 const s=Math.max(0,Math.min(N-4,i-1));const seq=[s,s+1,s+2,s+3];return{k:'ord',i,p:'Put these in order',seq,sh:shuffle(seq),ans:[]}}
function canonPage(){const c=canonOf(view.c);if(!c){go('relhub',{tab:'scripture'});return}const p=cp(c.id),pr=relCanonProg(c.id),bar=`<div class="tdbar"><div style="width:${pr.done/pr.total*100}%"></div></div>`;
 const head=`<div class="crumb" onclick="go('relhub',{tab:'scripture'})">← Scriptures in order</div><div class="clhd"><div><div class="pkfam">${h(c.rel)}</div><h1>${h(c.name)}</h1>${c.intro?`<p class="small">${h(c.intro)}</p>`:''}<span class="small">${pr.done} of ${pr.total} learned${p.done?' · completed '+new Date(p.done).toLocaleDateString():''}</span>${bar}</div></div>
 <div class="rltabs"><button class="${view.mode==='study'?'on':''}" onclick="go('canon',{c:'${c.id}',mode:'study'})">Study the list</button><button class="${view.mode==='drill'?'on':''}" onclick="go('canon',{c:'${c.id}',mode:'drill'})">Drill until complete</button><button class="${view.mode==='recite'?'on':''}" onclick="relRecite('${c.id}')">Recite the whole list</button></div>`;
 if(view.mode==='study'){let lastSec='';$('#app').innerHTML=head+`<ol class="rlol">${c.items.map(([n,x],i)=>{const sec=(x||'').split('. ')[0];const b=bookInfo(n);const hdr=b&&b.sec!==lastSec?(lastSec=b.sec,`<li class="rlsech">${h(b.sec)}</li>`):'';const m=(p.m[i]||0)>=2;return hdr+`<li class="${m?'ok':''}" ${b?`onclick="this.classList.toggle('open')"`:''}><span class="rln">${i+1}</span><div><b>${h(n)}</b>${x&&!b?`<span class="small">${h(x)}</span>`:''}${b?`<span class="small">${h(b.g)}</span><div class="rlmore"><p><b>Author:</b> ${h(b.a)}</p><p><b>Date:</b> ${h(b.d)}</p><p><b>First audience:</b> ${h(b.au)}</p><p><b>Meant to be read as:</b> ${h(b.r)}</p><p>${h(b.s)}</p></div>`:''}</div></li>`}).join('')}</ol><button class="btn" onclick="go('canon',{c:'${c.id}',mode:'drill'})">Start the drill</button>`;return}
 if(view.mode==='recite'){reciteRender(c,head);return}
 if(!DQ||DQ.c!==c.id||!DQ.q){const t=pickTarget(c);if(!t){p.done=p.done||Date.now();save();$('#app').innerHTML=head+`<div class="rldone"><h2>List complete</h2><p>Every item is learned. Lock it in by reciting the whole list in order, and come back to drill it now and then.</p><div class="snbkb"><button class="btn" onclick="relRecite('${c.id}')">Recite the whole list</button><button class="btn alt" onclick="relReset('${c.id}')">Reset and start over</button></div></div>`;return}
  DQ={c:c.id,q:makeQ(c,t),rev:t.rev,res:null,last:DQ&&DQ.c===c.id?DQ.last:null}}
 const q=DQ.q,nm=i=>c.items[i][0];let body;
 if(q.k==='ord')body=`<div class="mmord">${q.sh.map(k=>{const pos=q.ans.indexOf(k);return `<button class="tkopt ${pos>=0?'sel':''}" ${DQ.res||pos>=0?'disabled':''} onclick="relOrd(${k})">${pos>=0?`<span class="mmon">${pos+1}</span>`:''}${h(nm(k))}</button>`}).join('')}</div>`;
 else body=`<div class="mmopts">${q.o.map(j=>`<button class="tkopt ${DQ.res?(j===q.i?'right':DQ.pick===j?'wrong':''):''}" ${DQ.res?'disabled':''} onclick="relPick(${j})">${q.num?'Number '+(j+1):h(nm(j))}</button>`).join('')}</div>`;
 const ctx=()=>{const a=Math.max(0,q.i-2),b=Math.min(c.items.length-1,q.i+2);let s='';for(let i=a;i<=b;i++)s+=`<span class="${i===q.i?'on':''}">${i+1}. ${h(nm(i))}</span>`;return `<div class="rlctx">${s}</div>`};
 $('#app').innerHTML=head+`<div class="mmcheck"><span class="small">${DQ.rev?'Review of a learned item':'Item '+(q.i+1)+' · '+((p.m[q.i]||0)?'one more right answer to learn it':'new')}</span><div class="mmq"><div class="mmqp">${h(q.p)}</div>${body}
 ${DQ.res?`<div class="mmfb">${DQ.res.ok?'<b>Right.</b>':'<b>Not quite.</b> Here is that stretch of the list:'}${ctx()}${c.items[q.i][1]&&!DQ.res.ok?`<span class="small">${h(nm(q.i))}: ${h(c.items[q.i][1])}</span>`:''}</div>`:''}</div>
 ${DQ.res?`<button class="btn" onclick="relNext()">Next</button>`:''}</div>`}
function answer(ok){const c=canonOf(DQ.c),p=cp(c.id),i=DQ.q.i;DQ.res={ok};if(ok)p.m[i]=(p.m[i]||0)+1;else{p.m[i]=0;if(p.done)delete p.done}P.canonLog=(P.canonLog||0)+1;save();canonPage()}
window.relPick=j=>{if(DQ.res)return;DQ.pick=j;answer(j===DQ.q.i)};
window.relOrd=k=>{const q=DQ.q;q.ans.push(k);if(q.ans.length===q.seq.length){const ok=q.ans.every((v,x)=>v===q.seq[x]);if(ok){const p=cp(DQ.c);q.seq.forEach(i=>{if(i!==q.i&&(p.m[i]||0)<2&&(p.m[i]||0)>0)p.m[i]++})}answer(ok)}else canonPage()};
window.relNext=()=>{DQ.last=DQ.q.i;DQ.q=null;DQ.res=null;canonPage()};
window.relReset=id=>{if(!confirm('Reset your progress on this list?'))return;P.canon[id]={m:{}};save();DQ=null;go('canon',{c:id,mode:'drill'})};
/* recite: tap the whole list in order, 8 at a time */
let RC=null;
window.relRecite=id=>{RC={id,pos:0,err:0,chunk:null};go('canon',{c:id,mode:'recite'})};
function reciteRender(c,head){if(!RC||RC.id!==c.id)RC={id:c.id,pos:0,err:0};const N=c.items.length;
 if(RC.pos>=N){const p=cp(c.id);p.rec=Date.now();p.recErr=RC.err;if(!RC.err){p.done=p.done||Date.now();for(let i=0;i<N;i++)p.m[i]=Math.max(p.m[i]||0,2)}save();
  $('#app').innerHTML=head+`<div class="rldone"><h2>${RC.err?'Recited, with '+RC.err+' slip'+(RC.err>1?'s':''):'Perfect recital'}</h2><p>${RC.err?'Drill the items you slipped on, then try again.':'You can recite all '+N+' in order.'}</p><div class="snbkb"><button class="btn" onclick="relRecite('${c.id}')">Recite again</button><button class="btn alt" onclick="go('canon',{c:'${c.id}',mode:'drill'})">Back to drill</button></div></div>`;return}
 if(!RC.chunk||RC.chunk.end<=RC.pos){const end=Math.min(N,RC.pos+8);const idx=[];for(let i=RC.pos;i<end;i++)idx.push(i);const extra=[];for(let i=end;i<Math.min(N,end+2);i++)extra.push(i);RC.chunk={end,sh:shuffle([...idx,...extra])}}
 $('#app').innerHTML=head+`<div class="mmcheck"><span class="small">${RC.pos} of ${N} recited · tap the next item</span><div class="rlrec">${c.items.slice(Math.max(0,RC.pos-3),RC.pos).map(([n],k)=>`<span>${Math.max(0,RC.pos-3)+k+1}. ${h(n)}</span>`).join('')}<span class="on">${RC.pos+1}. ?</span></div><div class="mmopts">${RC.chunk.sh.filter(i=>i>=RC.pos).map(i=>`<button class="tkopt" onclick="relRecTap(${i})">${h(c.items[i][0])}</button>`).join('')}</div>${RC.err?`<span class="small">${RC.err} slip${RC.err>1?'s':''} so far</span>`:''}</div>`}
window.relRecTap=i=>{const c=canonOf(RC.id);if(i===RC.pos){RC.pos++}else{RC.err++;const p=cp(c.id);p.m[RC.pos]=0;save();toast('Next is '+c.items[RC.pos][0]);RC.pos++}canonPage()};
/* ---------- routes and decoration ---------- */
const _rr=rerender;rerender=function(f){if(KB.length){if(view.name==='relhub')return hub();if(view.name==='relr')return relPage();if(view.name==='canon')return canonPage()}return _rr(f)};
window.relHub=t=>go('relhub',{tab:t||'religions'});
function deco(){if(typeof view==='undefined')return;const app=document.getElementById('app');if(!app)return;
 if(view.name==='subject'&&KB[view.s]&&KB[view.s].name==='Religious Studies'&&!app.querySelector('.rlban'))app.insertAdjacentHTML('afterbegin',`<div class="rlban"><b>Religious Studies hub</b><span class="small">Religions in depth, scriptures in order, denomination trees, timeline and figures.</span><button class="btn" onclick="relHub()">Open the hub</button></div>`);
 if(view.name==='mindmap'&&view.m==='rel'&&!app.querySelector('.rlban')){const h2=app.querySelector('.mmprog')||app.querySelector('h1');if(h2)h2.insertAdjacentHTML('afterend',`<div class="rlban"><b>Go deeper</b><span class="small">Read each religion in depth, drill scripture lists in order, explore denomination trees.</span><button class="btn" onclick="relHub()">Religious Studies hub</button></div>`)}}
new MutationObserver(()=>{clearTimeout(window.__rlsT);window.__rlsT=setTimeout(deco,110)}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
})();
