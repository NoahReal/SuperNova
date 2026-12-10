(function(){
/* ===== Make the site easier to understand: a simpler home, a how-it-works guide and a one-line explanation on every page ===== */
const seen=k=>{try{return localStorage.getItem('sn-g-'+k)==='1'}catch(e){return false}};
const mark=k=>{try{localStorage.setItem('sn-g-'+k,'1')}catch(e){}};
window.snGuideHide=k=>{mark(k);const el=document.querySelector(`[data-g="${k}"]`);if(el)el.remove()};
window.snGuideReset=()=>{Object.keys(localStorage).filter(k=>k.startsWith('sn-g-')).forEach(k=>localStorage.removeItem(k));go('home')};
const HOW=`<section class="snhow" data-g="how"><div class="snhowh"><b>How Supernova works</b><button class="snx" onclick="snGuideHide('how')">Got it, hide this</button></div>
<div class="snsteps"><div><span>1</span><b>Pick a map</b><p>Each subject area is a map of ideas. Every idea is built on the ones before it, so you always know why you are learning it.</p></div>
<div><span>2</span><b>Learn, practise, prove</b><p>Read the idea, practise its cards, then pass a check that includes explaining it in your own words. Passing unlocks the next ideas.</p></div>
<div><span>3</span><b>Confirm tomorrow, review later</b><p>An idea is mastered when you pass it again a day later. After that it returns on a growing schedule. Review always shows what is due.</p></div></div>
<p class="small">The cards, courses, games and 130 subjects are all still here below. They feed into the maps, so you can study any of them whenever you like.</p></section>`;
const PAGE={
 mindmaps:'All 16 maps and how they connect. Tap a subject circle or card to open its map.',
 mindmap:'One subject\'s ideas. Start at the top: green ideas are mastered, outlined ones are ready, dashed ones unlock when you master what they are built on.',
 mmnode:'One idea. Read why it matters, try the picture, practise its cards, then pass the check. Pass again a day later to master it.',
 subject:'A subject\'s home. Read or flip its decks, see its timeline and visual explainers, and work through its pass requirements.',
 lesson:'Reading mode. Each card is shown in full, with a link to the map idea it belongs to.',
 flash:'Flashcards. Try to recall the answer, tap to flip, then rate how well you knew it so reviews are scheduled.',
 timeline:'The subject\'s events in time order. Tap an event for details, or quiz yourself on which came first.',
 project:'A guided project. Learn one step at a time and apply it to a realistic problem; wrong answers show you where you went off.',
 task:'An applied task: use what you learned on new examples. Pass it to complete this subject\'s applied requirement.',
 codelab:'Code Lab: write real code to make the tests pass. Read "Your task", edit the files, press Run tests.',
 mtest:'Mastery test: 20 timed questions across the whole subject. Score 85% or more to pass.',
 profile:'Your stats, level and recommendations. You can also back up your progress here.'};
function deco(){if(typeof view==='undefined')return;const app=document.getElementById('app');if(!app)return;
 /* maps section right under the next step (it is inserted a moment after the home page renders) */
 if(view.name==='home'){const mm=app.querySelector('.mmhome');const t=app.querySelector('.today');if(mm&&t&&!mm.classList.contains('snsec')){mm.classList.add('snsec');(app.querySelector('.snhow')||t).insertAdjacentElement('afterend',mm);mm.insertAdjacentHTML('afterbegin','<div class="snlabel">Learn: your maps</div>')}}
 /* page explainer bar */
 const k=view.name,txt=PAGE[k];if(txt&&!seen('p-'+k)&&!app.querySelector('.snpage')){const h=app.querySelector('h1');const bar=`<div class="snpage" data-g="p-${k}"><span>${txt}</span><button class="snx" onclick="snGuideHide('p-${k}')">Hide</button></div>`;
  if(h)h.insertAdjacentHTML('afterend',bar);else app.insertAdjacentHTML('afterbegin',bar)}
 /* simpler home */
 if(k==='home'&&app.querySelector('.today')&&!app.dataset.snHome){app.dataset.snHome='1';const today=app.querySelector('.today');
  if(!seen('how'))today.insertAdjacentHTML('afterend',HOW);
  const anchor=app.querySelector('.snhow')||today;
  const kids=[...app.children];const after=anchor;
  const course=[app.querySelector('.hx'),...kids.filter(e=>e.classList.contains('sec')&&/Courses and lessons/.test(e.textContent)),app.querySelector('.crs23w')].filter(Boolean);
  if(course.length){const w=document.createElement('section');w.className='snsec';w.innerHTML='<div class="snlabel">Your courses</div>';course.forEach(e=>w.appendChild(e));after.insertAdjacentElement('afterend',w)}
  const extra=[app.querySelector('.tiles'),...kids.filter(e=>e.classList.contains('sec')&&/Quick play/.test(e.textContent)),app.querySelector('.qa'),app.querySelector('.mem23')].filter(Boolean);
  if(extra.length){const d=document.createElement('details');d.className='snmore';d.innerHTML='<summary>Games, stats and memory</summary>';extra.forEach(e=>d.appendChild(e));app.appendChild(d)}
  const all=kids.find(e=>e.classList.contains('sec')&&/All subjects/.test(e.textContent));if(all&&!all.querySelector('.snlabel'))all.insertAdjacentHTML('beforebegin','<div class="snlabel">Explore: all subjects</div>')}}
new MutationObserver(()=>{clearTimeout(window.__gT);window.__gT=setTimeout(deco,50)}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
const _go=go;go=function(){const a=document.getElementById('app');if(a)delete a.dataset.snHome;return _go.apply(this,arguments)};
})();
