(function(){
/* ===== Maps as the spine: cards attached to ideas, deeper deck ideas, spaced review, Today ===== */
const STOP=new Set('the a an and of to in on for with from by at as is are be its it this that what how why who when which into your you or vs versus basics basic intro introduction essentials concepts fundamentals pre course deck part extra depth more key core general'.split(' '));
const toks=t=>String(t||'').toLowerCase().replace(/[^a-z0-9 ]+/g,' ').split(/\s+/).filter(w=>w.length>2&&!STOP.has(w)).map(w=>w.replace(/(ies)$/,'y').replace(/([^s])s$/,'$1'));
const famSubjects=f=>KB.filter(s=>typeof PK_SUB!=='undefined'&&PK_SUB[s.name]&&PK_SUB[s.name][0]===f);
const fld=(c,re)=>{const x=(c.f||[]).find(q=>re.test(q[0])&&typeof q[1]==='string');return x?x[1]:''};
const clueOf=c=>{const t=cleanT(c.t);for(const x of (c.f||[])){if(typeof x[1]!=='string')continue;const v=x[1].trim();if(v.length<12||v.length>170)continue;if(/^(year|date|dates|era|region|party|term)/i.test(x[0]))continue;const words=t.split(/\s+/).filter(w=>w.length>3);let out=v;words.forEach(w=>{out=out.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi'),'___')});return out}return ''};
const answerOf=c=>{const a=fld(c,/^(answer|core idea|description|definition|meaning|key facts|why it matters|what it is)/i)||((c.f||[]).find(x=>typeof x[1]==='string')||[])[1]||'';return a.length>140?a.slice(0,137)+'…':a};
let BUILT=false;window.SPINE={cards:{},rev:{},sets:{}};
function build(){if(BUILT||!KB.length||!window.MMDATA)return;BUILT=true;const t0=performance.now();
 Object.keys(MMDATA).forEach(m=>{const D=MMDATA[m];const subs=famSubjects(D.fam);
  D.nodes.forEach(n=>(n.links||[]).forEach(l=>{const s=KB.find(x=>x.name===l);if(s&&!subs.includes(s))subs.push(s)}));
  const base=D.nodes.filter(n=>!n.deck);
  const ntok=base.map(n=>({n,title:new Set(toks(n.t)),body:new Set(toks(n.why+' '+n.basic))}));
  /* deck ideas: go deeper */
  const cand=[];subs.forEach(s=>s.decks.forEach((d,di)=>{if(d.cards.length<5)return;const dt=toks(d.name+' '+s.name);let best=null,bs=0;ntok.forEach(o=>{let sc=0;dt.forEach(w=>{if(o.title.has(w))sc+=3;else if(o.body.has(w))sc+=1});if((o.n.links||[]).includes(s.name))sc+=1.5;if(sc>bs){bs=sc;best=o.n}});if(best&&bs>=2.5)cand.push({s,d,di,parent:best,sc:bs});else{const ln=base.find(n=>(n.links||[]).includes(s.name));if(ln)cand.push({s,d,di,parent:ln,sc:1})}}));
  cand.sort((a,b)=>b.sc-a.sc);const perParent={};const seenName={};
  cand.forEach(c=>{if((perParent[c.parent.id]||0)>=6)return;const nm=c.d.name.toLowerCase();if(seenName[nm])return;seenName[nm]=1;
   const usable=c.d.cards.filter(x=>clueOf(x));if(usable.length<4)return;perParent[c.parent.id]=(perParent[c.parent.id]||0)+1;
   const key=m+'.'+c.parent.id;(SPINE.sets[key]=SPINE.sets[key]||[]).push({sid:c.s.id,di:c.di,name:c.d.name,sub:c.s.name,n:c.d.cards.length})});
  /* attach cards to every idea */
  const allCards=[];subs.forEach(s=>s.decks.forEach((d,di)=>d.cards.forEach(c=>allCards.push([s,d,di,c,new Set(toks(cleanT(c.t))),new Set(toks(d.name))]))));
  D.nodes.forEach(n=>{const key=m+'.'+n.id;let list=[];
   {const nt=toks(n.t);if(!nt.length)return;const sc=[];allCards.forEach(([s,d,di,c,ct,dt])=>{let k=0,dm=0;nt.forEach(w=>{if(ct.has(w)){k+=3;dm++}else if(dt.has(w))k+=1});if(dm>=Math.min(2,nt.length)||(ct.has(nt[0])&&nt.length<=3))sc.push([k+(dm>=2?2:0),c])});sc.sort((a,b)=>b[0]-a[0]);list=sc.slice(0,16).map(x=>x[1])}
   const seen=new Set();list=list.filter(c=>{const k=cleanT(c.t).toLowerCase();if(seen.has(k))return false;seen.add(k);return true});
   SPINE.cards[key]=list;list.forEach(c=>{if(!SPINE.rev[c.id])SPINE.rev[c.id]=[m,n.id]})})});
 if(window.mmResetLayout)mmResetLayout();
 window.__spineMs=Math.round(performance.now()-t0)}
window.spineBuild=build;
window.spClue=clueOf;window.spAnswer=answerOf;
const goodClue=c=>{const x=clueOf(c);if(!x)return false;const w=x.split(/\s+/),bl=w.filter(t=>/___/.test(t)).length;return w.length-bl>=5&&bl/w.length<=.3};window.spGoodClue=goodClue;
window.spCardQs=(m,id,k)=>{build();const all=SPINE.cards[m+'.'+id]||[],list=all.filter(goodClue);if(list.length<2)return[];const pool=list.slice().sort(()=>Math.random()-.5).slice(0,k);
 return pool.map(q=>{const t=cleanT(q.t);let wrong=all.filter(x=>x!==q).map(x=>cleanT(x.t));if(wrong.length<3)wrong=wrong.concat(q.d.cards.filter(x=>x!==q).map(x=>cleanT(x.t)));const nb=x=>x.replace(/\s*\(.*?\)\s*/g,'').trim().toLowerCase();wrong=wrong.filter((v,i,a)=>a.findIndex(w=>nb(w)===nb(v))===i&&nb(v)!==nb(t)).sort(()=>Math.random()-.5).slice(0,3);if(wrong.length<2)return null;
  return{kind:'mc',p:`Which one fits this description? "${clueOf(q)}"`,opts:[[t,true],...wrong.map(w=>[w,false])].sort(()=>Math.random()-.5),why:answerOf(q)}}).filter(Boolean)};

const _rr=rerender;rerender=function(f){if(KB.length&&!BUILT)build();return _rr(f)};
/* ---------- cards on idea pages ---------- */
function cardsBlock(){const key=view.m+'.'+view.n,list=SPINE.cards[key]||[],sets=SPINE.sets[key]||[];if(!list.length&&!sets.length)return'';
 return `<div class="spcards">${list.length?`<div class="sph"><b>Practise this idea</b><span class="small">${list.length} card${list.length>1?'s':''} from your subjects. Practising them counts toward your card reviews.</span><button class="btn" onclick="spPractise()">Practise these cards</button></div><div id="sppractice"></div><div class="spgrid">${list.map(c=>{const s=KB[c.d.s];return `<button class="spcard" onclick="this.classList.toggle('open')"><span class="spt">${esc(cleanT(c.t))}</span><span class="spa">${esc(answerOf(c)||'Open the deck to study this card.')}</span><span class="sps">${esc(s?s.name:'')}</span></button>`}).join('')}</div>`:''}
 ${sets.length?`<div class="sph" style="margin-top:14px"><b>Practice sets</b><span class="small">Whole decks that put this idea to work.</span></div><div class="spsets">${sets.map(x=>`<button onclick="go('flash',{s:${x.sid},d:${x.di}})"><b>${esc(x.name)}</b><span class="small">${esc(x.sub)} · ${x.n} cards</span></button>`).join('')}</div>`:''}</div>`}
let PR=null;
window.spPractise=()=>{const list=(SPINE.cards[view.m+'.'+view.n]||[]).slice().sort(()=>Math.random()-.5).slice(0,10);if(!list.length)return;PR={list,i:0,show:false,ok:0};prRender()};
function prRender(){const el=document.getElementById('sppractice');if(!el||!PR)return;if(PR.i>=PR.list.length){el.innerHTML=`<div class="sppr"><b>Practice done: ${PR.ok} of ${PR.list.length} known.</b> <span class="small">${PR.ok===PR.list.length?'You are ready for the check below.':'The ones you missed come back in your card reviews.'}</span> <button class="btn alt" onclick="spPractise()">Practise again</button></div>`;PR=null;return}
 const c=PR.list[PR.i],cl=clueOf(c);el.innerHTML=`<div class="sppr"><span class="small">Card ${PR.i+1} of ${PR.list.length}</span><div class="sppq">${cl?`<span class="small">Which idea is this?</span><br>${esc(cl)}`:`What do you know about <b>${esc(cleanT(c.t))}</b>?`}</div>${PR.show?`<div class="sppa"><b>${esc(cleanT(c.t))}</b>${answerOf(c)&&answerOf(c)!==cl&&!cl.includes(answerOf(c).slice(0,30))?'<br>'+esc(answerOf(c)):''}</div><div class="sppb"><button class="btn" onclick="spGrade(true)">I knew it</button><button class="btn alt" onclick="spGrade(false)">I did not</button></div>`:`<button class="btn" onclick="spShow()">Show the answer</button>`}</div>`}
window.spShow=()=>{if(PR){PR.show=true;prRender()}};
window.spGrade=ok=>{if(!PR)return;const c=PR.list[PR.i];try{const before=P.lv[c.id]||0;P.seen[c.id]=1;if(ok){P.lv[c.id]=Math.min(IV.length-1,before+1);P.due[c.id]=Date.now()+IV[P.lv[c.id]];PR.ok++;addXP(5)}else{P.lv[c.id]=Math.min(before,1);P.due[c.id]=Date.now()}save()}catch(e){}PR.i++;PR.show=false;prRender()};
function decorate(){if(typeof view==='undefined')return;
 if(view.name==='mmnode'&&!document.querySelector('.spcards')){const a=document.querySelector('.mmcheck,.mmlockbox');if(a){const h=cardsBlock();if(h)a.insertAdjacentHTML('beforebegin',h)}}
 if(view.name==='lesson'){const s=KB[view.s],d=s&&s.decks[view.d];if(!d)return;document.querySelectorAll('.lesson-item').forEach(el=>{if(el.querySelector('.sppart'))return;const h=el.querySelector('h3,h4,b');if(!h)return;const c=d.cards.find(x=>cleanT(x.t)===h.textContent.trim());if(!c)return;const r=SPINE.rev[c.id];if(!r||!MMDATA[r[0]])return;const n=MMDATA[r[0]].nodes.find(x=>x.id===r[1]);if(!n)return;const why=n;
  el.insertAdjacentHTML('beforeend',`<div class="sppart" onclick="go('mmnode',{m:'${r[0]}',n:'${n.id}'})"><b>Why it matters:</b> ${esc((why.why||'').split('. ')[0])}. <span>Part of ${esc(MMDATA[r[0]].name)} → ${esc(n.t)}</span></div>`)})}}
new MutationObserver(()=>{clearTimeout(window.__spT);window.__spT=setTimeout(decorate,40)}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
/* ---------- Today ---------- */
const prog=m=>(window.mmProg?mmProg(m):{});
function dueIdeas(){const now=Date.now(),o=[];Object.keys(MMDATA).forEach(m=>{const p=prog(m);MMDATA[m].nodes.forEach(n=>{const r=p[n.id];if(r&&((r.ok&&r.next&&r.next<=now)||(!r.ok&&r.p1&&now-r.p1>=20*36e5)))o.push([m,n])})});return o}
function focusMap(){try{const f=localStorage.getItem('sn-focus');if(f&&MMDATA[f])return f}catch(e){}let best='math',bd=-1;Object.keys(MMDATA).forEach(m=>{const p=prog(m),d=Object.values(p).filter(r=>r.ok).length;if(d>bd){bd=d;best=m}});return best}
function nextIdea(m){const D=MMDATA[m];return D.nodes.find(n=>window.mmState(m,n)==='open')}
window.spFocus=m=>{try{localStorage.setItem('sn-focus',m)}catch(e){}go('home')};
window.spReviewIdeas=()=>{const d=dueIdeas();if(!d.length){toast('No ideas due right now');return}go('mmnode',{m:d[0][0],n:d[0][1].id})};
function todayHTML(){build();const m=focusMap(),D=MMDATA[m],nx=nextIdea(m),di=dueIdeas(),dc=typeof dueCards==='function'?dueCards().length:0;
 let tot=0,done=0;Object.keys(MMDATA).forEach(k=>{const p=prog(k);MMDATA[k].nodes.forEach(n=>{tot++;if(p[n.id]&&p[n.id].ok)done++})});
 const md=D.nodes.filter(n=>prog(m)[n.id]&&prog(m)[n.id].ok).length,col=window.FAM&&FAM[D.fam]?FAM[D.fam][0]:'#7c3aed';
 return `<section class="today" style="--fam:${col}"><div class="tdh"><div><div class="pkfam">Your next step</div><h1>${P.streak?`Day ${P.streak} streak. `:''}Pick up where you left off.</h1></div></div>
 <div class="tdgrid">
  <div class="tdcard main" onclick="${nx?`go('mmnode',{m:'${m}',n:'${nx.id}'})`:`go('mindmap',{m:'${m}'})`}"><span class="tdl">Continue learning · ${esc(D.name)}</span><b>${nx?esc(nx.t):'Map complete'}</b><span class="small">${nx?esc((nx.why||'').split('. ')[0])+'.':'Every idea in this map is mastered. Pick another map below.'}</span><div class="tdbar"><div style="width:${md/D.nodes.length*100}%"></div></div><span class="small">${md} of ${D.nodes.length} ideas mastered in this map</span><button class="btn">${nx?'Start this idea':'Open the map'}</button></div>
  <div class="tdcard" onclick="spReviewIdeas()"><span class="tdl">Ideas to review</span><b class="tdn">${di.length}</b><span class="small">${di.length?'Confirm ideas you passed yesterday and review mastered ones before they fade.':'Nothing due. Ideas you pass come back here to be confirmed and reviewed.'}</span></div>
  <div class="tdcard" onclick="startDue()"><span class="tdl">Cards due</span><b class="tdn">${dc}</b><span class="small">${dc?'Quick spaced review of cards you have studied.':'No cards due. Study a deck to start reviews.'}</span></div>
  <div class="tdcard" onclick="go('mindmaps')"><span class="tdl">Your map of everything</span><b class="tdn">${done}<small> / ${tot}</small></b><span class="small">ideas mastered across all ${Object.keys(MMDATA).length} maps. Tap to see how they connect.</span></div>
 </div>
 <div class="tdfocus"><span class="small">Focus map:</span>${Object.keys(MMDATA).map(k=>`<button class="${k===m?'on':''}" onclick="spFocus('${k}')">${esc(MMDATA[k].name.split(/[,&]/)[0].trim())}</button>`).join('')}</div></section>`}
const _home=home;home=function(){const r=_home.apply(this,arguments);try{const app=document.getElementById('app');if(app&&!app.querySelector('.today'))app.insertAdjacentHTML('afterbegin',todayHTML())}catch(e){console.error(e)}return r};
window.spDueIdeas=dueIdeas;window.spNextIdea=nextIdea;
})();
