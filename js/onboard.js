// Finding the right courses. Why you are here, what you enjoy, which parts, what you want to be surer of, a short level check,
// then a plan: a main course, one for the gap, one beside them, each with its reason, where you start and how long it takes.
import { S, save, getJSON, passed, courseStats, LEVELS, today } from './core.js';
import { getCareers } from './careers.js';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const list = a => a.length < 2 ? a[0] || '' : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;

const GOALS = [
  ['know', 'Understand the world better', 'A broad base: history, places, science, how money works', ['history', 'world-geography', 'economics', 'chemistry-physics', 'politics']],
  ['talk', 'Hold my own in conversation', 'Sport, news, culture and the references people make', ['politics', 'general-knowledge', 'film-tv-video-games', 'history']],
  ['school', 'Do well in a course I am taking', 'Pick your subjects next', []],
  ['job', 'Learn skills for a job', 'Paths you can learn online and prove with your own work', []],
  ['life', 'Handle everyday life', 'Money, health, home and staying safe', ['personal-finance', 'nutrition-fitness-sleep-science', 'adult-essentials-economy-news-li', 'first-aid-wilderness-survival', 'home-auto-maintenance']],
  ['trivia', 'Win at trivia', 'Wide, fast and full of facts', ['general-knowledge', 'world-geography', 'flags-currencies-transit', 'history', 'film-tv-video-games']],
  ['fun', 'Follow my curiosity', 'No goal beyond enjoying it', []]];
// each area and its parts: [course, what a person would call it]. The first parts are the best way in.
const AREAS = [
  ['sports', 'Sports', 'Teams, players, rules and records', [['hockey', 'Hockey'], ['basketball', 'Basketball'], ['football', 'Football (soccer)'], ['american-football', 'American football'], ['baseball', 'Baseball'], ['motorsport-racing', 'Motorsport'], ['fighting-martial-arts', 'Boxing and martial arts'], ['olympics-tennis-golf', 'Olympics, tennis and golf'], ['sports-entertainment-business', 'The business of sport']]],
  ['history', 'History', 'How we got here', [['history', 'The whole story, in order'], ['empires', 'Empires and colonies'], ['military-history', 'Wars and strategy'], ['non-western-history-power', 'Beyond Europe'], ['us-history-civics', 'The United States'], ['history-of-economic-technologica', 'Inventions and discoveries'], ['pre-course-history-civics', 'How historians work']]],
  ['canada', 'Canada', 'Its story, government and land', [['canada', 'History and government'], ['north-america', 'Provinces, cities and landmarks'], ['personal-finance', 'Money and taxes in Canada']]],
  ['places', 'Places and travel', 'Countries, cities and maps', [['world-geography', 'Countries and how they differ'], ['europe', 'Europe'], ['north-america', 'North America'], ['asia-middle-east-oceania', 'Asia, the Middle East and Oceania'], ['africa-south-america', 'Africa and South America'], ['international-cities', 'Famous monuments'], ['flags-currencies-transit', 'Flags and currencies'], ['pre-course-geography-maps', 'Reading maps']]],
  ['science', 'Science, space and nature', 'From atoms to galaxies', [['chemistry-physics', 'Chemistry and physics'], ['biology', 'Life, genes and the immune system'], ['astronomy', 'Stars, planets and black holes'], ['space-animals-nature', 'Animals and nature'], ['atmospheric-science-oceanography', 'Weather, climate and oceans'], ['ecology-environmental-science', 'The environment'], ['stratigraphy-paleontology-evolut', 'Fossils, dinosaurs and evolution'], ['organic-polymer-industrial-chemi', 'Plastics, fuels and medicines']]],
  ['maths', 'Maths and puzzles', 'Numbers, logic and chance', [['maths-foundations', 'The basics, done properly'], ['statistics', 'Probability and statistics'], ['logic-critical-thinking', 'Logic and IQ puzzles'], ['calculus', 'Calculus and linear algebra'], ['decision-theory-game-theory-risk', 'Game theory and decisions'], ['number-theory-algebra-geometry-c', 'Primes, algebra and geometry'], ['discrete-math-combinatorics-grap', 'Counting and networks'], ['math-science', 'A maths and science refresher']]],
  ['tech', 'Technology and AI', 'How computers work, and building with them', [['technology-ai', 'AI and how it works'], ['how-software-works', 'How apps and websites work'], ['full-stack-development', 'Writing code'], ['data-analysis', 'Working with data'], ['computer-science', 'Computer science and security']]],
  ['money', 'Business and money', 'Companies, markets and your own finances', [['personal-finance', 'My own money'], ['business', 'Companies and strategy'], ['economics', 'Economics'], ['finance', 'Investing and valuation'], ['accounting', 'Accounting'], ['business-law', 'Contracts and business law'], ['audit-banking', 'Investment banking and audit'], ['pre-course-marketing-operations', 'Marketing and operations'], ['retail-grocery-margins', 'Shops and groceries'], ['hospitality-real-estate', 'Hotels and property']]],
  ['mind', 'People and the mind', 'Why we think and act as we do', [['psychology', 'Psychology'], ['negotiation-body-language', 'Negotiation and body language'], ['pre-course-organizational-behavi', 'People at work'], ['decision-theory-game-theory-risk', 'How we make decisions']]],
  ['ideas', 'Philosophy and religion', 'What people believe, and why', [['philosophy', 'Philosophy'], ['religions', 'World religions'], ['morality-ethics', 'Right and wrong'], ['philosophy-religion', 'Theology, sacred texts and holidays']]],
  ['world', 'News and world affairs', 'Power, law and trade', [['politics', 'Politics and law'], ['geographic-constraints-resource', 'How geography shapes power'], ['adult-essentials-economy-news-li', 'Making sense of the news'], ['trade-sanctions', 'Trade, tariffs and sanctions'], ['energy-commodities', 'Oil, energy and commodities'], ['journalism-diplomacy-intelligenc', 'Reporters, diplomats and spies']]],
  ['arts', 'Art, books and design', 'The works people still talk about', [['arts', 'Painting, music and theatre'], ['literature', 'Books and myths'], ['architecture-fashion-design', 'Architecture, fashion and design']]],
  ['screen', 'Film, TV and games', 'Screens, jokes, chess and cards', [['film-tv-video-games', 'Film, TV and video games'], ['comedy', 'Comedy'], ['chess-rules-pieces-openings', 'Chess'], ['poker-card-games', 'Poker and card games']]],
  ['lang', 'Languages and writing', 'Speak, read and write better', [['english', 'Sharper English'], ['debate', 'Writing and debate'], ['french-vocabulary-idioms', 'French'], ['spanish-italian-german-essential', 'Spanish, Italian and German'], ['language-starter-mandarin-japane', 'Mandarin, Japanese and Arabic'], ['etymology-latin-greek-roots', 'Where words come from'], ['world-writing-systems-alphabets', 'The world\'s alphabets']]],
  ['build', 'How things are built and moved', 'Cities, ships, planes, food and power', [['engineering-fundamentals', 'Engineering'], ['urban-planning-construction', 'Cities and buildings'], ['aviation-airline-economics', 'Planes and airlines'], ['maritime-shipping-chokepoints', 'Ships and the sea'], ['rail-trucking', 'Trains and trucks'], ['power-grids-mega-projects', 'Power grids and mega-projects'], ['agriculture-forestry-fisheries', 'Farming, forests and fishing'], ['food-agricultural-supply-chains', 'How food reaches the shop']]],
  ['body', 'Health, food and home', 'Look after yourself and your place', [['nutrition-fitness-sleep-science', 'Fitness, food and sleep'], ['body-medicine-psychology', 'How the body works'], ['culinary-food-science', 'Cooking'], ['first-aid-wilderness-survival', 'First aid and survival'], ['home-auto-maintenance', 'Fixing things at home'], ['medicine-clinical-reasoning', 'How doctors think'], ['pharma-healthcare-systems', 'Medicines and health systems']]]];
const SCHOOL = [['accounting', 'Accounting'], ['economics', 'Economics'], ['statistics', 'Statistics'], ['calculus', 'Calculus'], ['finance', 'Finance'], ['business-law', 'Business law'], ['pre-course-marketing-operations', 'Marketing'], ['pre-course-organizational-behavi', 'Organizational behaviour'], ['maths-foundations', 'School maths'], ['biology', 'Biology'], ['chemistry-physics', 'Chemistry and physics'], ['computer-science', 'Computer science'], ['psychology', 'Psychology'], ['history', 'History'], ['world-geography', 'Geography'], ['politics', 'Politics'], ['philosophy', 'Philosophy'], ['literature', 'Literature'], ['english', 'English'], ['french-vocabulary-idioms', 'French']];
const GAPS = [
  ['map', 'Where countries are', ['world-geography', 'europe', 'africa-south-america', 'asia-middle-east-oceania']],
  ['dates', 'What happened when', ['history', 'canada', 'empires']],
  ['maths', 'Maths and numbers', ['maths-foundations', 'statistics', 'math-science']],
  ['sci', 'School science', ['chemistry-physics', 'biology', 'math-science']],
  ['cash', 'Money, taxes and investing', ['personal-finance', 'finance', 'adult-essentials-economy-news-li']],
  ['news', 'Following the news', ['politics', 'adult-essentials-economy-news-li', 'economics', 'geographic-constraints-resource']],
  ['words', 'Writing and vocabulary', ['english', 'debate', 'etymology-latin-greek-roots']],
  ['speak', 'Making my case', ['debate', 'logic-critical-thinking', 'negotiation-body-language']],
  ['sporttalk', 'Talking about sports', ['hockey', 'basketball', 'american-football', 'football', 'baseball']],
  ['techgap', 'How technology works', ['how-software-works', 'technology-ai', 'computer-science']],
  ['culture', 'Books, art and film', ['literature', 'arts', 'film-tv-video-games']],
  ['life', 'Practical skills', ['home-auto-maintenance', 'first-aid-wilderness-survival', 'culinary-food-science', 'personal-finance']]];
const TIME = [[15, '15 minutes', 0.6], [30, '30 minutes', 1], [60, '1 hour', 2], [120, '2 hours', 4]];   // minutes, name, new lessons a day
const areaOf = id => AREAS.find(a => a[3].some(t => t[0] === id));
const MAXGAP = 3;

// answers saved by the earlier version still count
const clean = p => { const o = { why: [], int: [], top: [], gap: [], sch: [], car: '', lv: {}, min: 30, ...p }; o.int = [...new Set(o.int.map(k => k === 'space' ? 'science' : k))].filter(k => AREAS.some(a => a[0] === k));
  if (p.sport) o.top = [...new Set([...o.top, ...p.sport])]; o.gap = o.gap.filter(k => GAPS.some(g => g[0] === k)).slice(0, MAXGAP); delete o.sport; delete o.res; return o; };
let W = null, CAR = []; getCareers().then(x => { CAR = x; });
const fresh = () => ({ ...clean({ min: (S.goal || {}).min || 30, ...(S.profile || {}) }), step: 0, check: null, pick: null });

// Every course gets points from each answer that points to it, and keeps the reasons. A course two answers agree on beats any single one.
export function recommend(p0, course, n = 9) {
  const p = clean(p0 || {}), sc = {}, why = {};
  const add = (id, v, kind, w) => { const c = course(id); if (!c || c.merged) return; sc[id] = (sc[id] || 0) + v; (why[id] = why[id] || []).push({ v, kind, w }); };
  p.sch.forEach(id => add(id, 5.5, 'goal', `you are studying ${(SCHOOL.find(x => x[0] === id) || [, 'it'])[1].replace(/^(?!English|French)./, x => x.toLowerCase())}`));
  const car = CAR.find(c => c.id === p.car);
  if (car) { const ids = [...new Set(car.stages.flatMap(s => s.lessons.map(r => r.split(/[\/#]/)[0])))]; ids.slice(0, 3).forEach((id, i) => add(id, 6 - i * 1.6, 'goal', `it is ${i ? 'part of' : 'the first step on'} the ${car.title.toLowerCase()} path`)); }
  AREAS.forEach(([k, l, , ts]) => { if (!p.int.includes(k)) return; const picked = ts.filter(t => p.top.includes(t[0]));
    picked.forEach(([id, name]) => add(id, 5.5, 'like', `you chose "${name}"`));
    (picked.length ? ts.filter(t => !picked.includes(t)).slice(0, 2) : ts).forEach(([id], i) => add(id, picked.length ? 0.9 - i * 0.3 : Math.max(0.4, 3 - i * 0.6), 'like', `you enjoy ${l === 'Canada' ? 'learning about Canada' : l.replace(/^(?!TV|AI)./, x => x.toLowerCase())}`)); });
  GAPS.forEach(([k, l, cs]) => { if (!p.gap.includes(k)) return; const own = k === 'sporttalk' ? cs.filter(id => p.top.includes(id)) : []; (own.length ? own : cs).forEach((id, i) => add(id, 3.6 - i * 0.9, 'gap', `you want to be surer of ${l.replace(/^./, x => x.toLowerCase())}`)); });
  GOALS.forEach(([k, , , cs]) => p.why.includes(k) && cs.forEach((id, i) => add(id, 1.9 - i * 0.3, 'aim', { know: 'it builds a broad base', talk: 'it comes up in conversation', life: 'you will use it every week', trivia: 'it is where trivia questions come from' }[k])));
  // what you have actually done: nearly through one course, the next one in its area moves up
  (S.enrolled || []).concat(S.paused || []).forEach(id => { const c = course(id), a = areaOf(id); if (!c || !a) return; const st = courseStats(c); if (st.total && st.done / st.total >= 0.4) a[3].filter(t => t[0] !== id).slice(0, 3).forEach((t, i) => add(t[0], 2.2 - i * 0.5, 'next', `you are doing well in ${c.title}`)); });
  Object.entries(p.lv).forEach(([id, v]) => { if (!sc[id]) return; if (v >= 3 && why[id].every(x => x.kind === 'gap')) sc[id] -= 2.5; else if (v <= 1 && why[id].some(x => x.kind === 'gap')) sc[id] += 0.8; });
  if (!Object.keys(sc).length) ['history', 'world-geography', 'psychology', 'economics', 'general-knowledge', 'canada', 'technology-ai'].forEach((id, i) => add(id, 2 - i * 0.2, 'like', 'it is a favourite place to start'));
  const best = id => why[id].slice().sort((a, b) => b.v - a.v), out = [], left = Object.keys(sc), seen = {};
  // spread the picks: a second course from the same area needs to be clearly better
  while (left.length && out.length < n) { const val = id => sc[id] - (seen[(areaOf(id) || [id])[0]] || 0) * 1.7; left.sort((a, b) => val(b) - val(a)); const id = left.shift(), a = (areaOf(id) || [id])[0]; seen[a] = (seen[a] || 0) + 1;
    const ws = best(id), two = ws.find(x => x.kind !== ws[0].kind && x.w !== ws[0].w && x.v >= 0.9); out.push({ id, kinds: ws.map(x => x.kind), main: ws[0].kind, why: `Because ${ws[0].w}${two ? `, and ${two.w}` : ''}.` }); }
  return out;
}
// three courses, each with a job: the main one, one that closes a gap, one from a different area for variety
export function plan(rec) {
  const out = [], take = (x, role) => x && out.push({ ...x, role }), free = f => rec.find(x => !out.some(o => o.id === x.id) && f(x));
  take(free(x => x.main !== 'gap') || rec[0], 'Your main course');
  take(free(x => x.main === 'gap') || free(x => x.kinds.includes('gap')), 'To close a gap');
  while (out.length < Math.min(3, rec.length)) { const used = out.map(o => (areaOf(o.id) || [])[0]); take(free(x => !used.includes((areaOf(x.id) || [])[0])) || free(() => true), out.length === 1 ? 'To go with it' : 'For variety'); }
  return out;
}

export function wizard(page, h) {
  if (!W) W = fresh(); const C = h.course;
  const names = { why: 'Your reason', int: 'Interests', top: 'The parts you like', gap: 'What to work on', check: 'Level check', plan: 'Your plan' };
  const steps = () => ['why', 'int', ...(W.int.length || W.why.includes('school') || W.why.includes('job') ? ['top'] : []), 'gap', 'check', 'plan'];
  const opt = (on, k, l, d, type = 'checkbox') => `<button class="oopt" role="${type}" aria-checked="${on}" data-k="${esc(k)}"><span><b>${esc(l)}</b>${d ? `<small>${esc(d)}</small>` : ''}</span><i aria-hidden="true"></i></button>`;
  const chip = (on, a, k, l) => `<button class="ochip" role="checkbox" aria-checked="${on}" data-a="${a}" data-k="${esc(k)}">${esc(l)}</button>`;
  const shell = (title, lead, body, next, can = true) => { const all = steps(), at = W.step;
    page('', `<section class="onb"><div class="ohead"><p>Step ${at + 1} of ${all.length}<span>${names[all[at]]}</span></p><div class="obar" role="progressbar" aria-valuemin="0" aria-valuemax="${all.length}" aria-valuenow="${at + 1}" aria-label="${names[all[at]]}"><i style="width:${(at + 1) / all.length * 100}%"></i></div></div>
      <h1>${title}</h1><p class="lead">${lead}</p>${body}<div class="onav">${at ? '<button class="btn ghost" id="oback">Back</button>' : '<a class="btn ghost" href="#/library">Browse instead</a>'}<button class="btn big" id="onext" ${can ? '' : 'disabled'}>${next}</button></div></section>`);
    const b = document.getElementById('oback'); if (b) b.onclick = () => to(at - 1); return document.querySelector('.onb'); };
  const next = f => { document.getElementById('onext').onclick = f; }, label = (t, can = true) => { const n = document.getElementById('onext'); n.textContent = t; n.disabled = !can; };
  const flip = (arr, k) => { const i = arr.indexOf(k); if (i >= 0) arr.splice(i, 1); else arr.push(k); return i < 0; };
  const to = n => { W.step = Math.max(0, n); draw(); scrollTo(0, 0); }, fwd = () => to(W.step + 1);
  async function draw() {
    const s = steps()[W.step];
    if (!CAR.length) CAR = await getCareers();
    if (s === 'why') {
      const el = shell('What brings you here?', 'Choose up to two. This decides what the rest of the questions are about.', `<div class="oopts">${GOALS.map(([k, l, d]) => opt(W.why.includes(k), k, l, d)).join('')}</div>`, 'Continue', W.why.length > 0);
      el.onclick = e => { const t = e.target.closest('.oopt'); if (!t) return; if (!W.why.includes(t.dataset.k) && W.why.length > 1) { const out = W.why.shift(); el.querySelector(`[data-k="${out}"]`).setAttribute('aria-checked', false); } t.setAttribute('aria-checked', flip(W.why, t.dataset.k)); if (!W.why.includes('school')) W.sch = []; if (!W.why.includes('job')) W.car = ''; label('Continue', W.why.length > 0); };
      next(fwd);
    } else if (s === 'int') {
      const need = !(W.why.includes('school') || W.why.includes('job')), txt = () => W.int.length || need ? 'Continue' : 'Skip';
      const el = shell('What do you enjoy?', need ? 'Choose the ones you would read about for fun. Three or four is plenty.' : 'Choose anything you would read about for fun, or skip this and we will keep to your goal.', `<div class="oopts two">${AREAS.map(([k, l, d]) => opt(W.int.includes(k), k, l, d)).join('')}</div>`, txt(), !need || W.int.length > 0);
      el.onclick = e => { const t = e.target.closest('.oopt'); if (!t) return; const on = flip(W.int, t.dataset.k); t.setAttribute('aria-checked', on); if (!on) { const keep = new Set(AREAS.filter(a => W.int.includes(a[0])).flatMap(a => a[3].map(x => x[0]))); W.top = W.top.filter(id => keep.has(id)); } label(txt(), !need || W.int.length > 0); };
      next(fwd);
    } else if (s === 'top') {
      const grp = (t, sub, body) => `<fieldset class="ogrp"><legend>${esc(t)}</legend>${sub ? `<p>${sub}</p>` : ''}<div class="ochips">${body}</div></fieldset>`;
      const ok = () => (!W.why.includes('school') || W.sch.length > 0) && (!W.why.includes('job') || !!W.car);
      const el = shell('Which parts, exactly?', 'The more specific you are, the better the match. Leave a group empty and we will choose for you.',
        (W.why.includes('school') ? grp('The courses you are taking', 'Choose at least one.', SCHOOL.map(([k, l]) => chip(W.sch.includes(k), 'sch', k, l)).join('')) : '')
        + (W.why.includes('job') ? grp('The job you want to learn toward', 'None of these needs a licence, and all can be learned online. None of them guarantees a job.', CAR.map(c => chip(W.car === c.id, 'car', c.id, c.title)).join('')) : '')
        + AREAS.filter(a => W.int.includes(a[0])).map(([k, l, , ts]) => grp(l, '', ts.map(([id, n]) => chip(W.top.includes(id), 'top', id, n)).join(''))).join(''), 'Continue', ok());
      el.onclick = e => { const t = e.target.closest('.ochip'); if (!t) return; const { a, k } = t.dataset; if (a === 'car') { W.car = W.car === k ? '' : k; el.querySelectorAll('[data-a=car]').forEach(x => x.setAttribute('aria-checked', x.dataset.k === W.car)); } else { const on = flip(W[a], k); el.querySelectorAll(`[data-a="${a}"][data-k="${k}"]`).forEach(x => x.setAttribute('aria-checked', on)); } label('Continue', ok()); };
      next(fwd);
    } else if (s === 'gap') {
      const txt = () => W.gap.length ? 'Continue' : 'Nothing comes to mind';
      const el = shell('What would you like to be surer of?', `Choose up to ${MAXGAP}. One of your three courses will work on this.`, `<div class="oopts two">${GAPS.map(([k, l]) => opt(W.gap.includes(k), k, l)).join('')}</div>`, txt());
      el.onclick = e => { const t = e.target.closest('.oopt'); if (!t) return; if (!W.gap.includes(t.dataset.k) && W.gap.length >= MAXGAP) { const out = W.gap.shift(); el.querySelector(`[data-k="${out}"]`).setAttribute('aria-checked', false); } t.setAttribute('aria-checked', flip(W.gap, t.dataset.k)); label(txt()); };
      next(() => { W.check = null; W.lv = {}; W.pick = null; fwd(); });
    } else if (s === 'check') check(); else results();
  }
  // Two questions on each course in the plan. The first is of middling difficulty; the second is harder if you got it, easier if not.
  async function check() {
    if (!W.check) { const bank = await getJSON('data/placement.json').catch(() => ({})); W.check = plan(recommend(W, C)).map(x => x.id).filter(id => bank[id]).map(id => ({ id, bank: bank[id] })); W.at = 0; W.second = null; }
    const x = W.check[W.at]; if (!x) return fwd();
    const lvl = W.second || 'm', [q, a, ...wrong] = x.bank[lvl], os = shuffle([a, ...wrong]), no = W.at * 2 + (W.second ? 2 : 1), total = W.check.length * 2;
    const el = shell('How much do you already know?', 'This sets where each course starts, so you are not taught what you know. Guessing makes it less accurate: "I don\'t know" is a useful answer.',
      `<div class="ocheck"><p class="ocq">Question ${no} of ${total}<span>${esc(C(x.id).title)}</span></p><h2>${esc(q)}</h2><div class="oopts">${os.map((o, i) => `<button class="oans" data-i="${i}">${esc(o)}</button>`).join('')}<button class="oans dk" data-i="-1">I don't know</button></div><p class="ofb" role="status"></p></div>`, 'Skip the check');
    next(() => { W.check.slice(W.at).forEach(y => { if (!(y.id in W.lv)) delete W.lv[y.id]; }); fwd(); });
    el.querySelector('.oopts').onclick = e => { const b = e.target.closest('.oans'); if (!b || b.disabled) return; const ok = os[+b.dataset.i] === a;
      el.querySelectorAll('.oans').forEach(o => { o.disabled = true; if (os[+o.dataset.i] === a) o.classList.add('good'); else if (o === b && +o.dataset.i >= 0) o.classList.add('bad'); });
      el.querySelector('.ofb').textContent = ok ? 'Correct.' : `The answer is: ${a}.`;
      // 3: both right. 2: knew the middle one. 1: knew only the easy one. 0: new to it
      if (!W.second) { W.first = ok; W.second = ok ? 'a' : 'b'; } else { W.lv[x.id] = W.first ? (ok ? 3 : 2) : (ok ? 1 : 0); W.second = null; W.at++; }
      const n = document.getElementById('onext'); n.textContent = W.check[W.at] ? 'Next question' : 'See my plan'; n.onclick = () => W.check[W.at] ? draw() : fwd(); n.focus(); };
  }
  const LV = ['You are new to this, so it starts from the beginning.', 'You know the basics, so the first lessons will go quickly.', 'You know a fair amount, so the first lessons will go quickly.', 'You already know the basics, so you start at the Moderate level.'];
  const startAt = id => { const c = C(id), v = W.lv[id], mod = v === 3 && c.lessons.some(l => l.level === 'moderate'); const ls = mod ? c.lessons.filter(l => l.level !== 'basic') : c.lessons, left = ls.filter(l => !passed(id, l.id)); return { l: left[0] || ls[0], n: left.length, mod }; };
  async function results() {
    const rec = recommend(W, C, 12); if (!W.pick) W.pick = plan(rec); const car = CAR.find(c => c.id === W.car);
    const card = (x, i) => { const c = C(x.id), s = startAt(x.id); return `<article class="opick" data-i="${i}"><div class="opic">${h.cover(c)}</div><div class="opb"><p class="orole">${esc(x.role)}</p><h2>${esc(c.title)}</h2><p>${esc(x.why)}</p>
      <dl><div><dt>Starts with</dt><dd>${esc(s.l.title)}</dd></div><div><dt>Lessons</dt><dd>${s.n}${s.mod ? ', from the Moderate level' : ''}</dd></div></dl>${x.id in W.lv ? `<p class="olv">${LV[W.lv[x.id]]}</p>` : ''}
      <p class="oacts"><button data-do="swap">Show me another</button>${W.pick.length > 1 ? '<button data-do="drop">Remove</button>' : ''}</p></div></article>`; };
    const pace = () => { const t = TIME.find(x => x[0] === W.min) || TIME[1], n = W.pick.reduce((a, x) => a + startAt(x.id).n, 0), w = Math.max(1, Math.round(n / (t[2] * 7))); return `${n} lessons in all. At ${t[1]} a day, that is about ${w < 9 ? `${w} week${w > 1 ? 's' : ''}` : `${Math.round(w / 4.35)} months`}.`; };
    const more = rec.filter(x => !W.pick.some(p => p.id === x.id)).slice(0, 4);
    const el = shell('Your plan', 'Three courses, each here for a reason. Change anything that does not fit.', `${car ? `<a class="ocar" href="#/careers/${car.id}"><b>${esc(car.title)}: the full path</b><span>Every lesson, project and the pay in Canada, in order</span></a>` : ''}
      <div class="opicks">${W.pick.map(card).join('')}</div>
      <section class="opace"><h2>Time each day</h2><div class="ochips" role="radiogroup" aria-label="Time each day">${TIME.map(([m, l]) => `<button class="ochip" role="radio" aria-checked="${W.min === m}" data-min="${m}">${l}</button>`).join('')}</div><p id="opace">${pace()}</p></section>
      ${more.length ? `<section class="omore"><h2>Other good matches</h2><ul>${more.map(x => `<li><span><b>${esc(C(x.id).title)}</b><small>${esc(x.why)}</small></span><button class="btn ghost small" data-add="${x.id}">${W.pick.length < 3 ? 'Add' : 'Use instead'}</button></li>`).join('')}</ul></section>` : ''}`, 'Start learning', W.pick.length > 0);
    el.onclick = e => { const m = e.target.closest('[data-min]'), d = e.target.closest('[data-do]'), a = e.target.closest('[data-add]');
      if (m) { W.min = +m.dataset.min; el.querySelectorAll('[data-min]').forEach(x => x.setAttribute('aria-checked', x === m)); document.getElementById('opace').textContent = pace(); return; }
      if (d) { const i = +d.closest('.opick').dataset.i; if (d.dataset.do === 'drop') W.pick.splice(i, 1); else { const x = W.pick[i]; W.seen = [...(W.seen || []), x.id]; const pool = recommend(W, C, 30).filter(y => !W.pick.some(p => p.id === y.id)), nx = pool.find(y => !W.seen.includes(y.id) && (x.role === 'To close a gap' ? y.kinds.includes('gap') : true)) || pool.find(y => !W.seen.includes(y.id)) || pool[0]; if (!W.seen || !pool.some(y => !W.seen.includes(y.id))) W.seen = []; if (nx) W.pick[i] = { ...nx, role: x.role }; } const y = scrollY; results().then(() => scrollTo(0, y)); return; }
      if (a) { const x = rec.find(r => r.id === a.dataset.add); if (W.pick.length < 3) W.pick.push({ ...x, role: 'Your choice' }); else W.pick[2] = { ...x, role: 'Your choice' }; results().then(() => document.querySelectorAll('.opick')[W.pick.length - 1].scrollIntoView({ block: 'center' })); } };
    next(() => { const ids = W.pick.map(x => x.id);
      ids.forEach(id => { if (startAt(id).mod) S.levels[`${id}/moderate`] = S.levels[`${id}/moderate`] || today(); });
      S.profile = { why: W.why, int: W.int, top: W.top, sch: W.sch, car: W.car, gap: W.gap, min: W.min, lv: W.lv };
      S.paused = [...new Set([...(S.paused || []).filter(id => !ids.includes(id)), ...S.enrolled.filter(id => !ids.includes(id))])]; S.enrolled = ids; S.active = ids[0]; if (W.car) S.career = W.car; S.goal.min = W.min; S.setup = true; S.day = null; save(); W = null; location.hash = '#/'; });
  }
  draw();
}
export const courseIds = () => [...new Set(AREAS.flatMap(a => a[3].map(t => t[0])).concat(['general-knowledge']))];   // for the tests: every course can be reached
// the row on Explore: suggestions from the saved answers and from what you have studied since, leaving out courses already taken
export function forYou(course) { if (!S.profile) return []; return recommend(S.profile, course, 14).filter(x => !S.enrolled.includes(x.id) && !((course(x.id) || {}).lessons || []).every(l => passed(x.id, l.id))); }
