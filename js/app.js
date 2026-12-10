// Supernova: screens and flow. Six screens: Welcome, Today, Lesson, Review, Course, Settings (+ Religious Studies reference pages).
import { S, save, today, logToday, schedule, match, getIndex, getCourse, getRef, lessonKey, passed, courseStats, isOpen, dueQuestions, connections, retained, resetAll, replaceState } from './core.js';
import { esc, photo, links, tree, treeDetail, courseMap, cmap, worldMap, getWorld, coverArt, nova } from './visuals.js';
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
  return `<header class="top"><div class="wrap"><a class="brand" href="#/">Supernova</a><nav>${a('#/', 'Home', 'today')}${a('#/library', 'Library', 'library')}${a('#/courses', 'My courses', 'courses')}${a('#/progress', 'Progress', 'progress')}${a('#/settings', 'Settings', 'settings')}</nav></div></header>`;
}
function page(active, inner, cls = '') {
  app.innerHTML = nav(active) + `<main class="wrap ${cls}">${inner}</main><footer class="wrap foot"><a href="https://noahreal.github.io/SuperNova/legacy/">Old version of Supernova</a> · <a href="https://github.com/NoahReal/SuperNova">Source on GitHub</a></footer>`;
  window.scrollTo(0, 0);
}
const course = id => INDEX.find(c => c.id === id);
const groupOf = c => c.imported ? c.group : 'Deep course';
const cover = (c, label) => c.cover ? `<img src="${esc(c.cover.src)}" alt="" loading="lazy">` : coverArt(c, label);
const minutes = (rev, les) => Math.max(5, Math.round(rev * 0.6 + (les ? 14 : 0)));

// ---------- router ----------
async function route() {
  INDEX = await getIndex();
  const h = location.hash.replace(/^#\/?/, ''), p = h.split('/').map(decodeURIComponent);
  if (!S.enrolled.length && !['welcome', 'settings', 'courses', 'library', 'progress', 'c'].includes(p[0])) { location.hash = S.paused.length ? '#/courses' : '#/welcome'; return; }
  try {
    if (!p[0]) return todayView();
    if (p[0] === 'welcome') return welcome();
    if (p[0] === 'courses') return coursesView();
    if (p[0] === 'library') return libraryView();
    if (p[0] === 'progress') return progressView();
    if (p[0] === 'settings') return settings();
    if (p[0] === 'session') return startSession(p[1]);
    if (p[0] === 'review') return reviewView(p[1]);
    if (p[0] === 'unit') return unitTest(p[1], p[2]);
    if (p[0] === 'final') return finalTest(p[1]);
    if (p[0] === 'timeline') return timelineView(p[1]);
    if (p[0] === 'people') return peopleView(p[1], p[2]);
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
// All courses, grouped by subject. Deep courses (hand-written, with photos and reference pages) come first.
function groups(list) {
  const out = new Map();
  list.forEach(c => { const g = c.imported ? c.group : 'Deep courses'; if (!out.has(g)) out.set(g, []); out.get(g).push(c); });
  return [...out.entries()];
}
// ---------- the course library: search, subject chips and a grid of cards ----------
let LIBG = 'All';
function status(c) {
  if (S.enrolled.includes(c.id)) return 'taking';
  if ((S.paused || []).includes(c.id)) return 'paused';
  const st = courseStats(c); return st.done === st.total && st.total ? 'done' : st.done ? 'started' : '';
}
const STATUS = { taking: 'Taking', paused: 'Paused', done: 'Completed', started: 'Started' };
function libCard(c, mode) {
  const st = courseStats(c), s = status(c), pct = st.total ? Math.round(st.done / st.total * 100) : 0, g = c.imported ? c.group : 'Deep courses';
  const inner = `<span class="lcover">${cover(c, g)}</span>
    <span class="lbody"><b>${esc(c.title)}</b><span class="muted">${c.lessons.length} lessons · ${c.units.length} units</span>
    ${st.done ? `<span class="lbar"><i style="width:${pct}%"></i></span>` : ''}${s ? `<span class="lstat ${s}">${STATUS[s]}${st.done && s !== 'done' ? ' · ' + pct + '%' : ''}</span>` : ''}</span>`;
  const data = `data-id="${c.id}" data-title="${esc((c.title + ' ' + g).toLowerCase())}" data-group="${esc(g)}" style="--accent:${c.accent}"`;
  if (mode === 'pick') return `<button class="lcard ${PICK.has(c.id) ? 'sel' : ''}" ${data} aria-pressed="${PICK.has(c.id)}" onclick="SN.pick('${c.id}',this)">${inner}<span class="box" aria-hidden="true"></span></button>`;
  const act = s === 'taking' ? `<a class="btn small" href="#/c/${c.id}">Continue</a>` : s === 'paused' ? `<button class="btn small" onclick="SN.resume('${c.id}')">Resume</button>`
    : `<button class="btn small ghost" onclick="SN.toggle('${c.id}')">Take</button>`;
  return `<div class="lcard" ${data}><a class="lmain" href="#/c/${c.id}">${inner}</a><div class="lacts">${act}</div></div>`;
}
function library(list, mode) {
  const gs = groups(list);
  if (!gs.some(([g]) => g === LIBG)) LIBG = 'All';
  return `<div class="lib"><div class="finder"><input type="search" id="find" placeholder="Search ${list.length} courses" oninput="SN.find(this.value)" aria-label="Search courses"></div>
  <div class="chips" role="group" aria-label="Subjects">${[['All', list], ...gs].map(([g, cs]) => `<button class="chip ${g === LIBG ? 'on' : ''}" data-g="${esc(g)}" aria-pressed="${g === LIBG}" onclick="SN.libGroup(this,'${esc(g)}')">${esc(g)} <span>${cs.length}</span></button>`).join('')}</div>
  <div class="shelves">${gs.map(([g, cs]) => `<section class="shelf"><div class="shelfhead"><h3>${esc(g)}</h3><button class="linkbtn" onclick="SN.libGroup(document.querySelector('.chip[data-g=&quot;${esc(g)}&quot;]'),'${esc(g)}')">See all ${cs.length}</button></div><div class="lrow">${cs.map(c => libCard(c, mode)).join('')}</div></section>`).join('')}</div>
  <div class="lgrid">${list.map(c => libCard(c, mode)).join('')}</div><p class="muted lnone" hidden>No course matches that search.</p></div>`;
}
SN.libGroup = (btn, g) => { LIBG = g; document.querySelectorAll('.chips .chip').forEach(b => { b.classList.toggle('on', b === btn); b.setAttribute('aria-pressed', b === btn); }); SN.find(document.getElementById('find').value); };
SN.find = v => {
  const q = v.trim().toLowerCase(); let n = 0;
  const shelves = LIBG === 'All' && !q, sh = document.querySelector('.shelves'), gr = document.querySelector('.lgrid');
  if (sh) sh.hidden = !shelves; if (gr) gr.hidden = shelves;
  if (shelves) { const none = document.querySelector('.lnone'); if (none) none.hidden = true; return; }
  document.querySelectorAll('.lgrid .lcard').forEach(el => { const show = (LIBG === 'All' || q || el.dataset.group === LIBG) && (!q || el.dataset.title.includes(q)); el.hidden = !show; if (show) n++; });
  const none = document.querySelector('.lnone'); if (none) none.hidden = n > 0;
};
function welcome() {
  PICK = new Set(S.enrolled);
  const deep = INDEX.filter(c => !c.imported), lessons = INDEX.reduce((n, c) => n + c.lessons.length, 0);
  page('', `<section class="landing"><div class="ltext"><p class="eyebrow">Supernova</p><h1>Understand the world, one idea a day.</h1>
    <p class="lead">${INDEX.length} courses and ${lessons.toLocaleString()} lessons, from empires and religions to physics and finance. Learn a lesson, explain it in your own words, and let spaced review keep it for good.</p>
    <p><a class="btn big" href="#pickhere" onclick="document.getElementById('pickhere').scrollIntoView({behavior:'smooth'});return false">Choose your courses</a></p></div>
    <div class="lart">${nova(260)}</div></section>
  <section class="how">${[['1', 'Learn', 'A short lesson with a picture, map or diagram. About ten minutes.'], ['2', 'Explain', 'Say it back in your own words, then answer a few questions. Miss one and you re-read and try again.'], ['3', 'Keep it', 'Reviews come back at the moment you are about to forget, so ideas stay for years.']].map(([n, t, d]) => `<div class="step"><span class="num">${n}</span><h3>${t}</h3><p class="muted">${d}</p></div>`).join('')}</section>
  <h2 class="sub">Start with a deep course</h2>
  <div class="feature">${deep.map(c => `<a class="fcard" href="#/c/${c.id}" style="--accent:${c.accent}">${cover(c)}<span><b>${esc(c.title)}</b><span class="muted">${c.lessons.length} lessons</span></span></a>`).join('')}</div>
  <h2 class="sub" id="pickhere">Pick up to three</h2>
  ${library(INDEX, 'pick')}
  <div class="startbar"><span class="muted" id="pickn">${PICK.size} of 3 picked</span><button class="btn big" onclick="SN.enroll()">Start learning</button></div>`);
  SN.find('');
}
SN.pick = (id, el) => { if (PICK.has(id)) PICK.delete(id); else { if (PICK.size >= 3) return alert('Three at most. Depth beats breadth.'); PICK.add(id); } document.querySelectorAll(`.lcard[data-id="${id}"]`).forEach(e => { e.classList.toggle('sel', PICK.has(id)); e.setAttribute('aria-pressed', PICK.has(id)); }); const n = document.getElementById('pickn'); if (n) n.textContent = PICK.size + ' of 3 picked'; };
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
  const hr = new Date().getHours(), greet = hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening';
  const strip = Array.from({ length: 14 }, (_, i) => { const d = new Date(Date.now() - (13 - i) * 864e5).toLocaleDateString('en-CA'); return `<i class="${S.log[d] ? 'on' : ''}${i === 13 ? ' today' : ''}" title="${d}"></i>`; }).join('');
  page('today', `<section class="homehead"><div><h1 class="greet">${greet}.</h1><p class="muted">${new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })} · ${streakDays()} day streak</p></div><div class="strip" aria-label="Days studied in the last two weeks">${strip}</div></section>
  <div class="sesswrap" style="--accent:${full.accent}"><div class="sesscover">${cover(course(cid))}</div><div class="sessmain">
  <p class="eyebrow">${esc(full.title)}</p>
  ${doneToday ? `<section class="session done"><h1>Done for today.</h1><p>You reviewed what was due and learned a new lesson. Tomorrow, the reviews will be waiting at the right moment.</p>${st.next ? `<button class="btn ghost" onclick="SN.more('${cid}')">One more lesson</button>` : ''}</section>`
  : `<section class="session"><h1>${due.length ? `${due.length} review${due.length > 1 ? 's' : ''}${st.next && !newDone ? ', then a new lesson' : ''}` : st.next ? 'Today’s lesson' : 'Course complete'}</h1>
    ${st.next ? `<p class="next"><span class="muted">Lesson ${full.lessons.indexOf(st.next) + 1} of ${st.total}</span><br><b>${esc(st.next.title)}</b></p>` : `<p>You have passed every lesson. Keep reviewing so it stays with you.</p>`}
    <p class="muted">About ${minutes(due.length, st.next && !newDone)} minutes</p>
    ${due.length || st.next ? `<button class="btn big" onclick="location.hash='#/session/${cid}'">${sess ? 'Continue' : 'Start'}</button>` : ''}</section>`}</div></div>
  <h2 class="sub">My courses <a class="more" href="#/library">Library</a></h2>
  <div class="mcards">${S.enrolled.map(o => courseCard(course(o), true)).join('')}</div>
  ${others.length ? `<p class="muted">Today's session is for ${esc(full.title)}. Switch: ${others.map(o => `<button class="linkbtn" onclick="SN.active('${o}')">${esc(course(o).title)}</button>`).join(' · ')}</p>` : ''}
  <section class="progress"><div><b>${st.done}</b><span>of ${st.total} lessons understood</span></div><div><b>${ret.n}</b><span>ideas you can still explain${ret.t ? ` (of ${ret.t})` : ''}</span></div><div><b>${days}</b><span>days studied this week</span></div></section>`);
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
// One card per course: picture, progress, a clear Open button.
function courseCard(c, mine) {
  const st = courseStats(c), pct = Math.round(st.done / st.total * 100);
  return `<div class="mcard" style="--accent:${c.accent}">
    <a class="mcover" href="#/c/${c.id}" tabindex="-1">${cover(c, groupOf(c))}</a>
    <div class="mbody"><h2><a href="#/c/${c.id}">${esc(c.title)}</a></h2><p class="muted">${esc(c.promise)}</p>
      ${mine ? `<div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div><span class="muted">${st.done} of ${st.total} lessons understood${st.next ? ' · next: ' + esc(st.next.title) : ''}</span>`
        : `<span class="muted">${c.lessons.length} lessons · ${c.units.length} units</span>`}
      <div class="macts">${mine === 'paused' ? `<button class="btn" onclick="SN.resume('${c.id}')">Resume</button><a class="linkbtn" href="#/c/${c.id}">Look inside</a><button class="linkbtn" onclick="SN.toggle('${c.id}')">Leave</button>`
        : mine ? `<a class="btn" href="#/c/${c.id}">Open course</a><button class="linkbtn" onclick="SN.pause('${c.id}')">Pause</button><button class="linkbtn" onclick="SN.toggle('${c.id}')">Leave</button>`
        : `<a class="btn ghost" href="#/c/${c.id}">Look inside</a><button class="btn" onclick="SN.toggle('${c.id}')">Take this course</button>`}</div></div></div>`;
}
function coursesView() {
  const mine = INDEX.filter(c => S.enrolled.includes(c.id)), paused = INDEX.filter(c => (S.paused || []).includes(c.id));
  page('courses', `<h1>My courses</h1>
  ${mine.length ? `<div class="mcards">${mine.map(c => courseCard(c, true)).join('')}</div>` : `<p class="lead">You are not taking any courses right now. ${paused.length ? 'Resume a paused one or pick' : 'Pick'} one from the library below.</p>`}
  ${paused.length ? `<h2 class="sub">Paused</h2><p class="muted">Paused courses keep all your progress. Their reviews wait until you resume.</p><div class="mcards">${paused.map(c => courseCard(c, 'paused')).join('')}</div>` : ''}
  <p><a class="btn ghost" href="#/library">Browse the library (${INDEX.length} courses)</a></p>`);
}
function libraryView() {
  page('library', `<section class="libhero"><h1>Library</h1><p class="lead">${INDEX.length} courses. Open any course to look inside. Take up to three at a time, and pause one to make room for another.</p></section>
  ${library(INDEX, 'browse')}`);
  SN.find('');
}
function streakDays() { let n = 0; for (let i = 0; ; i++) { const d = new Date(Date.now() - i * 864e5).toLocaleDateString('en-CA'); if (S.log[d]) n++; else if (i > 0) break; } return n; }
function heat(weeks = 12) {
  const days = [], now = new Date(); now.setHours(12);
  const start = new Date(now - (weeks * 7 - 1) * 864e5);
  for (let i = 0; i < weeks * 7; i++) { const d = new Date(+start + i * 864e5).toLocaleDateString('en-CA'); const v = S.log[d] ? Object.values(S.log[d]).reduce((a, b) => a + b, 0) : 0; days.push({ d, v }); }
  const lvl = v => v === 0 ? 0 : v < 5 ? 1 : v < 15 ? 2 : v < 30 ? 3 : 4;
  return `<div class="heat" role="img" aria-label="Study activity over the last ${weeks} weeks">${days.map(x => `<i class="h${lvl(x.v)}" title="${x.d}: ${x.v} actions"></i>`).join('')}</div>`;
}
async function progressView() {
  const taken = INDEX.filter(c => S.enrolled.includes(c.id) || (S.paused || []).includes(c.id) || courseStats(c).done);
  const passedN = Object.values(S.lessons).filter(x => x.passed).length, qN = Object.keys(S.q).length;
  const fulls = await Promise.all(taken.map(c => getCourse(c.id)));
  const kept = fulls.reduce((n, f) => n + retained(f).n, 0);
  page('progress', `<h1>Progress</h1>
  <section class="progress"><div><b>${streakDays()}</b><span>day streak</span></div><div><b>${passedN}</b><span>lessons understood</span></div><div><b>${kept}</b><span>ideas you can still explain</span></div><div><b>${qN}</b><span>questions in review</span></div></section>
  <h2 class="sub">The last 12 weeks</h2>${heat()}<p class="muted">Each square is a day. Darker means more studying.</p>
  <h2 class="sub">Courses</h2>
  ${taken.length ? `<div class="pcourses">${taken.map(c => { const st = courseStats(c), pct = Math.round(st.done / st.total * 100), us = c.units.map(u => S.units[c.id + '/' + u.id]).filter(Boolean);
    return `<a class="prow" href="#/c/${c.id}" style="--accent:${c.accent}"><span class="pc">${cover(c)}</span><span class="pb"><b>${esc(c.title)}</b><span class="lbar"><i style="width:${pct}%"></i></span><span class="muted">${st.done} of ${st.total} lessons · ${pct}%${us.length ? ` · ${us.length} unit review${us.length > 1 ? 's' : ''} passed` : ''}${(S.paused || []).includes(c.id) ? ' · paused' : ''}</span></span></a>`; }).join('')}</div>` : '<p class="muted">Take a course to see your progress here.</p>'}`);
}
SN.pause = id => { S.enrolled = S.enrolled.filter(x => x !== id); S.paused = [...new Set([...(S.paused || []), id])]; if (S.active === id) S.active = S.enrolled[0] || null; if (S.sess && S.sess.cid === id) S.sess = null; save(); coursesView(); };
SN.resume = id => { if (S.enrolled.length >= 3) return alert('You are taking three courses. Pause or leave one first.'); S.paused = (S.paused || []).filter(x => x !== id); S.enrolled.push(id); if (!S.active) S.active = id; save(); coursesView(); };
SN.toggle = id => { S.paused = (S.paused || []).filter(x => x !== id); const i = S.enrolled.indexOf(id); if (i >= 0) S.enrolled.splice(i, 1); else { if (S.enrolled.length >= 3) return alert('Three courses at most.'); S.enrolled.push(id); } if (!S.enrolled.includes(S.active)) S.active = S.enrolled[0] || null; save(); coursesView(); };

// ---------- Course page ----------
async function courseView(cid) {
  const c = await getCourse(cid), st = courseStats(c);
  const unitHTML = c.units.map((u, ui) => { const ls = c.lessons.map((l, i) => ({ l, i })).filter(x => x.l.unit === u.id);
    return `<section class="unit"><p class="eyebrow">Unit ${ui + 1}</p><h2>${esc(u.title)}</h2><p class="muted">${esc(u.question)}</p><ol class="lessons">${ls.map(({ l, i }) => {
      const ok = passed(cid, l.id), open = isOpen(c, i), nx = st.next && st.next.id === l.id;
      return `<li class="${ok ? 'ok' : nx ? 'nx' : open ? '' : 'lock'}"><span class="num">${i + 1}</span>${open || ok ? `<a href="#/c/${cid}/${l.id}">${esc(l.title)}</a>` : `<span>${esc(l.title)}</span>`}<span class="st">${ok ? 'Understood' : nx ? 'Next' : open ? '' : 'Locked'}</span></li>`; }).join('')}</ol>
    ${unitDone(c, u.id) ? `<p><a class="btn ghost" href="#/unit/${cid}/${u.id}">${S.units[cid + '/' + u.id] ? 'Retake the unit review (best ' + S.units[cid + '/' + u.id].best + '%)' : 'Take the unit review'}</a></p>` : `<p class="muted">Unit review opens when you pass every lesson in this unit.</p>`}</section>`; }).join('');
  page('courses', `<div class="chead" style="--accent:${c.accent}"><p class="eyebrow">Course</p><h1>${esc(c.title)}</h1><p class="lead">${esc(c.promise)}</p>
  <div class="bar"><div style="width:${st.done / st.total * 100}%"></div></div><p class="muted">${st.done} of ${st.total} lessons understood</p>
  ${st.next ? `<a class="btn" href="#/c/${cid}/${st.next.id}">${st.done ? 'Continue' : 'Start'}: ${esc(st.next.title)}</a>` : ''} ${dueQuestions(c).length ? `<a class="btn ghost" href="#/review/${cid}">Review (${dueQuestions(c).length} due)</a>` : ''}</div>
  ${cid === 'religions' ? `<section class="refbox"><h2>Reference</h2><p class="muted">Go deeper alongside the lessons.</p><div class="refgrid">
    <a href="#/ref/religions">Religions in depth</a><a href="#/ref/scripture">Scriptures in order: drills</a><a href="#/ref/trees">Denomination trees</a><a href="#/ref/timeline">Timeline</a><a href="#/ref/figures">407 figures</a><a href="#/ref/texts">Texts in context</a></div></section>` : ''}
  <nav class="tabs">${c.timeline !== false ? `<a href="#/timeline/${cid}">Course timeline</a>` : ''}${(c.people || []).length ? `<a href="#/people/${cid}">People (${c.people.length})</a>` : ''}${allDone(c) ? `<a href="#/final/${cid}">Final exam${S.units[cid + '/final'] ? ' (best ' + S.units[cid + '/final'].best + '%)' : ''}</a>` : `<span class="muted">Final exam opens when every unit is done</span>`}</nav>
  <h2 class="sub">Course map</h2>${courseMap(c)}${unitHTML}`);
}

// ---------- Lesson ----------
let L = null; // the check in progress
async function lessonView(cid, lid) {
  const c = await getCourse(cid), idx = c.lessons.findIndex(l => l.id === lid), l = c.lessons[idx];
  if (!l) { location.hash = `#/c/${cid}`; return; }
  if (!isOpen(c, idx) && !passed(cid, lid)) { page('courses', `<p class="eyebrow">${esc(c.title)}</p><h1>${esc(l.title)}</h1><p>This lesson opens after you pass the one before it.</p><a class="btn" href="#/c/${cid}/${courseStats(c).next.id}">Go to your next lesson</a>`); return; }
  const unit = c.units.find(u => u.id === l.unit), ref = l.visuals.some(v => v.kind === 'tree') ? await getRef() : null;
  const world = l.visuals.some(v => v.kind === 'map') ? await getWorld().catch(() => null) : null;
  const vis = k => l.visuals.filter(v => v.kind === k);
  const sec = (s, i) => `<section class="lsec"><h2>${esc(s.h)}</h2>${s.p.map(p => `<p>${esc(p)}</p>`).join('')}<div class="secbar"><button class="linkbtn" onclick="SN.reex(${i},this)">Explain this differently</button><span class="fbk">Was this part <button onclick="SN.flag(${i},'confusing',this)">confusing</button> <button onclick="SN.flag(${i},'wrong',this)">wrong</button> <button onclick="SN.flag(${i},'dull',this)">dull</button>?</span></div><div class="reex"></div></section>`;
  const ppl = (c.people || []).filter(p => p.lessons.includes(lid));
  const sections = l.sections.map((s, i) => sec(s, i) + (i === 0 ? vis('photo').map(photo).join('') + vis('cmap').map(v => cmap(v.arg, l.title)).join('') : i === 1 ? (world ? vis('map').map(v => worldMap(world, v.arg)).join('') : '') : i === 2 ? vis('tree').map(v => tree(ref, v.arg)).join('') : ''));
  const br = l.bridge ? l.bridge.split('/') : null, brc = br && course(br[0]);
  L = { c, l, cid, lid, step: 'read' };
  page('courses', `<article class="lesson" style="--accent:${c.accent}"><p class="eyebrow"><a href="#/c/${cid}">${esc(c.title)}</a> · ${esc(unit.title)} · Lesson ${idx + 1} of ${c.lessons.length}</p>
  <h1>${esc(l.title)}</h1>${l.when.label ? `<p class="muted when">${esc(l.when.label)} · <a href="#/timeline/${cid}">see it on the course timeline</a></p>` : ''}${passed(cid, lid) ? '<p class="badge">You passed this lesson</p>' : ''}
  ${sections.join('')}
  ${vis('links').length ? links(c, l) : ''}
  ${ppl.length ? `<aside class="people"><h3>People in this lesson</h3><div class="chips">${ppl.map(p => `<a href="#/people/${cid}/${encodeURIComponent(p.name)}">${esc(p.name)}</a>`).join('')}</div></aside>` : ''}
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
const CUR = who => who === 'L' ? L.cur : who === 'T' ? TS.cur : RV.cur;
const rerenderQ = who => who === 'L' ? renderCheck() : who === 'T' ? renderTest() : renderReview();
const lessonOf = who => who === 'L' ? L.l : who === 'T' ? TS.items[TS.i].lesson : RV.list[RV.i].lesson;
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
function finishQ(who, ok) { const st = CUR(who); st.state = 'done'; st.verdict = ok; if (who === 'L') lDone(ok); else if (who === 'T') tsDone(ok); else rvDone(ok); rerenderQ(who); }
SN.next = who => who === 'L' ? lNext() : who === 'T' ? tsNext() : rvNext();

// ---------- Review ----------
let RV = null;
async function reviewView(cid) {
  const c = await getCourse(cid), all = dueQuestions(c), conns = all.filter(x => x.conn).slice(0, 2), list = [...all.filter(x => !x.conn).slice(0, MAXREV - conns.length), ...conns];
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
  <p class="muted">${item.conn ? 'Connection question: ' : 'From: '}<a href="#/c/${RV.cid}/${item.lesson.id}">${esc(item.lesson.title)}</a></p>${qView(item.q, RV.cur, 'R')}`;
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
  <section class="set"><h2>Pilot study</h2>${S.pilot ? `<p>You are participant <b>${esc(S.pilot.code)}</b> since ${esc(S.pilot.start)}. At the end, answer these three and download your results file. It contains counts and dates only, never your answers.</p>
   <input id="ps1" placeholder="What helped most?"><input id="ps2" placeholder="What was confusing?"><input id="ps3" placeholder="Rating from 1 to 10">
   <div class="actions"><button class="btn" onclick="SN.pilotExport()">Download results file</button><button class="btn ghost" onclick="SN.pilotLeave()">Leave the pilot</button></div>`
   : `<p class="muted">If you were given a participant code, enter it here.</p><input id="pc" placeholder="Participant code"><div class="actions"><button class="btn ghost" onclick="SN.pilotJoin()">Join</button></div>`}</section>
  <section class="set"><h2>Appearance</h2><select onchange="SN.theme(this.value)">${['auto', 'light', 'dark'].map(t => `<option value="${t}" ${S.settings.theme === t ? 'selected' : ''}>${t === 'auto' ? 'Match my device' : t === 'light' ? 'Light' : 'Dark'}</option>`).join('')}</select></section>
  <section class="set"><h2>Start over</h2><p class="muted">Deletes all progress in this browser. Download a backup first if you might want it.</p><button class="btn ghost" onclick="SN.reset()">Delete all progress</button></section>`);
}
SN.export = () => { const b = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `supernova-backup-${today()}.json`; a.click(); };
SN.import = f => f && f.text().then(t => { try { const o = JSON.parse(t); if (o.v !== 2) throw 0; replaceState(o); alert('Backup restored.'); location.hash = '#/'; } catch (e) { alert('That file is not a Supernova backup.'); } });
SN.saveKey = () => { const k = document.getElementById('tk').value.trim(); setKey(k || S.settings.tutorKey, document.getElementById('tm').value); alert('Saved.'); settings(); };
SN.forgetKey = () => { setKey(''); settings(); };
SN.theme = t => { S.settings.theme = t; save(); applyTheme(); };
SN.reset = () => { if (confirm('Delete all progress in this browser?')) { resetAll(); location.hash = '#/welcome'; } };

// ---------- unit reviews and the final exam ----------
const unitDone = (c, uid) => c.lessons.filter(l => l.unit === uid).every(l => passed(c.id, l.id));
const allDone = c => c.units.every(u => unitDone(c, u.id));
let TS = null;
function pickItems(c, lessons, n, nConn) {
  const pool = shuffle(lessons.flatMap(l => l.questions.map((q, i) => ({ lesson: l, q, i, key: `${c.id}/${l.id}/${i}` })).filter(x => x.q.type !== 'explain')));
  const ids = new Set(lessons.map(l => l.id));
  const conns = shuffle(connections(c).filter(x => ids.has(x.lesson.id) && ids.has(x.from.id))).slice(0, nConn).map(x => ({ lesson: x.lesson, q: x.q, key: x.key, conn: true }));
  const explain = shuffle(lessons).slice(0, 1).map(l => { const i = l.questions.findIndex(q => q.type === 'explain'); return { lesson: l, q: l.questions[i], i, key: `${c.id}/${l.id}/${i}` }; });
  return [...pool.slice(0, n), ...explain, ...conns];
}
async function unitTest(cid, uid) {
  const c = await getCourse(cid), u = c.units.find(x => x.id === uid);
  if (!u || !unitDone(c, uid)) { location.hash = `#/c/${cid}`; return; }
  startTest(c, `Unit review: ${u.title}`, `${cid}/${uid}`, pickItems(c, c.lessons.filter(l => l.unit === uid), 8, 1));
}
async function finalTest(cid) {
  const c = await getCourse(cid);
  if (!allDone(c)) { location.hash = `#/c/${cid}`; return; }
  startTest(c, `Final exam: ${c.title}`, `${cid}/final`, pickItems(c, c.lessons, 20, 3));
}
function startTest(c, title, key, items) {
  TS = { c, title, key, items, i: 0, right: 0, missed: [], cur: fresh(items[0].q) };
  page('courses', `<div id="ts"></div>`, 'narrow'); renderTest();
}
function renderTest() {
  const el = document.getElementById('ts'); if (!el) return;
  if (TS.i >= TS.items.length) {
    const pct = Math.round(TS.right / TS.items.length * 100), prev = S.units[TS.key];
    S.units[TS.key] = { best: Math.max(pct, prev ? prev.best : 0), last: pct, date: today() }; save();
    const rev = [...new Map(TS.missed.map(x => [x.lesson.id, x.lesson])).values()];
    el.innerHTML = `<p class="eyebrow">${esc(TS.c.title)}</p><h1>${esc(TS.title)}</h1><div class="pass"><h2>${pct}%</h2><p>${TS.right} of ${TS.items.length} right.${pct >= 80 ? ' Strong result.' : ' The questions you missed come back in your reviews soon.'}</p>
    ${rev.length ? `<p>Worth re-reading:</p><ul>${rev.map(l => `<li><a href="#/c/${TS.c.id}/${l.id}">${esc(l.title)}</a></li>`).join('')}</ul>` : ''}<a class="btn" href="#/c/${TS.c.id}">Back to the course</a></div>`;
    return;
  }
  const it = TS.items[TS.i];
  el.innerHTML = `<p class="eyebrow">${esc(TS.c.title)} · ${esc(TS.title)}</p><div class="bar thin"><div style="width:${TS.i / TS.items.length * 100}%"></div></div><p class="muted">Question ${TS.i + 1} of ${TS.items.length}${it.conn ? ' · connection' : ''} · from <a href="#/c/${TS.c.id}/${it.lesson.id}">${esc(it.lesson.title)}</a></p>${qView(it.q, TS.cur, 'T')}`;
  focusInput();
}
function tsDone(ok) { const it = TS.items[TS.i]; if (ok) TS.right++; else { TS.missed.push(it); S.q[it.key] = { ...schedule(S.q[it.key], 1), failedLast: true }; save(); } }
function tsNext() { TS.i++; TS.cur = TS.i < TS.items.length ? fresh(TS.items[TS.i].q) : null; renderTest(); window.scrollTo(0, 0); }

// ---------- feedback on a lesson section ----------
SN.flag = (i, kind, btn) => {
  const sec = L.l.sections[i];
  S.feedback.push({ course: L.cid, lesson: L.lid, section: sec.h, kind, at: Date.now() }); save();
  const title = `Lesson feedback: ${L.l.title} (${sec.h}) is ${kind}`;
  const body = `Course: ${L.c.title}\nLesson: ${L.l.title}\nSection: ${sec.h}\nProblem: ${kind}\n\nWhat would make it clearer or correct?\n`;
  const url = `https://github.com/NoahReal/SuperNova/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}&labels=content`;
  btn.closest('.fbk').innerHTML = `Thanks, noted. <a href="${url}" target="_blank" rel="noopener">Add details on GitHub</a>`;
};

// ---------- course timeline ----------
async function timelineView(cid) {
  const c = await getCourse(cid), ref = cid === 'religions' ? await getRef() : null;
  const fmt = y => y < 0 ? `${-y} BCE` : `${y}`;
  const rows = c.lessons.map(l => ({ y: l.when.y, html: `<li class="lessonrow ${passed(cid, l.id) ? 'ok' : ''}"><span class="y">${esc(l.when.label)}</span><div><a href="#/c/${cid}/${l.id}"><b>${esc(l.title)}</b></a><span class="muted"> · ${esc(c.units.find(u => u.id === l.unit).title)}</span></div></li>` }));
  if (ref) ref.events.forEach(e => rows.push({ y: e.y, html: `<li class="ev"><span class="y">${esc(e.l)}</span><div>${esc(e.n)} <span class="muted">${esc(e.rel)}</span></div></li>` }));
  rows.sort((a, b) => a.y - b.y);
  const eras = [[-99999, -1000, `Before 1000 ${cid === 'religions' ? 'BCE' : 'BC'}`], [-1000, 0, `1000 ${cid === 'religions' ? 'BCE' : 'BC'} to year 1`], [0, 600, '1 to 600'], [600, 1500, '600 to 1500'], [1500, 1800, '1500 to 1800'], [1800, 1945, '1800 to 1945'], [1945, 99999, '1945 to today']];
  page('courses', `<p class="eyebrow"><a href="#/c/${cid}">${esc(c.title)}</a></p><h1>Course timeline</h1><p class="lead">Every lesson placed in time${ref ? ', with key events from the history of religions in between' : ''}. Lessons you have passed are marked.</p>
  ${eras.map(([a, b, lab]) => { const xs = rows.filter(r => r.y >= a && r.y < b); return xs.length ? `<h2 class="sub">${lab}</h2><ol class="tl">${xs.map(r => r.html).join('')}</ol>` : ''; }).join('')}`);
}

// ---------- people ----------
async function peopleView(cid, name) {
  const c = await getCourse(cid), by = id => c.lessons.find(l => l.id === id);
  const q = (name || '').toLowerCase();
  const ps = (c.people || []).filter(p => !q || (p.name + ' ' + p.line + ' ' + (p.group || '')).toLowerCase().includes(q));
  page('courses', `<p class="eyebrow"><a href="#/c/${cid}">${esc(c.title)}</a></p><h1>People</h1><p class="lead">Who matters in this course, and the lessons where you meet them.</p>
  <input class="search" placeholder="Search people" value="${esc(name || '')}" onkeydown="if(event.key==='Enter')location.hash='#/people/${cid}/'+encodeURIComponent(this.value)">
  <div class="figs">${ps.map(p => `<div><b>${esc(p.name)}</b><span class="muted">${esc(p.dates)}${p.group ? ' · ' + esc(p.group) : ''}</span><span>${esc(p.line)}</span>${p.lessons.length ? `<span class="muted">In: ${p.lessons.map(id => by(id)).filter(Boolean).map(l => `<a href="#/c/${cid}/${l.id}">${esc(l.title)}</a>`).join(', ')}</span>` : ''}</div>`).join('')}</div>
  ${cid === 'religions' ? '<p><a href="#/ref/figures">See all 407 figures in the reference</a></p>' : ''}`);
}

// ---------- pilot study ----------
SN.pilotJoin = () => { const v = (document.getElementById('pc').value || '').trim().toUpperCase(); if (!/^[A-Z0-9-]{3,20}$/.test(v)) return alert('Enter the participant code you were given.'); S.pilot = { code: v, start: today() }; save(); settings(); };
SN.pilotLeave = () => { if (confirm('Leave the pilot?')) { S.pilot = null; save(); settings(); } };
SN.pilotExport = () => {
  const lessons = {}; Object.entries(S.lessons).forEach(([k, v]) => { if (v.passed) { const d = new Date(v.passed).toLocaleDateString('en-CA'); lessons[d] = (lessons[d] || 0) + 1; } });
  const out = { study: 'supernova-pilot', v: 2, code: S.pilot.code, start: S.pilot.start, exported: today(), courses: S.enrolled, days: S.log, lessonsPassedByDay: lessons, unitScores: S.units, feedback: S.feedback.length,
    survey: { helped: document.getElementById('ps1').value, confusing: document.getElementById('ps2').value, rating: document.getElementById('ps3').value } };
  const b = new Blob([JSON.stringify(out, null, 1)], { type: 'application/json' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `supernova-pilot-${S.pilot.code}-${today()}.json`; a.click();
};

// tree taps
document.addEventListener('click', async e => { const g = e.target.closest('.tn'); if (!g) return; const ref = await getRef(); const box = g.closest('figure').querySelector('.treedetail'); box.innerHTML = treeDetail(ref, g.dataset.rel, g.dataset.id); });
drillAPI(SN);
route();
if ('serviceWorker' in navigator && /github\.io$|^localhost$|^127\.0\.0\.1$/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
