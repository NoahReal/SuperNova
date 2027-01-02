// Finding the right courses: interests, what the learner wants to get better at, a short spot check, then three courses with the reason for each.
import { S, save, getCourse, passed } from './core.js';
import { say } from './play.js';
import { getDecks } from './encyclopedia.js';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// each choice lists the courses it points to, best first
const INTERESTS = [
  ['sports', 'Sports', 'Hockey, football, basketball and more', []],
  ['history', 'History', 'Empires, wars and turning points', ['history', 'empires', 'non-western-history-power', 'military-history', 'us-history-civics']],
  ['places', 'Places and travel', 'Countries, cities, flags and maps', ['world-geography', 'europe', 'north-america', 'asia-middle-east-oceania', 'africa-south-america', 'international-cities', 'flags-currencies-transit']],
  ['canada', 'Canada', 'Its story, government and people', ['canada', 'north-america', 'personal-finance']],
  ['science', 'Science and nature', 'Physics, life and the planet', ['chemistry-physics', 'biology', 'space-animals-nature', 'atmospheric-science-oceanography', 'ecology-environmental-science']],
  ['space', 'Space', 'Stars, planets and black holes', ['astronomy', 'space-animals-nature', 'chemistry-physics']],
  ['tech', 'Technology and AI', 'How computers and software work', ['technology-ai', 'how-software-works', 'full-stack-development', 'data-analysis', 'computer-science']],
  ['money', 'Business and money', 'Markets, companies and investing', ['business', 'finance', 'economics', 'personal-finance', 'accounting', 'audit-banking']],
  ['mind', 'People and the mind', 'Why we think and act as we do', ['psychology', 'negotiation-body-language', 'body-medicine-psychology', 'pre-course-organizational-behavi']],
  ['ideas', 'Big ideas', 'Philosophy, religion and ethics', ['philosophy', 'religions', 'morality-ethics', 'philosophy-religion']],
  ['world', 'News and politics', 'Governments, law and world affairs', ['politics', 'geographic-constraints-resource', 'trade-sanctions', 'journalism-diplomacy-intelligenc']],
  ['arts', 'Art, music and books', 'Painters, composers and writers', ['arts', 'literature', 'architecture-fashion-design']],
  ['screen', 'Film, TV and games', 'And comedy, chess and cards', ['film-tv-video-games', 'comedy', 'chess-rules-pieces-openings', 'poker-card-games']],
  ['lang', 'Languages', 'French, Spanish, Mandarin and more', ['french-vocabulary-idioms', 'spanish-italian-german-essential', 'language-starter-mandarin-japane', 'etymology-latin-greek-roots', 'world-writing-systems-alphabets']],
  ['build', 'How things are built and moved', 'Cities, ships, planes and power', ['engineering-fundamentals', 'urban-planning-construction', 'aviation-airline-economics', 'maritime-shipping-chokepoints', 'power-grids-mega-projects', 'rail-trucking']],
  ['body', 'Health and food', 'The body, sleep, cooking', ['nutrition-fitness-sleep-science', 'body-medicine-psychology', 'culinary-food-science', 'medicine-clinical-reasoning']]];
const SPORTS = [['hockey', 'Hockey'], ['basketball', 'Basketball'], ['american-football', 'American football'], ['baseball', 'Baseball'], ['football', 'Football (soccer)'], ['motorsport-racing', 'Motorsport'], ['fighting-martial-arts', 'Fighting'], ['olympics-tennis-golf', 'Olympics, tennis, golf']];
const GAPS = [
  ['map', 'I mix up countries and capitals', ['world-geography', 'europe', 'africa-south-america', 'asia-middle-east-oceania']],
  ['dates', 'I never know what happened when', ['history', 'canada', 'empires']],
  ['maths', 'Maths makes me nervous', ['maths-foundations', 'statistics', 'math-science']],
  ['sci', 'I forgot most of school science', ['chemistry-physics', 'biology', 'math-science']],
  ['cash', 'Money, taxes and investing confuse me', ['personal-finance', 'finance', 'adult-essentials-economy-news-li']],
  ['news', 'I lose the thread of the news', ['politics', 'economics', 'adult-essentials-economy-news-li', 'geographic-constraints-resource']],
  ['words', 'I want better words and writing', ['english', 'debate', 'etymology-latin-greek-roots']],
  ['speak', 'I struggle to argue my point', ['debate', 'logic-critical-thinking', 'negotiation-body-language']],
  ['sporttalk', 'I can\'t keep up when friends talk sports', ['hockey', 'basketball', 'american-football', 'football', 'baseball']],
  ['techgap', 'I don\'t really get how tech works', ['how-software-works', 'technology-ai', 'computer-science']],
  ['culture', 'References to books and art go past me', ['arts', 'literature', 'film-tv-video-games']],
  ['trivia', 'I want to win trivia night', ['general-knowledge', 'world-geography', 'history', 'film-tv-video-games']],
  ['life', 'I need practical life skills', ['personal-finance', 'home-auto-maintenance', 'first-aid-wilderness-survival', 'culinary-food-science']]];
const TIME = [[15, '15 minutes', 'One short lesson most days'], [30, '30 minutes', 'One lesson and your reviews'], [60, '1 hour', 'Two lessons and your reviews'], [120, '2 hours', 'Four lessons, for a serious push']];
let W = null;
const fresh = () => ({ step: 0, int: [], sport: [], gap: [], min: (S.goal || {}).min || 30, check: null, ...(S.profile || {}), step: 0, check: null, pick: null });

export function recommend(p, course, n = 8) {
  const sc = {}, why = {};
  const add = (id, v, w) => { const c = course(id); if (!c || c.merged) return; sc[id] = (sc[id] || 0) + v; (why[id] = why[id] || []).push([v, w]); };
  (p.sport || []).forEach(id => add(id, 3.6, 'You picked ' + (SPORTS.find(x => x[0] === id) || [, ''])[1].toLowerCase()));
  INTERESTS.forEach(([k, l, , cs]) => p.int.includes(k) && cs.forEach((id, i) => add(id, 3 - i * 0.5, `You're interested in ${l === 'Canada' || l === 'Technology and AI' ? l.replace('Technology', 'technology') : l.toLowerCase()}`)));
  GAPS.forEach(([k, l, cs]) => p.gap.includes(k) && cs.forEach((id, i) => { if (k === 'sporttalk' && (p.sport || []).length && !p.sport.includes(id)) return; add(id, 3.4 - i * 0.55, `You said: "${l}"`); }));
  Object.entries(p.res || {}).forEach(([id, ok]) => ok ? add(id, 0.2, 'You already know some of this, so you can move quickly') : add(id, 1.8, 'The spot check found a gap here'));
  if (!Object.keys(sc).length) ['general-knowledge', 'history', 'world-geography', 'psychology', 'economics', 'canada'].forEach((id, i) => add(id, 2 - i * 0.2, 'A favourite place to start'));
  const out = [], left = Object.keys(sc), used = {};
  while (left.length && out.length < n) {   // spread the picks: a second course for the same reason counts for less
    left.sort((a, b) => sc[b] - (used[top(b)] || 0) * 1.5 - (sc[a] - (used[top(a)] || 0) * 1.5)); const id = left.shift(), t = top(id); used[t] = (used[t] || 0) + 1; out.push({ id, why: t });
  }
  function top(id) { return why[id].slice().sort((a, b) => b[0] - a[0])[0][1]; }
  return out;
}
export function wizard(page, h) {
  if (!W) W = fresh(); const C = h.course, steps = ['Interests', 'Goals', 'Time', 'Spot check', 'Your courses'];
  const tile = (on, k, l, d) => `<button class="otile ${on ? 'on' : ''}" aria-pressed="${on}" data-k="${k}"><b>${esc(l)}</b>${d ? `<span>${esc(d)}</span>` : ''}</button>`;
  const shell = (title, lead, body, next, can = true, back = W.step > 0) => { page('', `<section class="onb"><div class="osteps" role="img" aria-label="Step ${W.step + 1} of ${steps.length}: ${steps[W.step]}">${steps.map((_, i) => `<i class="${i <= W.step ? 'on' : ''}"></i>`).join('')}</div><h1>${title}</h1><p class="lead">${lead}</p>${body}
    <div class="onav">${back ? '<button class="btn ghost" id="oback">Back</button>' : `<a class="btn ghost" href="#/library">Just browse</a>`}<button class="btn big" id="onext" ${can ? '' : 'disabled'}>${next}</button></div></section>`);
    const b = document.getElementById('oback'); if (b) b.onclick = () => { W.step--; draw(); }; return document.querySelector('.onb'); };
  const go = f => { document.getElementById('onext').onclick = f; };
  const toggle = (arr, k) => { const i = arr.indexOf(k); if (i >= 0) arr.splice(i, 1); else arr.push(k); };
  const step = n => { W.step = n; draw(); scrollTo(0, 0); };
  function draw() {
    if (W.step === 0) {
      const el = shell('What are you into?', 'Pick as many as you like. This shapes what we suggest, and you can change it any time.', `<div class="ogrid" id="og">${INTERESTS.map(([k, l, d]) => tile(W.int.includes(k), k, l, d)).join('')}</div><div id="osp"></div>`, 'Next', W.int.length > 0);
      const sp = () => { document.getElementById('osp').innerHTML = W.int.includes('sports') ? `<h2 class="sub">Which sports?</h2><div class="ochips">${SPORTS.map(([k, l]) => `<button class="chip ${W.sport.includes(k) ? 'on' : ''}" aria-pressed="${W.sport.includes(k)}" data-s="${k}">${l}</button>`).join('')}</div>` : ''; }; sp();
      el.onclick = e => { const t = e.target.closest('.otile'), s = e.target.closest('[data-s]'); if (t) { toggle(W.int, t.dataset.k); const on = W.int.includes(t.dataset.k); t.classList.toggle('on', on); t.setAttribute('aria-pressed', on); if (!W.int.includes('sports')) W.sport = []; sp(); document.getElementById('onext').disabled = !W.int.length; } if (s) { toggle(W.sport, s.dataset.s); sp(); } };
      go(() => { if (W.int.includes('sports') && !W.sport.length) W.sport = ['hockey', 'basketball']; step(1); });
    } else if (W.step === 1) {
      const el = shell('What would you like to get better at?', 'Be honest, nobody else sees this. We use it to fill the gaps that bother you most.', `<div class="ogrid two">${GAPS.map(([k, l]) => tile(W.gap.includes(k), k, l)).join('')}</div>`, W.gap.length ? 'Next' : 'Nothing in particular');
      el.onclick = e => { const t = e.target.closest('.otile'); if (!t) return; toggle(W.gap, t.dataset.k); const on = W.gap.includes(t.dataset.k); t.classList.toggle('on', on); t.setAttribute('aria-pressed', on); document.getElementById('onext').textContent = W.gap.length ? 'Next' : 'Nothing in particular'; }; go(() => step(2));
    } else if (W.step === 2) {
      const el = shell('How much time do you have each day?', 'A day counts toward your streak when you reach this. Small and steady beats big and rare.', `<div class="ogrid two">${TIME.map(([m, l, d]) => tile(W.min === m, m, l, d)).join('')}</div>`, 'Next');
      el.onclick = e => { const t = e.target.closest('.otile'); if (!t) return; W.min = +t.dataset.k; el.querySelectorAll('.otile').forEach(x => { x.classList.toggle('on', x === t); x.setAttribute('aria-pressed', x === t); }); }; go(() => { W.check = null; W.res = {}; step(3); });
    } else if (W.step === 3) check(); else results();
  }
  // one question from each of the likeliest courses; a miss points to a course worth taking
  async function check() {
    if (!W.check) {
      shell('A quick spot check', 'Six questions, no score. A wrong answer just tells us where a course would help.', '<p class="loading">Choosing your questions…</p>', 'Skip this'); go(() => step(4));
      const ids = recommend({ ...W, res: {} }, C, 6).map(x => x.id), qs = await Promise.all(ids.map(async id => { try { const c = await getCourse(id), ok = c.lessons.filter(l => l.level !== 'advanced').flatMap(l => l.questions.filter(q => q.type === 'short' && !q.img && !q.flag && !q.map && (q.choices || []).length > 2 && q.q.length < 130 && !/this lesson|the (text|example|lesson)/i.test(q.q))); const q = shuffle(ok)[0]; return q && { id, q, os: shuffle([q.a, ...q.choices.slice(0, 3)]) }; } catch (e) { return null; } }));
      if (W.step !== 3 || !document.querySelector('.onb')) return; W.check = qs.filter(Boolean); W.at = 0;
    }
    const x = W.check[W.at]; if (!x) return step(4);
    const el = shell('A quick spot check', `Question ${W.at + 1} of ${W.check.length}. No score: a miss just shows where a course would help.`, `<div class="egame"><p class="muted">${esc(C(x.id).title)}</p><h2 class="eask">${esc(x.q.q)}</h2><div class="eopts">${x.os.map((o, i) => `<button data-i="${i}">${esc(o)}</button>`).join('')}<button data-i="-1">I don't know</button></div></div>`, 'Skip the rest'); go(() => step(4));
    el.querySelector('.eopts').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const ok = x.os[+b.dataset.i] === x.q.a; W.res[x.id] = ok; el.querySelectorAll('.eopts button').forEach(o => { o.disabled = true; if (x.os[+o.dataset.i] === x.q.a) o.classList.add('good'); else if (o === b) o.classList.add('bad'); });
      if (!ok && x.q.why) el.querySelector('.eopts').insertAdjacentHTML('afterend', `<p class="muted">${esc(x.q.why)}</p>`); const n = document.getElementById('onext'); n.textContent = W.at < W.check.length - 1 ? 'Next question' : 'See my courses'; const nx = () => { W.at++; draw(); }; n.onclick = nx; n.focus(); };
  }
  async function results() {
    const rec = recommend(W, C, 9), decks = await getDecks(); if (!W.pick) W.pick = rec.slice(0, 3).map(x => x.id);
    const card = x => { const c = C(x.id), on = W.pick.includes(x.id); return `<button class="orec ${on ? 'on' : ''}" aria-pressed="${on}" data-id="${esc(x.id)}">${h.cover(c)}<span class="orb"><b>${esc(c.title)}</b><span>${esc(c.promise || '')}</span><small>${esc(x.why)}</small></span><i class="otick" aria-hidden="true"></i></button>`; };
    const el = shell('Your three courses', 'Picked from what you told us. Tap to swap any of them; three at a time is the limit, so each gets real attention.', `<div class="orecs">${rec.slice(0, 3).map(card).join('')}</div>${rec.length > 3 ? `<h2 class="sub">Also a good fit</h2><div class="orecs more">${rec.slice(3).map(card).join('')}</div>` : ''}${decks.some(d => W.pick.includes(d.course)) ? '<p class="muted">Some of these come with an encyclopedia deck of games. Look under Play.</p>' : ''}`, `Start with ${W.pick.length || 'no'} course${W.pick.length === 1 ? '' : 's'}`, W.pick.length > 0);
    el.onclick = e => { const b = e.target.closest('.orec'); if (!b) return; const id = b.dataset.id; if (!W.pick.includes(id) && W.pick.length >= 3) return say('Three at a time. Tap one you picked to swap it out first.'); toggle(W.pick, id); const on = W.pick.includes(id); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); const n = document.getElementById('onext'); n.disabled = !W.pick.length; n.textContent = `Start with ${W.pick.length || 'no'} course${W.pick.length === 1 ? '' : 's'}`; };
    go(() => { S.profile = { int: W.int, sport: W.sport, gap: W.gap, min: W.min, res: W.res || {} }; const old = S.enrolled.filter(id => !W.pick.includes(id)); S.paused = [...new Set([...(S.paused || []).filter(id => !W.pick.includes(id)), ...old])]; S.enrolled = [...W.pick]; S.active = W.pick[0]; S.goal.min = W.min; S.setup = true; S.day = null; save(); W = null; location.hash = '#/'; });
  }
  draw();
}
// the row on Explore: suggestions from the saved answers, leaving out courses already taken
export function forYou(course) { if (!S.profile) return []; return recommend(S.profile, course, 14).filter(x => !S.enrolled.includes(x.id) && !((course(x.id) || {}).lessons || []).every(l => passed(x.id, l.id))); }
