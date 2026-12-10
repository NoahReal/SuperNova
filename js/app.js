// Supernova: screens and flow. Six screens: Welcome, Today, Lesson, Review, Course, Settings (+ Religious Studies reference pages).
import { S, save, today, logToday, schedule, match, getIndex, getCourse, getRef, lessonKey, passed, courseStats, isOpen, dueQuestions, retained, resetAll, replaceState } from './core.js';
import { esc, photo, links, tree, treeDetail, courseMap } from './visuals.js';
import { tutorReady, grade, reexplain, setKey } from './tutor.js';
import { refPage, refHub, drillPage, drillAPI } from './reference.js';

const app = document.getElementById('app');
const MAXREV = 15;
const SN = window.SN = {};
let INDEX = [];

// ---------- theme ----------
function applyTheme() {
  const t = S.settings.theme || 'auto';
  const dark = t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
}
applyTheme(); matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);

// ---------- layout ----------
function nav(active) {
  const a = (h, l, k) => `<a href="${h}" class="${active === k ? 'on' : ''}">${l}</a>`;
  return `<header class="top"><div class="wrap"><a class="brand" href="#/">Supernova</a><nav>${a('#/', 'Today', 'today')}${a('#/courses', 'Courses', 'courses')}${a('#/settings', 'Settings', 'settings')}</nav></div></header>`;
}
function page(active, inner, cls = '') {
  app.innerHTML = nav(active) + `<main class="wrap ${cls}">${inner}</main><footer class="wrap foot"><a href="legacy/">Old version of Supernova</a></footer>`;
  window.scrollTo(0, 0);
}
const course = id => INDEX.find(c => c.id === id);
const minutes = (rev, les) => Math.max(5, Math.round(rev * 0.6 + (les ? 14 : 0)));

// ---------- router ----------
async function route() {
  INDEX = await getIndex();
  const h = location.hash.replace(/^#\/?/, ''), p = h.split('/').map(decodeURIComponent);
  if (!S.enrolled.length && !['welcome', 'settings', 'courses'].includes(p[0])) { location.hash = '#/welcome'; return; }
  try {
    if (!p[0]) return todayView();
    if (p[0] === 'welcome') return welcome();
    if (p[0] === 'courses') return coursesView();
    if (p[0] === 'settings') return settings();
    if (p[0] === 'session') return startSession(p[1]);
    if (p[0] === 'review') return reviewView(p[1]);
    if (p[0] === 'drill') return drillPage(p[1], page);
    if (p[0] === 'ref') return p[1] ? refPage(p[1], p[2], page) : refHub(page);
    if (p[0] === 'c' && p[2]) return lessonView(p[1], p[2]);
    if (p[0] === 'c') return courseView(p[1]);
  } catch (e) { console.error(e); page('', `<h1>Something went wrong</h1><p>${esc(e.message)}</p><p><a href="#/">Back to Today</a></p>`); return; }
  location.hash = '#/';
}
addEventListener('hashchange', route);

// ---------- Welcome: pick 1 to 3 courses ----------
let PICK = new Set();
function welcome() {
  PICK = new Set(S.enrolled);
  page('', `<section class="hero"><h1>What do you want to understand?</h1><p class="lead">Pick one to three courses. Each day you learn the next lesson, explain it in your own words, and review what you learned before. About 15 minutes a day.</p></section>
  <div class="cards">${INDEX.map(c => `<button class="ccard ${PICK.has(c.id) ? 'sel' : ''}" style="--accent:${c.accent}" onclick="SN.pick('${c.id}',this)">
    ${c.cover ? `<img src="${esc(c.cover.src)}" alt="" loading="lazy">` : ''}<div class="cbody"><h2>${esc(c.title)}</h2><p>${esc(c.promise)}</p><span class="muted">${c.lessons.length} lessons · ${c.units.length} units</span><span class="tick">Selected</span></div></button>`).join('')}</div>
  <p><button class="btn big" onclick="SN.enroll()">Start learning</button></p>`);
}
SN.pick = (id, el) => { if (PICK.has(id)) PICK.delete(id); else { if (PICK.size >= 3) return alert('Three at most. Depth beats breadth.'); PICK.add(id); } el.classList.toggle('sel', PICK.has(id)); };
SN.enroll = () => { if (!PICK.size) return alert('Pick at least one course.'); S.enrolled = [...PICK]; if (!S.enrolled.includes(S.active)) S.active = S.enrolled[0]; save(); location.hash = '#/'; };

// ---------- Today ----------
async function todayView() {
  const cid = S.enrolled.includes(S.active) ? S.active : S.enrolled[0];
  const full = await getCourse(cid), st = courseStats(full), due = dueQuestions(full).slice(0, MAXREV);
  const sess = S.sess && S.sess.date === today() && S.sess.cid === cid ? S.sess : null;
  const newDone = sess && sess.newDone, doneToday = newDone && !due.length;
  const others = S.enrolled.filter(x => x !== cid);
  const ret = retained(full);
  const days = Object.keys(S.log).filter(d => d > new Date(Date.now() - 7 * 864e5).toLocaleDateString('en-CA')).length;
  page('today', `<p class="eyebrow">${esc(full.title)}</p>
  ${doneToday ? `<section class="session done"><h1>Done for today.</h1><p>You reviewed what was due and learned a new lesson. Tomorrow, the reviews will be waiting at the right moment.</p>${st.next ? `<button class="btn ghost" onclick="SN.more('${cid}')">One more lesson</button>` : ''}</section>`
  : `<section class="session"><h1>${due.length ? `${due.length} review${due.length > 1 ? 's' : ''}${st.next && !newDone ? ', then a new lesson' : ''}` : st.next ? 'Today’s lesson' : 'Course complete'}</h1>
    ${st.next ? `<p class="next"><span class="muted">Lesson ${full.lessons.indexOf(st.next) + 1} of ${st.total}</span><br><b>${esc(st.next.title)}</b></p>` : `<p>You have passed every lesson. Keep reviewing so it stays with you.</p>`}
    <p class="muted">About ${minutes(due.length, st.next && !newDone)} minutes</p>
    ${due.length || st.next ? `<button class="btn big" onclick="location.hash='#/session/${cid}'">${sess ? 'Continue' : 'Start'}</button>` : ''}</section>`}
  <section class="progress"><div><b>${st.done}</b><span>of ${st.total} lessons understood</span></div><div><b>${ret.n}</b><span>ideas you can still explain${ret.t ? ` (of ${ret.t})` : ''}</span></div><div><b>${days}</b><span>days studied this week</span></div></section>
  <p><a href="#/c/${cid}">Open the course: units, course map${cid === 'religions' ? ', reference and scripture drills' : ''}</a></p>
  ${others.length ? `<h2 class="sub">Your other courses</h2><div class="rows">${others.map(o => { const c = course(o); return `<div class="row"><div><b>${esc(c.title)}</b></div><button class="btn ghost" onclick="SN.active('${o}')">Study this today</button></div>`; }).join('')}</div>` : ''}`);
}
SN.active = id => { S.active = id; save(); todayView(); };
SN.more = cid => { S.sess.newDone = false; save(); location.hash = '#/session/' + cid; };

// ---------- daily session: reviews, then the next lesson, then done ----------
async function startSession(cid) {
  const full = await getCourse(cid);
  if (!S.sess || S.sess.date !== today() || S.sess.cid !== cid) { S.sess = { date: today(), cid, newDone: false, started: Date.now() }; save(); }
  const due = dueQuestions(full);
  if (due.length) { location.hash = `#/review/${cid}`; return; }
  const st = courseStats(full);
  if (st.next && !S.sess.newDone) { location.hash = `#/c/${cid}/${st.next.id}`; return; }
  location.hash = '#/';
}

// ---------- Courses (enrol / leave) ----------
function coursesView() {
  page('courses', `<h1>Courses</h1><p class="lead">You can take up to three at a time. Your home only shows the ones you take.</p>
  <div class="rows">${INDEX.map(c => { const on = S.enrolled.includes(c.id); return `<div class="row big" style="--accent:${c.accent}"><div><a href="#/c/${c.id}"><b>${esc(c.title)}</b></a><p class="muted">${esc(c.promise)}</p><span class="muted">${c.lessons.length} lessons</span></div>
    <button class="btn ${on ? 'ghost' : ''}" onclick="SN.toggle('${c.id}')">${on ? 'Leave' : 'Take this course'}</button></div>`; }).join('')}</div>`);
}
SN.toggle = id => { const i = S.enrolled.indexOf(id); if (i >= 0) S.enrolled.splice(i, 1); else { if (S.enrolled.length >= 3) return alert('Three courses at most.'); S.enrolled.push(id); } if (!S.enrolled.includes(S.active)) S.active = S.enrolled[0] || null; save(); coursesView(); };

// ---------- Course page ----------
async function courseView(cid) {
  const c = await getCourse(cid), st = courseStats(c);
  const unitHTML = c.units.map((u, ui) => { const ls = c.lessons.map((l, i) => ({ l, i })).filter(x => x.l.unit === u.id);
    return `<section class="unit"><p class="eyebrow">Unit ${ui + 1}</p><h2>${esc(u.title)}</h2><p class="muted">${esc(u.question)}</p><ol class="lessons">${ls.map(({ l, i }) => {
      const ok = passed(cid, l.id), open = isOpen(c, i), nx = st.next && st.next.id === l.id;
      return `<li class="${ok ? 'ok' : nx ? 'nx' : open ? '' : 'lock'}"><span class="num">${i + 1}</span>${open || ok ? `<a href="#/c/${cid}/${l.id}">${esc(l.title)}</a>` : `<span>${esc(l.title)}</span>`}<span class="st">${ok ? 'Understood' : nx ? 'Next' : open ? '' : 'Locked'}</span></li>`; }).join('')}</ol></section>`; }).join('');
  page('courses', `<div class="chead" style="--accent:${c.accent}"><p class="eyebrow">Course</p><h1>${esc(c.title)}</h1><p class="lead">${esc(c.promise)}</p>
  <div class="bar"><div style="width:${st.done / st.total * 100}%"></div></div><p class="muted">${st.done} of ${st.total} lessons understood</p>
  ${st.next ? `<a class="btn" href="#/c/${cid}/${st.next.id}">${st.done ? 'Continue' : 'Start'}: ${esc(st.next.title)}</a>` : ''} ${dueQuestions(c).length ? `<a class="btn ghost" href="#/review/${cid}">Review (${dueQuestions(c).length} due)</a>` : ''}</div>
  ${cid === 'religions' ? `<section class="refbox"><h2>Reference</h2><p class="muted">Go deeper alongside the lessons.</p><div class="refgrid">
    <a href="#/ref/religions">Religions in depth</a><a href="#/ref/scripture">Scriptures in order: drills</a><a href="#/ref/trees">Denomination trees</a><a href="#/ref/timeline">Timeline</a><a href="#/ref/figures">407 figures</a><a href="#/ref/texts">Texts in context</a></div></section>` : ''}
  <h2 class="sub">Course map</h2>${courseMap(c)}${unitHTML}`);
}

// ---------- Lesson ----------
let L = null; // the check in progress
async function lessonView(cid, lid) {
  const c = await getCourse(cid), idx = c.lessons.findIndex(l => l.id === lid), l = c.lessons[idx];
  if (!l) { location.hash = `#/c/${cid}`; return; }
  if (!isOpen(c, idx) && !passed(cid, lid)) { page('courses', `<p class="eyebrow">${esc(c.title)}</p><h1>${esc(l.title)}</h1><p>This lesson opens after you pass the one before it.</p><a class="btn" href="#/c/${cid}/${courseStats(c).next.id}">Go to your next lesson</a>`); return; }
  const unit = c.units.find(u => u.id === l.unit), ref = l.visuals.some(v => v.kind === 'tree') ? await getRef() : null;
  const vis = k => l.visuals.filter(v => v.kind === k);
  const sec = (s, i) => `<section class="lsec"><h2>${esc(s.h)}</h2>${s.p.map(p => `<p>${esc(p)}</p>`).join('')}<button class="linkbtn" onclick="SN.reex(${i},this)">Explain this differently</button><div class="reex"></div></section>`;
  const sections = l.sections.map((s, i) => sec(s, i) + (i === 0 ? vis('photo').map(photo).join('') : i === 2 ? vis('tree').map(v => tree(ref, v.arg)).join('') : ''));
  const br = l.bridge ? l.bridge.split('/') : null, brc = br && course(br[0]);
  L = { c, l, cid, lid, step: 'read' };
  page('courses', `<article class="lesson" style="--accent:${c.accent}"><p class="eyebrow"><a href="#/c/${cid}">${esc(c.title)}</a> · ${esc(unit.title)} · Lesson ${idx + 1} of ${c.lessons.length}</p>
  <h1>${esc(l.title)}</h1>${passed(cid, lid) ? '<p class="badge">You passed this lesson</p>' : ''}
  ${sections.join('')}
  ${vis('links').length ? links(c, l) : ''}
  ${l.reference || l.drills.length || brc ? `<aside class="more"><h3>Go further</h3>${l.reference ? `<a href="#/ref/religions/${l.reference}">Read the full ${esc(l.reference.charAt(0).toUpperCase() + l.reference.slice(1))} page</a>` : ''}${l.drills.map(d => `<a href="#/drill/${d}">Practise a list in order: ${esc(d)}</a>`).join('')}${brc ? `<a href="#/c/${br[0]}/${br[1]}">Also in ${esc(brc.title)}: ${esc((brc.lessons.find(x => x.id === br[1]) || {}).title || '')}</a>` : ''}</aside>` : ''}
  <section id="check" class="check"></section></article>`, 'narrow');
  renderCheck();
}
SN.reex = async (i, btn) => {
  const box = btn.nextElementSibling; box.textContent = 'Thinking…';
  try { const t = await reexplain(L.l, L.l.sections[i]); box.innerHTML = t ? `<p>${esc(t)}</p>` : `<p class="muted">Add an Anthropic API key in Settings to use the tutor (it works without one inside Claude).</p>`; } catch (e) { box.textContent = e.message; }
};

// Check flow: explain it back first, then each question, then result. Wrong answers are retried after re-reading.
function renderCheck() {
  const el = document.getElementById('check'); if (!el) return;
  const qs = L.l.questions, ei = qs.findIndex(q => q.type === 'explain');
  if (L.step === 'read') { el.innerHTML = `<h2>Check your understanding</h2><p class="muted">First explain the idea in your own words, then answer ${qs.length - 1} questions from memory. You pass when every answer is right; anything you miss, you re-read and try again.</p><button class="btn big" onclick="SN.begin()">Start the check</button>`; return; }
  if (L.step === 'q') {
    const i = L.order[L.pos], q = qs[i];
    el.innerHTML = `<p class="muted">${L.retry ? 'Second try' : 'Question'} ${L.pos + 1} of ${L.order.length}</p>` + qView(q, L.cur, 'L');
    focusInput(); return;
  }
  if (L.step === 'result') {
    const wrong = L.order.filter(i => !L.ok[i]);
    if (!wrong.length) {
      const key = lessonKey(L.cid, L.lid), first = !passed(L.cid, L.lid);
      S.lessons[key] = { ...(S.lessons[key] || {}), passed: (S.lessons[key] || {}).passed || Date.now(), tries: ((S.lessons[key] || {}).tries || 0) + 1 };
      if (first) qs.forEach((q, i) => { S.q[`${L.cid}/${L.lid}/${i}`] = schedule(null, L.firstTry[i] ? 3 : 1); });
      if (first) logToday('lessons');
      const inSess = S.sess && S.sess.date === today() && S.sess.cid === L.cid; if (inSess && first) S.sess.newDone = true;
      save();
      const nx = courseStats(L.c).next;
      el.innerHTML = `<div class="pass"><h2>Lesson passed</h2><p>${Object.values(L.firstTry).filter(Boolean).length} of ${qs.length} right the first time. These questions will come back in your reviews over the next days and weeks, which is what makes them stick.</p>
      <div class="actions">${inSess && first ? `<a class="btn" href="#/">Finish today’s session</a>` : nx ? `<a class="btn" href="#/c/${L.cid}/${nx.id}">Next lesson: ${esc(nx.title)}</a>` : ''}<a class="btn ghost" href="#/c/${L.cid}">Back to the course</a></div></div>`;
      return;
    }
    const srcs = [...new Set(wrong.map(i => (qs[i].from || {}).section).filter(Boolean))];
    el.innerHTML = `<div class="retry"><h2>Almost: ${wrong.length} to try again</h2><p>Re-read ${srcs.length ? srcs.map(s => `<b>${esc(s)}</b>`).join(' and ') : 'the lesson above'}, then answer ${wrong.length > 1 ? 'those questions' : 'that question'} again.</p><button class="btn" onclick="SN.retry()">Try ${wrong.length > 1 ? 'them' : 'it'} again</button></div>`;
  }
}
SN.begin = () => { const qs = L.l.questions, ei = qs.findIndex(q => q.type === 'explain'); L.order = [ei, ...qs.map((_, i) => i).filter(i => i !== ei)].filter(i => i >= 0); L.pos = 0; L.ok = {}; L.firstTry = {}; L.retry = false; L.step = 'q'; L.cur = fresh(qs[L.order[0]]); renderCheck(); document.getElementById('check').scrollIntoView({ behavior: 'smooth' }); };
SN.retry = () => { L.order = L.order.filter(i => !L.ok[i]); L.pos = 0; L.retry = true; L.step = 'q'; L.cur = fresh(L.l.questions[L.order[0]]); renderCheck(); };
function lNext() { L.pos++; if (L.pos >= L.order.length) { L.step = 'result'; } else L.cur = fresh(L.l.questions[L.order[L.pos]]); renderCheck(); document.getElementById('check').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
function lDone(ok) { const i = L.order[L.pos]; L.ok[i] = ok; if (!L.retry) L.firstTry[i] = ok; }

// ---------- one question (shared by lessons and reviews) ----------
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function fresh(q) { return { q, typed: '', state: 'ask', verdict: null, hinted: false, picked: [], sh: q.type === 'order' ? shuffle(q.items.map((_, i) => i)) : null, choices: null, fb: '' }; }
function focusInput() { setTimeout(() => { const i = document.querySelector('.qbox textarea, .qbox input'); if (i) i.focus(); }, 40); }
function explanation(q) {
  if (q.why) return `<p>${esc(q.why)}</p>`;
  if (q.from) return `<p class="from"><span class="muted">From the lesson, ${esc(q.from.section)}:</span> ${esc(q.from.text)}</p>`;
  return '';
}
function qView(q, st, who) {
  const answer = q.type === 'explain' ? q.model : q.type === 'order' ? q.items.join(' → ') : q.a;
  let body = '';
  if (q.type === 'order') {
    body = `<div class="order">${st.sh.map(k => { const p = st.picked.indexOf(k); return `<button class="opt ${p >= 0 ? 'sel' : ''}" ${p >= 0 || st.state !== 'ask' ? 'disabled' : ''} onclick="SN.ord('${who}',${k})">${p >= 0 ? `<span class="n">${p + 1}</span>` : ''}${esc(q.items[k])}</button>`; }).join('')}</div>${st.state === 'ask' && st.picked.length ? `<button class="linkbtn" onclick="SN.ordReset('${who}')">Start over</button>` : ''}`;
  } else if (st.choices) {
    body = `<div class="opts">${st.choices.map(ch => `<button class="opt ${st.state !== 'ask' ? (ch === q.a ? 'right' : ch === st.typed ? 'wrong' : '') : ''}" ${st.state !== 'ask' ? 'disabled' : ''} onclick="SN.choose('${who}',this.textContent)">${esc(ch)}</button>`).join('')}</div>`;
  } else {
    const big = q.type === 'explain' || q.type === 'recall';
    body = big ? `<textarea rows="${q.type === 'explain' ? 5 : 3}" ${st.state !== 'ask' ? 'disabled' : ''} placeholder="${q.type === 'explain' ? 'Two to four sentences in your own words' : 'Your answer, from memory'}">${esc(st.typed)}</textarea>`
      : `<input autocomplete="off" ${st.state !== 'ask' ? 'disabled' : ''} placeholder="Type your answer from memory" value="${esc(st.typed)}" onkeydown="if(event.key==='Enter')SN.submit('${who}')">`;
    if (st.state === 'ask') body += `<div class="actions"><button class="btn" onclick="SN.submit('${who}')">Check</button>${q.choices && q.choices.length ? `<button class="linkbtn" onclick="SN.hint('${who}')">Show choices instead</button>` : ''}<button class="linkbtn" onclick="SN.dunno('${who}')">I don't know</button></div>`;
  }
  let fb = '';
  if (st.state === 'judge') fb = `<div class="fb"><p>The answer: <b>${esc(answer)}</b></p>${explanation(q)}${st.fb ? `<p class="tutorfb">${esc(st.fb)}</p>` : ''}<p>Did your answer get the main point?</p><div class="actions"><button class="btn" onclick="SN.self('${who}',true)">Yes</button><button class="btn ghost" onclick="SN.self('${who}',false)">No</button></div></div>`;
  if (st.state === 'done') fb = `<div class="fb ${st.verdict ? 'ok' : 'bad'}"><p><b>${st.verdict ? 'Right.' : 'Not quite.'}</b> ${st.verdict && q.type !== 'explain' ? '' : `The answer: <b>${esc(answer)}</b>`}</p>${st.fb ? `<p class="tutorfb">${esc(st.fb)}</p>` : ''}${explanation(q)}<button class="btn" onclick="SN.next('${who}')">Next</button></div>`;
  if (st.state === 'wait') fb = `<div class="fb"><p class="muted">Checking with the tutor…</p></div>`;
  return `<div class="qbox"><p class="q">${esc(q.q)}</p>${body}${fb}</div>`;
}
const CUR = who => who === 'L' ? L.cur : RV.cur;
const rerenderQ = who => who === 'L' ? renderCheck() : renderReview();
const lessonOf = who => who === 'L' ? L.l : RV.list[RV.i].lesson;
SN.submit = async who => {
  const st = CUR(who), q = st.q, el = document.querySelector('.qbox textarea, .qbox input');
  st.typed = el ? el.value.trim() : '';
  if (q.type === 'explain' && st.typed.split(/\s+/).filter(Boolean).length < 8) return alert('Write at least a couple of sentences.');
  if (!st.typed) return alert('Type an answer, or choose "I don\'t know".');
  if (q.type === 'short') { const m = match(st.typed, [q.a, ...(q.accept || [])]); if (m !== -1) return finishQ(who, m === 1); }
  if (await tutorReady()) { st.state = 'wait'; rerenderQ(who); try { const g = await grade(lessonOf(who), q.q, q.type === 'explain' ? q.model : q.a, st.typed); if (g && g.ok !== null) { st.fb = g.feedback; return finishQ(who, g.ok); } if (g) st.fb = g.feedback; } catch (e) { st.fb = e.message; } }
  st.state = 'judge'; rerenderQ(who);
};
SN.dunno = who => { const st = CUR(who); st.typed = ''; finishQ(who, false); };
SN.hint = who => { const st = CUR(who); st.hinted = true; st.choices = shuffle([st.q.a, ...st.q.choices]); rerenderQ(who); };
SN.choose = (who, t) => { const st = CUR(who); st.typed = t; finishQ(who, t === st.q.a); };
SN.self = (who, y) => finishQ(who, y);
SN.ord = (who, k) => { const st = CUR(who); st.picked.push(k); if (st.picked.length === st.q.items.length) finishQ(who, st.picked.every((v, i) => v === i)); else rerenderQ(who); };
SN.ordReset = who => { CUR(who).picked = []; rerenderQ(who); };
function finishQ(who, ok) { const st = CUR(who); st.state = 'done'; st.verdict = ok; if (who === 'L') lDone(ok); else rvDone(ok); rerenderQ(who); }
SN.next = who => who === 'L' ? lNext() : rvNext();

// ---------- Review ----------
let RV = null;
async function reviewView(cid) {
  const c = await getCourse(cid), list = dueQuestions(c).slice(0, MAXREV);
  const inSess = S.sess && S.sess.date === today() && S.sess.cid === cid;
  RV = { c, cid, list, i: 0, right: 0, inSess, cur: list.length ? fresh(list[0].q) : null };
  page('today', `<div class="review" id="rv"></div>`, 'narrow');
  renderReview();
}
function renderReview() {
  const el = document.getElementById('rv'); if (!el) return;
  if (!RV.list.length || RV.i >= RV.list.length) {
    const st = courseStats(RV.c), more = RV.inSess && st.next && !S.sess.newDone;
    el.innerHTML = `<p class="eyebrow">${esc(RV.c.title)} · Review</p><h1>${RV.list.length ? 'Reviews done' : 'Nothing to review'}</h1>${RV.list.length ? `<p>${RV.right} of ${RV.list.length} remembered.</p>` : '<p>Reviews appear here as lessons you passed come due.</p>'}
    <div class="actions">${more ? `<a class="btn big" href="#/c/${RV.cid}/${st.next.id}">Now today’s lesson: ${esc(st.next.title)}</a>` : `<a class="btn" href="#/">Back to Today</a>`}</div>`;
    return;
  }
  const item = RV.list[RV.i];
  el.innerHTML = `<p class="eyebrow">${esc(RV.c.title)} · Review ${RV.i + 1} of ${RV.list.length}</p><div class="bar thin"><div style="width:${RV.i / RV.list.length * 100}%"></div></div>
  <p class="muted">From: <a href="#/c/${RV.cid}/${item.lesson.id}">${esc(item.lesson.title)}</a></p>${qView(item.q, RV.cur, 'R')}`;
  focusInput();
}
function rvDone(ok) {
  const item = RV.list[RV.i], prev = S.q[item.key];
  const g = ok ? (RV.cur.hinted ? 2 : 3) : 1;
  S.q[item.key] = { ...schedule(prev, g), failedLast: !ok };
  if (ok) RV.right++;
  logToday('reviews'); if (ok) logToday('remembered'); save();
}
function rvNext() { RV.i++; RV.cur = RV.i < RV.list.length ? fresh(RV.list[RV.i].q) : null; renderReview(); window.scrollTo(0, 0); }

// ---------- Settings ----------
function settings() {
  const lessonsDone = Object.values(S.lessons).filter(x => x.passed).length, revs = Object.values(S.log).reduce((a, d) => a + (d.reviews || 0), 0);
  page('settings', `<h1>Settings</h1>
  <section class="set"><h2>Your progress</h2><p>${lessonsDone} lessons passed, ${revs} reviews answered, ${Object.keys(S.log).length} days studied.</p>
   <div class="actions"><button class="btn ghost" onclick="SN.export()">Download a backup</button><label class="btn ghost">Restore a backup<input type="file" accept=".json" hidden onchange="SN.import(this.files[0])"></label></div></section>
  <section class="set"><h2>Courses</h2><p><a href="#/courses">Choose your courses</a> (up to three).</p></section>
  <section class="set"><h2>AI tutor</h2><p class="muted">The tutor grades your written answers and explains sections differently. Inside Claude it needs nothing. Anywhere else, paste an Anthropic API key: it stays in this browser and is sent only to Anthropic.</p>
   <input id="tk" type="password" placeholder="${S.settings.tutorKey ? 'Key saved. Paste a new one to replace it.' : 'sk-ant-…'}"><select id="tm"><option value="claude-haiku-5-5">Fast (Haiku)</option><option value="claude-sonnet-5-5" ${S.settings.tutorModel === 'claude-sonnet-5-5' ? 'selected' : ''}>Thorough (Sonnet)</option></select>
   <div class="actions"><button class="btn" onclick="SN.saveKey()">Save</button>${S.settings.tutorKey ? '<button class="btn ghost" onclick="SN.forgetKey()">Remove key</button>' : ''}</div></section>
  <section class="set"><h2>Appearance</h2><select onchange="SN.theme(this.value)">${['auto', 'light', 'dark'].map(t => `<option value="${t}" ${S.settings.theme === t ? 'selected' : ''}>${t === 'auto' ? 'Match my device' : t === 'light' ? 'Light' : 'Dark'}</option>`).join('')}</select></section>
  <section class="set"><h2>Start over</h2><p class="muted">Deletes all progress in this browser. Download a backup first if you might want it.</p><button class="btn ghost" onclick="SN.reset()">Delete all progress</button></section>`);
}
SN.export = () => { const b = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `supernova-backup-${today()}.json`; a.click(); };
SN.import = f => f && f.text().then(t => { try { const o = JSON.parse(t); if (o.v !== 2) throw 0; replaceState(o); alert('Backup restored.'); location.hash = '#/'; } catch (e) { alert('That file is not a Supernova backup.'); } });
SN.saveKey = () => { const k = document.getElementById('tk').value.trim(); setKey(k || S.settings.tutorKey, document.getElementById('tm').value); alert('Saved.'); settings(); };
SN.forgetKey = () => { setKey(''); settings(); };
SN.theme = t => { S.settings.theme = t; save(); applyTheme(); };
SN.reset = () => { if (confirm('Delete all progress in this browser?')) { resetAll(); location.hash = '#/welcome'; } };

// tree taps
document.addEventListener('click', async e => { const g = e.target.closest('.tn'); if (!g) return; const ref = await getRef(); const box = g.closest('figure').querySelector('.treedetail'); box.innerHTML = treeDetail(ref, g.dataset.rel, g.dataset.id); });
drillAPI(SN);
route();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
