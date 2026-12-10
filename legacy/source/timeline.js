(function(){
/* ===== Phase 2a: timelines built from dated cards ===== */
const YR=/\b(\d{1,4})\s?(BCE|BC)\b|\b(1[0-9]{3}|20[0-2][0-9])\b/;
const fld=(c,re)=>(c.f||[]).filter(x=>re.test(x[0])).map(x=>x[1]).join(' ');
function yearOfCard(c){const srcs=[cleanT(c.t),fld(c,/^(year|date|dates|when|founded|period|era|reign|term|in office|born)/i),fld(c,/^answer$/i),fld(c,/^description$/i)];
 for(let i=0;i<srcs.length;i++){const s=srcs[i];if(!s)continue;const rg=s.match(/\b(\d{1,4})\s?(?:–|-|to)\s?(\d{1,4})\s?(BCE|BC)\b/);const m=s.match(YR);
  if(rg&&(!m||s.indexOf(rg[0])<=m.index))return{y:-(+rg[1]),ctx:s};
  if(m){if(m[1])return{y:-(+m[1]),ctx:s};const y=+m[3];const after=s.slice(m.index,m.index+16);if(/^\d{4}\s?(BCE|BC)/.test(after))return{y:-y,ctx:s};if(i>0&&y<1100)continue;if(/^\d{4}\s?(times|people|km|miles|metres|meters|feet|tons|units|words|%)/i.test(after))continue;return{y,ctx:s}}}return null}
const fmt=y=>y<0?`${-y} BC`:String(y);
const detail=c=>{const d=fld(c,/^(description|answer)$/i)||c.answer||'';return d.length>260?d.slice(0,257)+'…':d};
const cache={};
const LIFE=(c,d,r)=>{const m=r.ctx.match(/\b(\d{3,4})\s?[–-]\s?(\d{3,4})\b/);const per=(c.f||[]).some(x=>/^(role|born|nationality|field|known for)/i.test(x[0]))||/figure|biograph|people|thinker|scientist|philosoph|writer|artist|composer|leader/i.test(d.name);return per&&((m&&+m[2]-+m[1]>=25)||/^born/i.test(r.ctx))};
function events(s){if(cache[s.id])return cache[s.id];let ev=[];s.decks.forEach((d,di)=>d.cards.forEach((c,ci)=>{const r=yearOfCard(c);if(r)ev.push({y:r.y,t:cleanT(c.t),d:detail(c),deck:d.name,di,ci,life:LIFE(c,d,r)})}));
 const key=t=>t.toLowerCase().replace(/\(.*?\)|[^a-z0-9 ]/g,'').trim();const hasEvent=new Set(ev.filter(e=>!e.life).map(e=>key(e.t)));
 ev=ev.filter(e=>!(e.life&&hasEvent.has(key(e.t))));const seen={};ev=ev.filter(e=>{const k=key(e.t)+'|'+e.y;if(seen[k]){seen[k].deck+=', '+e.deck;return false}seen[k]=e;return true});
 ev.sort((a,b)=>a.y-b.y||a.life-b.life);return cache[s.id]=ev}
window.tlEvents=events;window.tlYearOf=yearOfCard;
const ELIG=s=>{const m=typeof PK_SUB!=='undefined'&&PK_SUB[s.name];if(m&&(m[0]==='Sports'||m[0]==='Geography & World'))return false;return events(s).length>=12};
window.tlEligible=ELIG;
function eras(ev){const n=Math.min(6,Math.max(2,Math.round(ev.length/14)));const out=[];for(let i=0;i<n;i++){const a=ev[Math.floor(i*ev.length/n)],b=ev[Math.min(ev.length-1,Math.floor((i+1)*ev.length/n)-1)];out.push([a.y,b.y])}return out}
let TL=null;
function overview(ev,sel){const W=900,H=70,lo=ev[0].y,hi=ev[ev.length-1].y,span=Math.max(1,hi-lo);
 const sx=y=>14+(y-lo)/span*(W-28);
 const bins=new Array(60).fill(0);ev.forEach(e=>bins[Math.min(59,Math.floor((e.y-lo)/span*60))]++);const mx=Math.max(...bins);
 let g=bins.map((b,i)=>b?`<rect x="${14+i*(W-28)/60}" y="${44-b/mx*34}" width="${(W-28)/60-1.5}" height="${b/mx*34}" rx="1.5" fill="var(--fam,#7c3aed)" opacity=".55"/>`:'').join('');
 if(sel)g=`<rect x="${sx(sel[0])-3}" y="4" width="${Math.max(6,sx(sel[1])-sx(sel[0])+6)}" height="44" rx="6" fill="var(--fam,#7c3aed)" opacity=".14"/>`+g;
 g+=`<line x1="14" y1="46" x2="${W-14}" y2="46" stroke="currentColor" opacity=".3"/><text x="14" y="64" font-size="12" fill="currentColor" opacity=".7">${fmt(lo)}</text><text x="${W-14}" y="64" font-size="12" text-anchor="end" fill="currentColor" opacity=".7">${fmt(hi)}</text>`;
 return `<svg viewBox="0 0 ${W} ${H}" class="tlov">${g}</svg>`}
function tlPage(){const s=KB[view.s];if(!s)return go('home');const ev=events(s);if(!ev.length)return go('subject',{s:s.id});
 if(!TL||TL.sid!==s.id)TL={sid:s.id,era:-1,open:-1,q:null,score:[0,0]};
 const E=eras(ev),sel=TL.era>=0?E[TL.era]:null,shown=sel?ev.filter(e=>e.y>=sel[0]&&e.y<=sel[1]):ev;
 const grp=[];shown.forEach(e=>{const g=grp[grp.length-1];if(g&&g.y===e.y)g.ev.push(e);else grp.push({y:e.y,ev:[e]})});
 let last=null,rows='';grp.forEach((g,i)=>{const gap=last!==null&&g.y-last;const big=gap&&gap>Math.max(25,(ev[ev.length-1].y-ev[0].y)/12);
  if(big)rows+=`<div class="tlgap">${gap.toLocaleString()} years later</div>`;last=g.y;
  const ks=g.ev.map(e=>ev.indexOf(e)),hl=TL.q&&(ks.includes(TL.q.a)||ks.includes(TL.q.b)),on=ks.includes(TL.open);
  rows+=`<div class="tlrow ${i%2?'r':'l'} ${on?'open':''} ${hl?'hl':''}"><div class="tly">${fmt(g.y)}</div><div class="tldot"></div><div class="tlbox">${g.ev.map((e,j)=>{const k=ks[j],o=TL.open===k;return `<div class="tli ${o?'on':''}" onclick="tlOpen(${k})"><b>${e.life?'<span class="tlborn">Born</span> ':''}${esc(e.t)}</b><span class="tldk">${esc(e.deck)}</span>${o&&e.d?`<p>${esc(e.d)}</p><button class="btn alt" onclick="event.stopPropagation();go('lesson',{s:${s.id},d:${e.di},p:${Math.floor(e.ci/PER)}})">Read this topic</button>`:''}</div>`}).join('')}</div></div>`});
 const q=TL.q;let quiz='';
 if(q){const A=ev[q.a],B=ev[q.b];quiz=`<div class="tlq"><b>Which came first?</b><div class="tlqo">${[q.a,q.b].map(k=>`<button class="tkopt ${q.pick===k?(q.ok?'right':'wrong'):''} ${q.pick!=null&&k===(A.y<=B.y?q.a:q.b)?'right':''}" ${q.pick!=null?'disabled':''} onclick="tlPick(${k})">${esc(ev[k].t)}</button>`).join('')}</div>${q.pick!=null?`<p>${q.ok?'Correct.':'Not quite.'} ${esc(A.t)}: <b>${fmt(A.y)}</b>. ${esc(B.t)}: <b>${fmt(B.y)}</b>. ${Math.abs(A.y-B.y)} years apart. Both are highlighted on the timeline.</p><button class="btn" onclick="tlQuiz()">Next pair</button>`:''}<span class="small">Score ${TL.score[0]} / ${TL.score[1]}</span></div>`}
 $('#app').innerHTML=`<div class="crumb" onclick="go('subject',{s:${s.id}})">← ${esc(s.name)}</div>
 <div class="clhd"><div><div class="pkfam">Timeline · ${ev.length} dated topics</div><h1>${esc(s.name)} through time</h1></div><button class="btn" onclick="tlQuiz()">${q?'New pair':'Quiz me: which came first?'}</button></div>
 ${quiz}
 <div class="tlovw">${overview(ev,sel)}<div class="tlera"><button class="${TL.era<0?'on':''}" onclick="tlEra(-1)">All</button>${E.map((r,i)=>`<button class="${TL.era===i?'on':''}" onclick="tlEra(${i})">${fmt(r[0])} – ${fmt(r[1])}</button>`).join('')}</div></div>
 <p class="small">Click any event to see what happened. Gaps of many years are marked so you can feel the distance between events.</p>
 <div class="tlwrap"><div class="tlline"></div>${rows}</div>`;
 if(window.kqFamDecorate)kqFamDecorate()}
window.tlOpen=k=>{TL.open=TL.open===k?-1:k;tlPage()};
window.tlEra=i=>{TL.era=i;TL.open=-1;tlPage();window.scrollTo(0,0)};
window.tlQuiz=()=>{const ev=events(KB[view.s]);let a,b,n=0;do{a=Math.floor(Math.random()*ev.length);b=Math.floor(Math.random()*ev.length);n++}while((a===b||ev[a].y===ev[b].y||ev[a].t===ev[b].t||ev[a].life||ev[b].life)&&n<80);TL.q={a,b,pick:null};TL.era=-1;tlPage();window.scrollTo(0,0)};
window.tlPick=k=>{const ev=events(KB[view.s]),q=TL.q,first=ev[q.a].y<=ev[q.b].y?q.a:q.b;q.pick=k;q.ok=k===first;TL.score[1]++;if(q.ok)TL.score[0]++;TL.open=-1;tlPage();setTimeout(()=>{const el=document.querySelector('.tlrow.hl');if(el)el.scrollIntoView({block:'center',behavior:'smooth'})},50)};
const _rr=rerender;rerender=function(f){if(KB.length&&view.name==='timeline')return tlPage();return _rr(f)};
/* entry point on subject page */
const _sub=subject;subject=function(){const r=_sub.apply(this,arguments);try{const s=KB[view.s];if(s&&ELIG(s)&&!document.querySelector('.tlent')){const ev=events(s);const a=document.querySelector('.vzgalw')||document.querySelector('.pkpanel')||document.querySelector('.shead');
 const h=`<div class="tlent" onclick="go('timeline',{s:${s.id}})"><div><b>Timeline</b><span class="small">${ev.length} events from ${fmt(ev[0].y)} to ${fmt(ev[ev.length-1].y)}. See how they connect, then test yourself on what came first.</span></div>${overview(ev)}</div>`;if(a)a.insertAdjacentHTML('afterend',h)}}catch(e){}return r};
})();
