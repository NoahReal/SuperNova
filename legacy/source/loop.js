(function(){
/* ===== One loop: Learn = maps, Review = everything due, Explore = subjects and extras; evidence on Profile ===== */
try{if(typeof TABS!=='undefined'){const c=TABS.find(t=>t[0]==='compete');if(c){c[1]='Library';c[2]='book'}}}catch(e){}
const relabel=()=>{document.querySelectorAll('button,a').forEach(b=>{if(b.closest('#app'))return;b.childNodes.forEach(n=>{if(n.nodeType===3&&/^(Compete|Explore)$/.test(n.textContent.trim()))n.textContent=n.textContent.replace(/Compete|Explore/,'Library')});b.querySelectorAll('span,small,b').forEach(sp=>{if(sp.childElementCount===0&&/^(Compete|Explore)$/.test(sp.textContent.trim()))sp.textContent='Library'})})};
setTimeout(relabel,0);setTimeout(relabel,800);new MutationObserver(()=>{clearTimeout(window.__rlT);window.__rlT=setTimeout(relabel,60)}).observe(document.body,{childList:true,subtree:true});
window.snReviewAll=()=>{const d=window.spDueIdeas?spDueIdeas():[];if(d.length){go('mmnode',{m:d[0][0],n:d[0][1].id});return}if(typeof dueCards==='function'&&dueCards().length){startDue();return}toast('Nothing is due right now. Learn a new idea instead.');go('home')};
window.snExplore=()=>{if(typeof SN_LIB!=='undefined'){go('library');return}go('home');setTimeout(()=>{const e=document.getElementById('pfind')||document.querySelector('.ptabs');if(e)e.scrollIntoView({behavior:'smooth',block:'start'})},120)};
const _ta=tabAct;tabAct=function(k){if(k==='learn')return go('mindmaps');if(k==='review')return snReviewAll();if(k==='compete')return snExplore();return _ta.apply(this,arguments)};
/* evidence */
function stats(){let passed=0,mastered=0,first=0,rv=0,rvp=0,att=0;Object.keys(MMDATA).forEach(m=>{const p=(P.mm||{})[m]||{};Object.values(p).forEach(r=>{if(!r)return;if(r.p1||r.ok)passed++;if(r.ok)mastered++;if(r.first)first++;rv+=r.rv||0;rvp+=r.rvp||0;att+=r.tries||0})});return{passed,mastered,first,rv,rvp,att}}
window.snStats=stats;
const pct=(a,b)=>b?Math.round(a/b*100)+'%':'–';
function panel(){const s=stats();return `<div class="snev"><b>Is it working?</b><span class="small">Real measures of what you remember, from your checks and reviews.</span><div class="snevg">
 <div><b>${s.mastered}</b><span>mastered: confirmed on two different days</span></div>
 <div><b>${s.passed}</b><span>passed at least once</span></div>
 <div><b>${pct(s.first,s.passed)}</b><span>passed on the first try</span></div>
 <div><b>${pct(s.rvp,s.rv)}</b><span>of reviews passed${s.rv?` (${s.rvp} of ${s.rv})`:''}: how much sticks over time</span></div></div>
 <span class="small">${s.rv<5?'Retention shows once you have done a few reviews. Aim for 80% or more.':s.rvp/s.rv>=.8?'Above 80%: what you master is sticking.':'Under 80%: practise the cards for an idea before its review, and do reviews when they are due.'}</span></div>`}
function deco(){if(typeof view==='undefined')return;const app=document.getElementById('app');if(!app)return;if(view.name==='profile'&&!app.querySelector('.snev')){const h=app.querySelector('h1');if(h)h.insertAdjacentHTML('afterend',panel());else app.insertAdjacentHTML('afterbegin',panel())}
 if(view.name==='home'){const sum=app.querySelector('.snmore summary');if(sum&&!app.querySelector('.snmore .snplay')){sum.insertAdjacentHTML('afterend','<div class="snplay"><button class="btn alt" onclick="competeHub()">Competitions and challenges</button></div>')}}}
new MutationObserver(()=>{clearTimeout(window.__lpT);window.__lpT=setTimeout(deco,70)}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
})();
