// Supernova: screens and flow. Six screens: Welcome, Today, Lesson, Review, Course, Settings (+ Religious Studies reference pages).
import { wizard, forYou } from './onboard.js';
import { careersView, careerCard, onPath, careerNext, careerShelf, careersWith } from './careers.js';
import { mountLab, codePage } from './lab.js';
import { encyclopedia, stopGames, mysteryCard, deckFor } from './encyclopedia.js';
import { S, save, today, logToday, schedule, match, getIndex, getJSON, getCourse, getRef, lessonKey, passed, courseStats, isOpen, dueQuestions, connections, retained, resetAll, replaceState,
  LEVELS, LEVEL_NAME, levelLessons, levelDone, levelOpen, placed, minutesOn, addTime, dayStatus, streak, record, rate, backups, restoreBackup } from './core.js';
import { audioBar } from './audio.js';
import { sceneSVG, sceneName, sceneStep, SCENES } from './scenes.js';
import { playLine, hasLine, boardSVG, animate } from './chessplay.js';
import { citiesIn, cityOf } from './cities.js';
import { addXP, checkAchievements, achievementsHTML, levelHTML, toast, say, ask } from './play.js';
import { syncInfo, configure, sendCode, verifyCode, signOut, syncNow } from './sync.js';
import { GEN, mathVisual } from './maths.js';
import { esc, photo, links, tree, treeDetail, courseMap, cmap, worldMap, mapPx, placeLabels, getWorld, worldNow, flagsGrid, flagImg, coverArt, nova, econChart } from './visuals.js';
import { PREMIUM, ADMIN } from './config.js';
import { KINDS as DKINDS, diagram } from './diagrams.js';
import { teamLogos } from './teams.js';
import { cicon } from './courseicons.js';
import { mode, setMode, isAdmin, isPreview } from './core.js';
import { tutorReady, grade, reexplain, setKey } from './tutor.js';
import { refPage, refHub, drillPage, drillAPI } from './reference.js';

const app = document.getElementById('app');
const MAXREV = 15;
const SN = window.SN = window.SN || {};
SN.midq = b => { const box = b.closest('.midq'); box.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('right'); }); if (b.dataset.ok !== '1') b.classList.add('wrong');
  const w = box.querySelector('.midwhy'); w.hidden = false; w.textContent = (b.dataset.ok === '1' ? 'Right. ' : 'Not quite. ') + w.textContent; };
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
  // five places (tools/DESIGN.md): Today, Learn, Review, Explore, You
  active = { courses: 'learn', path: 'learn', library: 'explore', progress: 'you', settings: 'you' }[active] || active;
  const a = (h, l, k) => `<a href="${h}" class="${active === k ? 'on' : ''}">${l}</a>`;
  const ic = { settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>', today: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', path: '<path d="M5 19c3 0 3-6 7-6s4-6 7-6"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="7" r="2"/>', library: '<path d="M5 4h4v16H5zM10 4h4v16h-4zM15.5 5l3.6-1 3 15-3.6 1z"/>', courses: '<path d="M4 6h16M4 12h16M4 18h10"/>', progress: '<path d="M5 20V12M10 20V6M15 20v-9M20 20V4"/>',
    play: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M10 9l5 3-5 3z"/>', learn: '<path d="M5 19c3 0 3-6 7-6s4-6 7-6"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="7" r="2"/>', review: '<path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 4v5h-5"/>', explore: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>', you: '<path d="M12 2.5l2.4 7.1 7.1 2.4-7.1 2.4L12 21.5l-2.4-7.1L2.5 12l7.1-2.4z"/>' };
  const t = (h, l, k) => `<a href="${h}" class="${active === k ? 'on' : ''}"${active === k ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${ic[k]}</svg><span>${l}</span></a>`;
  return `<header class="top"><div class="wrap"><a class="brand" href="#/"><svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><path class="mring" d="M25.34 15.18A10.5 10.5 0 1 1 18.59 7.13"/><path class="mstar" d="M22.00 1.00L23.63 8.37L31.00 10.00L23.63 11.63L22.00 19.00L20.37 11.63L13.00 10.00L20.37 8.37Z"/></svg>Supernova</a><nav aria-label="Main">${a('#/', 'Today', 'today')}${a('#/courses', 'Learn', 'learn')}${a('#/know', 'Play', 'play')}${a('#/reviews', 'Review', 'review')}${a('#/library', 'Explore', 'explore')}${a('#/progress', 'You', 'you')}</nav><a class="gear${location.hash.startsWith('#/settings') ? ' on' : ''}" href="#/settings" aria-label="Settings"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></a></div></header>
  <nav class="tabbar" aria-label="Main">${t('#/', 'Today', 'today')}${t('#/courses', 'Learn', 'learn')}${t('#/know', 'Play', 'play')}${t('#/reviews', 'Review', 'review')}${t('#/library', 'Explore', 'explore')}${t('#/progress', 'You', 'you')}</nav>`;
}
const SUBTABS = [['#/courses', 'My courses'], ['#/path', 'Path'], ['#/careers', 'Careers']];
const subtabs = () => { const h = location.hash.replace(/\/$/, ''); return SUBTABS.some(([x]) => x === h) ? `<nav class="subtabs" aria-label="Learn">${SUBTABS.map(([x, l]) => `<a href="${x}"${x === h ? ' class="on" aria-current="page"' : ''}>${l}</a>`).join('')}</nav>` : ''; };
function page(active, inner, cls = '') {
  document.body.classList.toggle('signpage', cls === 'signwrap');
  if (typeof CS !== 'undefined') CS = null; document.body.classList.remove('incards'); document.querySelectorAll('.cardbar').forEach(e => e.remove());   // cards end with the page
  { const t = (inner.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1]; const plain = t ? t.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").trim() : ''; document.title = plain && plain !== 'Supernova' ? `${plain} · Supernova` : 'Supernova'; }
  app.innerHTML = `<a class="skip" href="#main" onclick="event.preventDefault();document.getElementById('main').focus()">Skip to content</a>` + nav(active) + modeBar() + `<main id="main" tabindex="-1" class="wrap ${cls}">${subtabs()}${inner}</main><footer class="wrap foot"><a href="#/credits">Photo credits</a> · <a href="https://github.com/NoahReal/SuperNova">Source on GitHub</a></footer>`;
  window.scrollTo(0, 0);
}
const course = id => INDEX.find(c => c.id === id);
// course colours are dark; in dark mode they are lightened so text and buttons in them stay readable
const acc = hex => { if (!hex || document.documentElement.dataset.theme !== 'dark') return hex; const n = parseInt(String(hex).slice(1), 16); if (isNaN(n)) return hex; const m = x => Math.round(x + (255 - x) * 0.5); return '#' + [m(n >> 16 & 255), m(n >> 8 & 255), m(n & 255)].map(x => x.toString(16).padStart(2, '0')).join(''); };
const finalId = id => { for (let n = 0; course(id) && course(id).merged && n < 9; n++) id = course(id).merged; return id; };   // where a retired course now lives
// Retired courses folded into a deeper one: enrol the learner in the new course, keep the old reviews running,
// and if they had passed at least half of the old course, place them past the new course's Basic level.
function mergeOld() {
  S.mergedDone = S.mergedDone || {};
  const end = finalId;
  INDEX.filter(c => c.merged && S.enrolled.includes(c.id)).forEach(c => {          // take the old course's place in your list
    const i = S.enrolled.indexOf(c.id), to = end(c.id);
    if (S.enrolled.includes(to)) S.enrolled.splice(i, 1); else S.enrolled[i] = to;
    if (S.active === c.id) S.active = to; save();
  });
  INDEX.filter(c => c.merged && !S.mergedDone[c.id]).forEach(c => {
    const to = end(c.id), had = S.enrolled.includes(c.id) || S.paused.includes(c.id), done = c.lessons.filter(l => passed(c.id, l.id)).length;
    if (had && !S.enrolled.includes(to) && !S.paused.includes(to)) S.enrolled.push(to);
    if (done && done >= c.lessons.length / 2) S.levels[`${to}/moderate`] = true;
    S.mergedDone[c.id] = 1; save();
  });
}
const groupOf = c => c.imported ? c.group : 'Deep course';
const cover = (c, label) => (c.cover ? `<img src="${esc(c.cover.src)}" alt="" loading="lazy" onerror="SN.unpack(this)">` : coverArt(c, label)) + (cicon(c.id) ? `<span class="cbadge" style="--accent:${acc(c.accent)}">${cicon(c.id)}</span>` : '');
const minutes = (rev, les) => Math.max(5, Math.round(rev * 0.6 + (les ? 14 : 0)));

// ---------- router ----------
async function route() {
  SEENTH = new Set();
  INDEX = await getIndex(); mergeOld();
  const h = location.hash.replace(/^#\/?/, ''), p = h.split('/').map(decodeURIComponent);
  if (p[0] === 'join' && p[1]) {                                                   // a tester's link: #/join/SN-01 joins the pilot as a guest
    const v = p[1].trim().toUpperCase(), first = !mode().who;
    if (/^[A-Z0-9-]{3,20}$/.test(v) && (!S.pilot || S.pilot.code !== v)) { S.pilot = { code: v, start: today() }; save(); }
    if (first) setMode({ who: 'guest' });
    location.hash = '#/'; if (first) location.reload(); else say(`You're in the pilot study as ${v}. Thank you for testing.`);
    return;
  }
  // a link to a lesson, course, career or game opens that page, for someone new too
  if (!mode().who && ['c', 'careers', 'library', 'know', 'find', 'timeline', 'people', 'ref', 'code', 'credits'].includes(p[0])) setMode({ who: 'guest' });
  if (p[0] === 'signin' || !mode().who) return signinView();                     // guest or admin, chosen once
  if (p[0] === 'admin') return isAdmin() ? adminView() : signinView();
  if (!S.enrolled.length && !['welcome', 'settings', 'style', 'reviews', 'courses', 'library', 'progress', 'c', 'setup', 'path', 'credits', 'quick', 'mistakes', 'weak', 'cards', 'cert', 'premium', 'know', 'find', 'careers', 'code'].includes(p[0])) { location.hash = S.paused.length ? '#/courses' : '#/welcome'; return; }
  try {
    if (!p[0]) return todayView();
    if (p[0] === 'welcome') return welcome();
    if (p[0] === 'courses') return await coursesView();
    if (p[0] === 'library') return libraryView();
    if (p[0] === 'progress') return progressView();
    if (p[0] === 'settings') return settings();
    if (p[0] === 'setup') return setupView();
    stopGames();
    if (p[0] === 'find') return wizard(page, { course, cover });
    if (p[0] === 'careers') return await careersView(page, course, p[1], +p[2]);
    if (p[0] === 'code') return codePage(page, p[1]);
    if (p[0] === 'know') return await encyclopedia(p.slice(1), page);
    if (p[0] === 'credits') return creditsView();
    if (p[0] === 'style') return styleView();
    if (p[0] === 'quick') return quickQuiz();
    if (p[0] === 'mistakes') return mistakesReview();
    if (p[0] === 'weak') return weakView();
    if (p[0] === 'cards') return cardsView(p[1]);
    if (p[0] === 'cert') return certView(p[1]);
    if (p[0] === 'premium') return premiumView();
    if (p[0] === 'day') return dayFlow();
    if (p[0] === 'path') return pathView();
    if (p[0] === 'place') return placeTest(p[1], p[2]);
    if (p[0] === 'lfinal') return levelFinal(p[1], p[2]);
    if (p[0] === 'session') return startSession(p[1]);
    if (p[0] === 'reviews') return reviewsHub();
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
// Study time: counted in 15-second steps while a study screen is open, visible and in use.
let lastAct = Date.now();
['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(e => addEventListener(e, () => { lastAct = Date.now(); }, { passive: true }));
setInterval(() => {
  const h = location.hash, study = /^#\/(day|session|review|unit|final|place|lfinal|know|code)|^#\/c\/[^/]+\/[^/]+/.test(h);
  if (study && document.visibilityState === 'visible' && (Date.now() - lastAct < 120e3 || (window.speechSynthesis && speechSynthesis.speaking))) { addTime(15); save(); }
}, 15e3);

// ---------- Welcome: pick 1 to 3 courses ----------
let PICK = new Set();
// twelve subjects, each listing its courses best first; anything not named here is about how the world runs
const SUBJECTS = {"Sports":["hockey","basketball","football","american-football","baseball","olympics-tennis-golf","motorsport-racing","fighting-martial-arts"],"History":["history","canada","empires","military-history","us-history-civics","non-western-history-power","history-of-economic-technologica","pre-course-history-civics"],"Geography":["world-geography","north-america","europe","asia-middle-east-oceania","africa-south-america","international-cities","flags-currencies-transit","geographic-constraints-resource","pre-course-geography-maps"],"Science and nature":["chemistry-physics","biology","astronomy","space-animals-nature","atmospheric-science-oceanography","ecology-environmental-science","stratigraphy-paleontology-evolut","organic-polymer-industrial-chemi"],"Maths and logic":["maths-foundations","math-science","statistics","calculus","logic-critical-thinking","decision-theory-game-theory-risk","discrete-math-combinatorics-grap","number-theory-algebra-geometry-c"],"Technology":["technology-ai","how-software-works","full-stack-development","data-analysis","computer-science","engineering-fundamentals"],"Business and money":["business","economics","finance","personal-finance","accounting","audit-banking","business-law","pre-course-marketing-operations","pre-course-organizational-behavi"],"Ideas and the mind":["philosophy","religions","philosophy-religion","morality-ethics","psychology","politics"],"Arts and culture":["arts","literature","film-tv-video-games","comedy","architecture-fashion-design","chess-rules-pieces-openings","poker-card-games"],"Languages and writing":["english","debate","french-vocabulary-idioms","spanish-italian-german-essential","language-starter-mandarin-japane","etymology-latin-greek-roots","world-writing-systems-alphabets"],"Health and life skills":["general-knowledge","body-medicine-psychology","nutrition-fitness-sleep-science","medicine-clinical-reasoning","first-aid-wilderness-survival","culinary-food-science","home-auto-maintenance","negotiation-body-language","adult-essentials-economy-news-li"]};
const SUBOF = Object.fromEntries(Object.entries(SUBJECTS).flatMap(([s, ids]) => ids.map(id => [id, s])));
const subject = c => SUBOF[c.merged || c.id] || 'How the world runs';
function groups(list) {
  const out = new Map([...Object.keys(SUBJECTS), 'How the world runs'].map(s => [s, []]));
  list.forEach(c => out.get(subject(c)).push(c));
  out.forEach((cs, s) => cs.sort((x, y) => { const o = SUBJECTS[s] || [], i = o.indexOf(x.id), j = o.indexOf(y.id); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j); }));
  return [...out.entries()].filter(([, cs]) => cs.length);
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
  const st = courseStats(c), s = status(c), pct = st.total ? Math.round(st.done / st.total * 100) : 0, g = subject(c);
  const inner = `<span class="lcover">${cover(c, g)}</span>
    <span class="lbody"><b>${esc(c.title)}</b>${isPremium(c) ? premTag() : ''}<span class="muted">${c.lessons.length} lessons · ${c.units.length} units</span>
    ${st.done ? `<span class="lbar"><i style="width:${pct}%"></i></span>` : ''}${s ? `<span class="lstat ${s}">${STATUS[s]}${st.done && s !== 'done' ? ' · ' + pct + '%' : ''}</span>` : ''}</span>`;
  const data = `data-id="${c.id}" data-title="${esc((c.title + ' ' + g).toLowerCase())}" data-group="${esc(g)}" style="--accent:${acc(c.accent)}"`;
  if (mode === 'pick') return `<button class="lcard ${PICK.has(c.id) ? 'sel' : ''}" ${data} aria-pressed="${PICK.has(c.id)}" onclick="SN.pick('${c.id}',this)">${inner}<span class="box" aria-hidden="true"></span><span class="pickd" aria-hidden="true">Picked</span></button>`;
  const act = s === 'taking' ? `<a class="btn small" href="#/c/${c.id}">Continue</a>` : s === 'paused' ? `<button class="btn small" onclick="SN.resume('${c.id}')">Resume</button>`
    : `<button class="btn small ghost" onclick="SN.toggle('${c.id}')">Take</button>`;
  return `<div class="lcard" ${data}><a class="lmain" href="#/c/${c.id}">${inner}</a><div class="lacts">${act}</div></div>`;
}
function library(list, mode) {
  list = list.filter(c => !c.merged || S.enrolled.includes(c.id));
  const gs = groups(list);
  if (!gs.some(([g]) => g === LIBG)) LIBG = 'All';
  const mine = mode === 'browse' ? forYou(course).map(x => course(x.id)) : [];
  // a subject is one row that scrolls sideways: swipe, or use the arrows
  const shelf = (g, cs, extra = '') => `<section class="shelf"><div class="shelfhead"><h3>${esc(g)} <span class="muted">${cs.length}</span></h3><span class="shelfnav">${extra}<button aria-label="Scroll ${esc(g)} back" onclick="SN.slide(this,-1)" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button aria-label="Scroll ${esc(g)} forward" onclick="SN.slide(this,1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></span></div><div class="lrow" tabindex="0" role="group" aria-label="${esc(g)} courses" onscroll="SN.slid(this)">${cs.map(c => libCard(c, mode)).join('')}</div></section>`;
  requestAnimationFrame(() => document.querySelectorAll('.lrow').forEach(SN.slid));
  return `<div class="lib"><div class="finder"><input type="search" id="find" placeholder="Search ${list.length} courses and every lesson" oninput="SN.find(this.value)" aria-label="Search courses"></div>
  <div class="chips" role="group" aria-label="Subjects">${[['All', list], ...gs].map(([g, cs]) => `<button class="chip ${g === LIBG ? 'on' : ''}" data-g="${esc(g)}" aria-pressed="${g === LIBG}" onclick="SN.libGroup(this,'${esc(g)}')">${esc(g)} <span>${cs.length}</span></button>`).join('')}</div>
  <div class="shelves">${mine.length ? shelf('Picked for you', mine, '<a class="linkbtn" href="#/find">Change my answers</a>') : ''}${gs.map(([g, cs]) => shelf(g, cs)).join('')}</div>
  <div class="lgrid">${list.map(c => libCard(c, mode)).join('')}</div><p class="muted lnone" hidden>No course matches that search.</p><div class="lhits"></div></div>`;
}
SN.slide = (b, way) => { const row = b.closest('.shelf').querySelector('.lrow'); row.scrollBy({ left: way * row.clientWidth * 0.85, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };
SN.slid = row => { const n = row.closest('.shelf').querySelectorAll('.shelfnav button'), end = row.scrollWidth - row.clientWidth; if (n.length) { n[0].disabled = row.scrollLeft < 4; n[1].disabled = row.scrollLeft > end - 4; n[0].hidden = n[1].hidden = end < 4; } row.classList.toggle('more', row.scrollLeft < end - 4); };
SN.libGroup = (btn, g) => { LIBG = g; document.querySelectorAll('.chips .chip').forEach(b => { b.classList.toggle('on', b === btn); b.setAttribute('aria-pressed', b === btn); }); SN.find(document.getElementById('find').value); };
SN.find = v => {
  const q = v.trim().toLowerCase(); let n = 0;
  const hits = document.querySelector('.lhits');
  if (hits) { const L2 = q.length < 3 ? [] : INDEX.filter(c => !c.merged).flatMap(c => c.lessons.filter(l => l.title.toLowerCase().includes(q)).map(l => ({ c, l }))).slice(0, 40);
    hits.innerHTML = L2.length ? `<h3 class="sub">Lessons (${L2.length}${L2.length === 40 ? '+' : ''})</h3><ol class="lessons">${L2.map(({ c, l }) => `<li><a href="#/c/${c.id}/${l.id}">${esc(l.title)}</a><span class="st">${esc(c.title)}</span></li>`).join('')}</ol>` : ''; }
  const shelves = LIBG === 'All' && !q, sh = document.querySelector('.shelves'), gr = document.querySelector('.lgrid');
  if (sh) sh.hidden = !shelves; if (gr) gr.hidden = shelves;
  if (shelves) { const none = document.querySelector('.lnone'); if (none) none.hidden = true; return; }
  document.querySelectorAll('.lgrid .lcard').forEach(el => { const show = (LIBG === 'All' || q || el.dataset.group === LIBG) && (!q || el.dataset.title.includes(q)); el.hidden = !show; if (show) n++; });
  const none = document.querySelector('.lnone'); if (none) none.hidden = n > 0;
};
// the size of the site, counted once from the data: courses a visitor can open (merged ones are folded into others)
function siteCount() { const v = INDEX.filter(c => !c.merged); return { courses: v.length, lessons: v.reduce((t, c) => t + c.lessons.length, 0) }; }
function welcome() { startView(false); }
// ---------- the first visit: one screen, "What do you want to learn?". Tapping a course starts its first lesson. ----------
const POPULAR = ['history', 'world-geography', 'hockey', 'basketball', 'religions', 'economics', 'psychology', 'canada'];
function startView(signin) {
  const m = mode(), pop = POPULAR.map(course).filter(c => c && !c.merged), n = siteCount();
  page('', `<section class="start">
  <div class="sthead">
    <p class="stname"><svg class="mark simark" viewBox="0 0 32 32" aria-hidden="true"><path class="mring" d="M25.34 15.18A10.5 10.5 0 1 1 18.59 7.13"/><path class="mstar" d="M22.00 1.00L23.63 8.37L31.00 10.00L23.63 11.63L22.00 19.00L20.37 11.63L13.00 10.00L20.37 8.37Z"/></svg>Supernova</p>
    <h1>What do you want to learn?</h1>
    <p class="lead">${n.courses} courses and ${n.lessons.toLocaleString()} short lessons, free and with no account. Answer a few questions to get a plan, or choose a course and start.</p>
    <p class="stfind"><button class="btn big" onclick="SN.findMine()">Find the right courses for me</button><span class="muted">Two minutes: what you want, what you know already, and a plan to start with</span></p>
    <label class="stsearch"><span class="sr">Search courses</span><input type="search" placeholder="Search: Rome, hockey, inflation…" oninput="SN.sfind(this.value)" autocomplete="off"></label></div>
  <div class="stgrid" id="stpop">${pop.map(c => `<button class="stcard" style="--accent:${acc(c.accent)}" onclick="SN.go('${c.id}')">${cover(c)}<span class="stbody"><b>${esc(c.title)}</b><span class="muted">${c.lessons.length} lessons</span></span></button>`).join('')}</div>
  <div class="stgrid" id="stres" hidden></div><p class="muted" id="stnone" hidden>Nothing matches. Try another word, or browse all courses.</p>
  <p class="stall"><button class="btn ghost big" onclick="SN.browse()">Browse all ${n.courses} courses</button></p>
  ${signin ? `<details class="adminx"><summary>Admin</summary><form class="whocard admin" onsubmit="SN.asAdmin(event)"><h2>Admin sign-in</h2><p class="muted">For the registered admin only. Unlocks every lesson, level and Premium course, and the admin dashboard.</p>
      <label for="aem">Admin email</label><input id="aem" type="email" autocomplete="username" required>
      <label for="apc">Passcode</label><input id="apc" type="password" autocomplete="current-password" required><button class="btn ghost" type="submit">Sign in as admin</button><p id="aerr" class="err" role="alert"></p></form></details>` : ''}
  ${m.who && signin ? `<p class="muted sinote">You are signed in as ${m.who === 'admin' ? 'admin' : m.who === 'preview' ? 'admin (previewing)' : 'a guest'}. <a href="#/">Back to Supernova</a></p>` : ''}</section>`, signin ? 'signwrap' : '');
}
// search the courses by title and group, and lessons by title
SN.sfind = q => {
  q = q.trim().toLowerCase(); const pop = document.getElementById('stpop'), res = document.getElementById('stres'), none = document.getElementById('stnone');
  if (q.length < 2) { pop.hidden = false; res.hidden = true; none.hidden = true; return; }
  const vis = INDEX.filter(c => !c.merged);
  const cs = vis.filter(c => (c.title + ' ' + (c.group || '')).toLowerCase().includes(q));
  const ls = vis.flatMap(c => c.lessons.filter(l => l.title.toLowerCase().includes(q)).map(l => ({ c, l }))).filter(x => !cs.includes(x.c)).slice(0, 8);
  res.innerHTML = cs.slice(0, 8).map(c => `<button class="stcard" style="--accent:${acc(c.accent)}" onclick="SN.go('${c.id}')">${cover(c)}<span class="stbody"><b>${esc(c.title)}</b><span class="muted">${c.lessons.length} lessons</span></span></button>`).join('')
    + ls.map(({ c, l }) => `<button class="stcard stlesson" onclick="SN.go('${c.id}','${l.id}')"><span class="stbody"><b>${esc(l.title)}</b><span class="muted">A lesson in ${esc(c.title)}</span></span></button>`).join('');
  pop.hidden = true; res.hidden = !(cs.length || ls.length); none.hidden = !!(cs.length || ls.length);
};
// start a course (or one lesson of it) straight away: guest by default, goal left at its default (30 minutes, changeable in Settings)
SN.go = async (cid, lid) => {
  const first = !mode().who; if (first) setMode({ who: 'guest' });
  if (!S.enrolled.includes(cid)) { if (S.enrolled.length >= 3 && !isAdmin()) { S.paused = [...new Set([...(S.paused || []), S.enrolled[0]])]; S.enrolled.shift(); } S.enrolled.push(cid); }
  S.active = cid; S.setup = true; save();
  let target = lid;
  if (!target) { try { const full = await getCourse(cid), nx = courseStats(full).next; target = nx ? nx.id : full.lessons[0].id; } catch (e) {} }
  location.hash = target ? `#/c/${cid}/${target}` : `#/c/${cid}`;
  if (first) location.reload();
};
SN.findMine = () => { const first = !mode().who; if (first) setMode({ who: 'guest' }); location.hash = '#/find'; if (first) location.reload(); };
SN.browse = () => { const first = !mode().who; if (first) setMode({ who: 'guest' }); location.hash = '#/library'; if (first) location.reload(); };
SN.pick = (id, el) => { if (PICK.has(id)) PICK.delete(id); else { if (PICK.size >= 3) return say('Three courses at most to start, so each one gets real attention. Untick one to swap it.'); PICK.add(id); } document.querySelectorAll(`.lcard[data-id="${id}"]`).forEach(e => { e.classList.toggle('sel', PICK.has(id)); e.setAttribute('aria-pressed', PICK.has(id)); }); const n = document.getElementById('pickn'); if (n) n.textContent = pickLine(); const b = document.getElementById('pickgo'); if (b) { b.textContent = pickBtn(); b.toggleAttribute('aria-disabled', !PICK.size); } };
// what the start bar says: how many are picked and the limit, then what the button will do
const pickLine = () => PICK.size ? `${PICK.size} of 3 picked` : 'Tap a course to pick it (up to 3)';
const pickBtn = () => PICK.size === 0 ? 'Pick a course to start' : PICK.size === 1 ? 'Start with 1 course' : `Start with ${PICK.size} courses`;
SN.enroll = () => { if (!PICK.size) return say('Tap a course card first, then start.'); S.enrolled = [...PICK]; if (!S.enrolled.includes(S.active)) S.active = S.enrolled[0]; save(); location.hash = S.setup ? '#/' : '#/setup'; };

// ---------- Today ----------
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


// ---------- goals: set at sign-up and in Settings ----------
const GOALS = { 15: { rev: 15, n: 1 }, 30: { rev: 25, n: 1 }, 60: { rev: 40, n: 2 }, 120: { rev: 60, n: 4 } };
const goalPlan = m => GOALS[m] || { rev: Math.max(10, Math.round(m * 0.6)), n: Math.max(1, Math.round(m / 30)) };
const DAYN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
function goalForm() {
  const g = S.goal, custom = !GOALS[g.min];
  const opt = (m, label) => `<button class="choice ${g.min === m ? 'on' : ''}" onclick="SN.setGoal(${m})"><span class="dot"></span><span><b>${label}</b><span class="muted">${goalPlan(m).n} new lesson${goalPlan(m).n > 1 ? 's' : ''} and up to ${goalPlan(m).rev} reviews a day</span></span></button>`;
  return `<div class="goalform"><h3>Daily goal</h3><div class="choices">${opt(15, '15 minutes')}${opt(30, '30 minutes')}${opt(60, '1 hour')}${opt(120, '2 hours')}
    <label class="choice custom ${custom ? 'on' : ''}"><span class="dot"></span><span><b>Custom</b><span class="muted"><input class="mins" type="number" inputmode="numeric" min="5" max="300" step="5" value="${custom ? g.min : ''}" placeholder="45" aria-label="Custom daily goal in minutes" onchange="SN.setGoal(Number(this.value))"> minutes a day${custom ? ` · ${goalPlan(g.min).n} new lesson${goalPlan(g.min).n > 1 ? 's' : ''} and up to ${goalPlan(g.min).rev} reviews` : ''}</span></span></label></div>
  <h3>Study days</h3><p class="days">${DAYN.map((d, i) => `<button class="day ${g.days.includes(i) ? 'on' : ''}" onclick="SN.toggleDay(${i})">${d}</button>`).join('')}</p>
  <p class="muted">Days you do not study are rest days and never break your streak. One missed study day a week is forgiven too.</p>
  <h3>Usual study time</h3><label class="atrow"><span><b>Study at</b><span class="muted">The time of day you usually sit down to study</span></span><input type="time" value="${esc(g.at || '19:00')}" onchange="SN.setAt(this.value)" aria-label="Usual study time"></label>
  <h3>Reminders</h3><p class="muted">Supernova can't send you messages when it's closed, so the most reliable reminder is your own calendar. This adds a repeating event at your study time on your study days, with an alert.</p>
  <div class="actions"><button class="btn ghost" onclick="SN.remindCal()">Add a daily reminder to my calendar</button></div>${'Notification' in window ? `<label class="tog"><input type="checkbox" ${S.settings.nudge ? 'checked' : ''} onchange="SN.nudge(this.checked)"> Also remind me while Supernova is open in a tab</label>` : ''}</div>`;
}
// a calendar file (.ics) with one repeating event: works with Google, Apple and Outlook calendars, no account needed
SN.remindCal = () => {
  const g = S.goal, [hh, mm] = String(g.at || '19:00').split(':').map(Number), d = new Date(); d.setHours(hh, mm, 0, 0);
  if (d < new Date()) d.setDate(d.getDate() + 1);
  const p = n => String(n).padStart(2, '0'), stamp = x => `${x.getFullYear()}${p(x.getMonth() + 1)}${p(x.getDate())}T${p(x.getHours())}${p(x.getMinutes())}00`;
  const end = new Date(d.getTime() + g.min * 60000), days = (g.days && g.days.length ? g.days : [0, 1, 2, 3, 4, 5, 6]).map(i => ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'][i]).join(',');
  const now = new Date(), utc = `${now.getUTCFullYear()}${p(now.getUTCMonth() + 1)}${p(now.getUTCDate())}T${p(now.getUTCHours())}${p(now.getUTCMinutes())}00Z`;
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Supernova//Study reminder//EN', 'BEGIN:VEVENT', `UID:supernova-study-${now.getTime()}@supernova`, `DTSTAMP:${utc}`,
    `DTSTART:${stamp(d)}`, `DTEND:${stamp(end)}`, `RRULE:FREQ=WEEKLY;BYDAY=${days}`, `SUMMARY:Supernova: ${g.min} minutes of study`,
    `DESCRIPTION:Your daily lesson and reviews are waiting. ${LIVE}`, `URL:${LIVE}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Time to study', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'supernova-reminder.ics';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  toast('Open the downloaded file to add the reminder to your calendar.');
};
// while a tab is open: one notification at the study time on a study day, if today's goal isn't met yet
SN.nudge = async on => {
  if (on && Notification.permission !== 'granted') { const r = await Notification.requestPermission(); if (r !== 'granted') { S.settings.nudge = false; save(); toast('Notifications are blocked in this browser.'); return render(); } }
  S.settings.nudge = !!on; save(); armNudge();
};
let nudgeT = 0;
function armNudge() {
  clearTimeout(nudgeT);
  if (!S.settings || !S.settings.nudge || !('Notification' in window) || Notification.permission !== 'granted') return;
  const [hh, mm] = String(S.goal.at || '19:00').split(':').map(Number), at = new Date(); at.setHours(hh, mm, 0, 0);
  const wait = at - new Date(); if (wait < 0 || wait > 864e5) return;
  nudgeT = setTimeout(async () => {
    if (!S.goal.days.includes(new Date().getDay()) || minutesOn(today()) >= S.goal.min) return;
    const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration().catch(() => null), body = `${S.goal.min - minutesOn(today())} minutes left on today's goal.`;
    if (reg) reg.showNotification('Time to study', { body, icon: 'icon-192.png', tag: 'supernova-nudge' }); else new Notification('Time to study', { body });
  }, wait);
}
const regoal = () => { save(); const f = document.querySelector('.goalform'); if (f) f.outerHTML = goalForm(); };
SN.setGoal = m => { if (!m || m < 5) return; S.goal.min = Math.min(300, Math.round(m)); S.day = null; regoal(); };
SN.toggleDay = i => { const d = S.goal.days; S.goal.days = d.includes(i) ? d.filter(x => x !== i) : [...d, i].sort(); if (!S.goal.days.length) S.goal.days = [i]; regoal(); };
SN.setAt = v => { S.goal.at = v; save(); };
function setupView() {
  page('', `<section><p class="eyebrow">Set up</p><h1>How much time do you want to give this each day?</h1>
  <p class="lead">Your goal sets the pace: how many new lessons and reviews each day brings. A day counts toward your streak when you meet it. You can change it any time in Settings.</p>
  ${goalForm()}
  <p class="muted">Already know some of a course? Each course page has a short placement check that lets you skip ahead.</p>
  <p><button class="btn big" onclick="SN.finishSetup()">Start my first session</button></p></section>`, 'narrow');
}
SN.finishSetup = () => { S.setup = true; S.day = null; save(); location.hash = '#/day'; };

// ---------- the daily session: warm-up, new lessons, reviews, close ----------
async function enrolledFull() { return Promise.all(S.enrolled.map(id => getCourse(id))); }
function mixedDue(fulls) {
  const per = fulls.map(c => dueQuestions(c).map(x => ({ ...x, c, cid: c.id })));
  const out = [], conns = [];
  for (let i = 0; per.some(a => a.length > i); i++) per.forEach(a => { const x = a[i]; if (!x) return; (x.conn ? conns : out).push(x); });
  return { items: out, conns };
}
function dayNumber() { return Math.floor(new Date(today() + 'T12:00').getTime() / 864e5); }
async function planDay() {
  const fulls = await enrolledFull(), gp = goalPlan(S.goal.min), due = mixedDue(fulls);
  const withNext = fulls.filter(c => !(course(c.id) || {}).merged && courseStats(c).next), k = dayNumber();
  const catchUp = due.items.length > gp.rev * 1.5;
  const n = catchUp ? 0 : gp.n, plan = [];
  for (let i = 0; i < n && withNext.length; i++) plan.push(withNext[(k + i) % withNext.length].id);
  return { fulls, gp, due, plan, catchUp };
}
function startMixed(list, label, onEnd) {
  RV = { list, i: 0, right: 0, label, onEnd, cur: list.length ? freshFor(list[0].q, list[0].lesson, list[0].c) : null, c: list[0] ? list[0].c : null };
  page('today', `<div class="review" id="rv"></div>`, 'narrow'); renderReview();
}
async function dayFlow() {
  if (!S.day || S.day.date !== today()) { const p = await planDay(); S.day = { date: today(), step: 'warm', plan: p.plan, newDone: 0, revDone: 0, catchUp: p.catchUp }; save(); }
  const D = S.day, { fulls, gp, due } = await planDay();
  const go = step => { D.step = step; save(); dayFlow(); };
  if (D.step === 'warm') {
    const list = due.items.slice(0, 5);
    if (!list.length) return go('learn');
    return startMixed(list, 'Warm-up', () => { D.revDone += RV.list.length; go('learn'); });
  }
  if (D.step === 'learn') {
    while (D.newDone < D.plan.length) {
      const c = fulls.find(x => x.id === D.plan[D.newDone]), nx = c && courseStats(c).next;
      if (nx) { location.hash = `#/c/${c.id}/${nx.id}`; return; }
      D.newDone++;
    }
    return go('review');
  }
  if (D.step === 'review') {
    const left = Math.max(0, gp.rev - D.revDone), list = [...due.items.slice(0, left), ...due.conns.slice(0, 1)];
    if (!list.length) return go('close');
    return startMixed(list, 'Review', () => { D.revDone += RV.list.length; go('close'); });
  }
  if (D.step === 'close') {
    page('today', `<section><p class="eyebrow">Last step</p><h1>In one line: what did you learn today?</h1><p class="muted">Writing it down is one more act of recall. Your lines are kept in your journal on the Progress page.</p>
      <textarea id="jl" rows="3" placeholder="Today I learned that…">${esc(S.journal[today()] || '')}</textarea><div class="actions"><button class="btn big" onclick="SN.closeDay()">Finish</button><button class="linkbtn" onclick="SN.closeDay(true)">Skip</button></div></section>`, 'narrow');
    return;
  }
  const m = minutesOn(today()), st = dayStatus(today());
  page('today', `<section class="session done"><p class="eyebrow" style="margin-top:0">Today</p><h1>${st === 'met' ? 'Goal met.' : 'Session done.'}</h1>
    <p class="lead">${m} of ${S.goal.min} minutes today · ${D.newDone} new lesson${D.newDone === 1 ? '' : 's'} · ${D.revDone} reviews · ${streak()} day streak</p>
    ${st !== 'met' ? `<p>${S.goal.min - m} more minutes to meet today's goal. Read ahead, or do one more lesson.</p>` : '<p>Tomorrow, your reviews will be waiting at the right moment.</p>'}
    <div class="actions"><button class="btn" onclick="SN.oneMore()">One more lesson</button><a class="btn ghost" href="#/">Home</a></div></section>`, 'narrow');
}
SN.closeDay = skip => { if (!skip) { const v = document.getElementById('jl').value.trim(); if (v) S.journal[today()] = v; } S.day.step = 'done'; save(); dayFlow(); };
SN.oneMore = async () => { const fulls = await enrolledFull(), c = fulls.find(x => courseStats(x).next); if (!c) return say('Every lesson in your courses is done. Take a new course from the Library.'); S.day.plan.push(c.id); S.day.step = 'learn'; save(); dayFlow(); };

// ---------- Home ----------
async function todayView() {
  if (!S.setup) { location.hash = '#/setup'; return; }
  const { fulls, gp, due, plan, catchUp } = await planDay();
  { const s0 = streak(); S.frMark = S.frMark || 0; if (s0 < S.frMark) S.frMark = s0 - (s0 % 7);
    if (s0 >= S.frMark + 7) { S.frMark = s0 - (s0 % 7); if ((S.freezes || 0) < 2) { S.freezes = (S.freezes || 0) + 1; toast('Streak freeze earned: one missed day will not break your streak.'); } save(); } }
  const D = S.day && S.day.date === today() ? S.day : null, m = minutesOn(today()), g = S.goal.min, pct = Math.min(100, Math.round(m / g * 100));
  const newPlan = D ? D.plan : plan, revN = Math.min(gp.rev, due.items.length), est = Math.round(revN * 0.6 + newPlan.length * 14 + 2);
  const first = course(newPlan[0] || S.enrolled[0]);
  const hr = new Date().getHours(), greet = hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening';
  const done = D && D.step === 'done';
  const nxOf = id => { const c = fulls.find(x => x.id === id); return c && courseStats(c).next ? { c, nx: courseStats(c).next } : null; };
  const firstNew = newPlan.map(nxOf).find(Boolean);
  const head = done ? 'Done for today' : catchUp && !D ? `Catching up: ${revN} reviews` : firstNew ? esc(firstNew.nx.title) : revN ? `${revN} reviews` : 'Nothing planned today';
  const kicker = !done && !(catchUp && !D) && firstNew ? `<p class="tdk">Next in ${esc(firstNew.c.title)}</p>` : '';
  const sub = done ? (dayStatus(today()) === 'met' ? 'Goal met. Your reviews will be waiting tomorrow at the right moment.' : `${Math.max(0, g - m)} minutes left to meet your goal, if you want them.`)
    : `${firstNew && revN ? `Plus ${revN} quick review${revN > 1 ? 's' : ''}. ` : newPlan.length > 1 ? `Then ${newPlan.length - 1} more new lesson${newPlan.length > 2 ? 's' : ''}. ` : ''}About ${est} minutes.`;
  // Today is one thing: start (or carry on with) today's session. The rest lives in Learn, Review, Explore and You.
  const cov = firstNew && course(firstNew.c.id).cover, days = streak();
  page('today', `<div class="td"><p class="tdtop"><span>${new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</span>${days ? `<span title="Days in a row at your goal${S.freezes ? `. ${S.freezes} streak freeze${S.freezes > 1 ? 's' : ''}: a missed day won't break it` : ''}"><b>${days} day${days > 1 ? 's' : ''}</b> in a row</span>` : ''}</p>
  <section class="tdcard${cov && !done ? '' : ' noimg'}">${cov && !done ? `<img src="${esc(cov.src)}" alt="">` : ''}<div class="tdb">
    ${kicker}<h1>${head}</h1><p class="tdk">${sub}</p>
    ${done ? `<button class="btn big" onclick="SN.oneMore()">One more lesson</button>` : !firstNew && !revN ? `<a class="btn big" href="#/library">Find a new course</a>` : `<a class="btn big" href="#/day">${D ? 'Continue' : 'Start'}</a>`}
    <p class="tdgoal" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Today's goal: ${m} of ${g} minutes"><i style="--p:${pct}%"></i>${m} of ${g} minutes today</p>
    ${done ? '' : `<details class="tdplan"><summary>What's in today's session</summary><ol>
      ${due.items.length ? `<li>Warm-up: ${Math.min(5, due.items.length)} quick reviews</li>` : ''}
      ${newPlan.map(nxOf).filter(Boolean).map(x => `<li>New lesson: ${esc(x.nx.title)} <span>${esc(x.c.title)}</span></li>`).join('')}
      ${revN > 5 ? `<li>Reviews: ${revN - Math.min(5, revN)} more, mixed across your courses</li>` : ''}
      <li>One line on what you learned</li></ol>${catchUp ? '<p>Reviews have piled up, so new lessons wait until you catch up.</p>' : ''}</details>`}</div></section>
  <div class="shead"><h2 class="sub">Your courses</h2><a class="more" href="#/library">Add a course</a></div>
  <ul class="tdrows">${S.enrolled.map(course).filter(Boolean).map(c => { const st = courseStats(c), q = st.total ? Math.round(st.done / st.total * 100) : 0; return `<li><a href="#/c/${c.id}">${c.cover ? `<img src="${esc(c.cover.src)}" alt="" loading="lazy">` : '<span></span>'}<span><b>${esc(c.title)}</b><small>${st.next ? `Next: ${esc(st.next.title)}` : 'Every lesson passed'}</small></span><span class="tp"><i style="--p:${q}%"></i>${st.done} of ${st.total} lessons</span></a></li>`; }).join('')}</ul>
  ${await careerCard(course)}${await mysteryCard()}</div>`);
}
// a course as a cover: the photo full-bleed, the title on it, progress along the bottom
function coverCard(c) {
  const st = courseStats(c), pct = st.total ? Math.round(st.done / st.total * 100) : 0;
  return `<a class="ccover" href="#/c/${c.id}" style="--accent:${acc(c.accent)}">${c.cover ? `<img src="${esc(c.cover.src)}" alt="" loading="lazy">` : ''}<i class="cbar" style="width:${pct}%"></i><span><b>${esc(c.title)}</b><small>${st.done ? `${st.done} of ${st.total} lessons` : `${st.total} lessons`}${st.next && st.done ? ' · next: ' + esc(st.next.title) : ''}</small></span></a>`;
}

// ---------- quick extras on the home page: resume, daily quiz, mistakes ----------
function mistakeItems(fulls) {
  const out = [];
  fulls.forEach(c => c.lessons.forEach(l => { if (!passed(c.id, l.id)) return; l.questions.forEach((q, i) => {
    const key = `${c.id}/${l.id}/${(q && q.k != null) ? q.k : i}`, st = S.q[key];
    if (st && q.type !== 'explain' && (st.failedLast || (st.lapses || 0) >= 2)) out.push({ lesson: l, q, i, key, c, cid: c.id, w: (st.failedLast ? 10 : 0) + (st.lapses || 0) });
  }); }));
  return out.sort((x, y) => y.w - x.w);
}
async function extrasHTML(fulls) {
  const withNext = fulls.filter(c => !(course(c.id) || {}).merged && courseStats(c).next);
  const last = withNext.sort((x, y) => (Math.max(0, ...Object.entries(S.lessons).filter(([k]) => k.startsWith(y.id + '/')).map(([, v]) => v.passed || 0))) - (Math.max(0, ...Object.entries(S.lessons).filter(([k]) => k.startsWith(x.id + '/')).map(([, v]) => v.passed || 0))))[0];
  const nx = last && courseStats(last).next, mist = mistakeItems(fulls).length, quizDone = (S.quick || {})[today()];
  const anyPassed = Object.values(S.lessons).some(x => x.passed);
  const rows = [
    nx ? `<a class="row" href="#/c/${last.id}/${nx.id}"><div><b>Pick up where you left off</b><p class="muted">${esc(nx.title)} · ${esc(last.title)}</p></div><span class="go">Resume</span></a>` : '',
    anyPassed ? `<a class="row" href="#/quick"><div><b>Daily quiz</b><p class="muted">${quizDone ? `Done today: ${quizDone} of 5. Play again for fun.` : '5 quick questions from everything you know. About 2 minutes, +20 XP bonus.'}</p></div><span class="go">${quizDone ? 'Again' : 'Play'}</span></a>` : '',
    weakUnits().length ? `<a class="row" href="#/weak"><div><b>Weak spots</b><p class="muted">${weakUnits().length} unit${weakUnits().length > 1 ? 's' : ''} where you get under 70% right</p></div><span class="go">Drill</span></a>` : '',
    `<a class="row" href="#/cards"><div><b>Your flashcards</b><p class="muted">${(S.cards || []).length ? `${cardsDue().length} due of ${(S.cards || []).length}` : 'Add your own cards and review them with everything else'}</p></div><span class="go">${cardsDue().length ? 'Review' : 'Open'}</span></a>`,
    mist ? `<a class="row" href="#/mistakes"><div><b>Fix your mistakes</b><p class="muted">${mist} question${mist > 1 ? 's' : ''} you got wrong recently</p></div><span class="go">Fix</span></a>` : ''
  ].join('');
  return rows ? `<h2 class="sub">Quick wins</h2><div class="rows extras">${rows}</div>` : '';
}
// ---------- Review: everything that brings back what you've learned, from one place ----------
async function reviewsHub() {
  const fulls = await enrolledFull(), due = mixedDue(fulls), n = due.items.length, mist = mistakeItems(fulls).length, anyPassed = Object.values(S.lessons).some(x => x.passed);
  const quizDone = (S.quick || {})[today()], weak = weakUnits().length, cards = (S.cards || []).length, cdue = cardsDue().length;
  const row = (href, title, text, go) => `<a class="row" href="${href}"><div><b>${title}</b><p class="muted">${text}</p></div><span class="go">${go}</span></a>`;
  page('review', `<section class="nightcard"><p class="nmeta">Review</p><h1>${n ? `${n} review${n > 1 ? 's' : ''} due` : anyPassed ? 'Nothing due right now' : 'Reviews start after your first lesson'}</h1>
    <p class="nsub">${n ? `Questions from lessons you've passed come back just before you'd forget them: tomorrow, in 3 days, a week, then a month. About ${Math.max(1, Math.round(Math.min(n, 30) * 0.6))} minutes.` : anyPassed ? 'Everything you\'ve learned is fresh. The next reviews come due tomorrow.' : 'Pass a lesson and its questions start coming back here at the right moments.'}</p>
    ${n ? `<button class="btn big light" onclick="SN.reviewAll()">Start reviewing</button>` : `<a class="btn big light" href="#/">${anyPassed ? 'Learn something new' : 'Go to today\'s lesson'}</a>`}</section>
  <h2 class="sub">More ways to practise</h2><div class="rows extras">
    ${anyPassed ? row('#/quick', 'Daily quiz', quizDone ? `Done today: ${quizDone} of 5. Play again for fun.` : '5 quick questions from everything you know. About 2 minutes.', quizDone ? 'Again' : 'Play') : ''}
    ${mist ? row('#/mistakes', 'Fix your mistakes', `${mist} question${mist > 1 ? 's' : ''} you got wrong recently`, 'Fix') : ''}
    ${weak ? row('#/weak', 'Weak spots', `${weak} unit${weak > 1 ? 's' : ''} where you get under 70% right`, 'Drill') : ''}
    ${row('#/cards', 'Your flashcards', cards ? `${cdue} due of ${cards}` : 'Add your own cards and review them with everything else', cdue ? 'Review' : 'Open')}</div>`, 'narrow');
}
SN.reviewAll = async () => {
  const fulls = await enrolledFull(), list = mixedDue(fulls).items.slice(0, 30);
  if (!list.length) { reviewsHub(); return; }
  startMixed(list, 'Review', () => { const r = RV.right, t = RV.list.length; save();
    document.getElementById('rv').innerHTML = finishCard('Reviews done', `${r} of ${t} right. ${r === t ? 'Every one.' : 'The ones you missed come back sooner.'}`, `<a class="btn light" href="#/reviews">Back to Review</a>`); });
};
// the finish screen: a star lights up, what went right, one way on
function finishCard(title, text, actions) {
  return `<section class="nightcard finish"><svg class="fstar" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l2.6 7.9 7.9 2.6-7.9 2.6L12 22.5l-2.6-7.9L1.5 12l7.9-2.6z"/></svg><h1>${title}</h1><p class="nsub">${text}</p><div class="actions">${actions}</div></section>`;
}
async function quickQuiz() {
  const fulls = await enrolledFull();
  const pool = shuffle(fulls.flatMap(c => c.lessons.filter(l => passed(c.id, l.id)).flatMap(l => l.questions.map((q, i) => ({ lesson: l, q, i, key: `${c.id}/${l.id}/${(q && q.k != null) ? q.k : i}`, c, cid: c.id })).filter(x => x.q.type !== 'explain' && x.q.type !== 'gen'))));
  if (!pool.length) { location.hash = '#/'; return; }
  startMixed(pool.slice(0, 5), 'Daily quiz', () => {
    const r = RV.right, first = !(S.quick || {})[today()];
    S.quick = S.quick || {}; S.quick[today()] = Math.max(r, S.quick[today()] || 0);
    if (first) addXP(20, 'Daily quiz bonus'); save(); checkAchievements();
    document.getElementById('rv').innerHTML = `<p class="eyebrow">Daily quiz</p><h1>${r === 5 ? 'Perfect' : r >= 3 ? 'Nicely done' : 'Good practice'}</h1><div class="pass"><h2>${r} of 5</h2>
      <p>${r === 5 ? 'Every one right.' : 'The ones you missed come back in your reviews soon.'}${first ? ' Bonus: +20 XP.' : ''}</p>
      <div class="actions"><a class="btn" href="#/">Back to Today</a><a class="btn ghost" href="#/quick">Another 5</a></div></div>`;
  });
}
async function mistakesReview() {
  const fulls = await enrolledFull(), list = mistakeItems(fulls).slice(0, 12);
  if (!list.length) { toast('Nothing to fix', 'No recent mistakes. Nice.'); location.hash = '#/'; return; }
  startMixed(list, 'Mistakes review', () => {
    const r = RV.right, n = RV.list.length;
    if (r === n) { S.fixed = (S.fixed || 0) + 1; addXP(30, 'Mistakes cleared'); }
    save(); checkAchievements();
    document.getElementById('rv').innerHTML = `<p class="eyebrow">Mistakes review</p><h1>${r === n ? 'All fixed' : `${r} of ${n} fixed`}</h1><div class="pass"><h2>${r} of ${n}</h2>
      <p>${r === n ? 'Every one right this time. +30 XP.' : 'The ones still wrong stay on this list until you get them.'}</p><div class="actions"><a class="btn" href="#/">Back to Today</a></div></div>`;
  });
}

// ---------- levels on the course page ----------
function levelBands(c, st) {
  return LEVELS.map(lv => {
    const ls = levelLessons(c, lv); if (!ls.length) return '';
    const open = levelOpen(c, lv), done = levelDone(c, lv), n = ls.filter(l => passed(c.id, l.id)).length, i = LEVELS.indexOf(lv);
    const units = c.units.filter(u => ls.some(l => l.unit === u.id));
    const fin = S.units[`${c.id}/final-${lv}`];
    return `<section class="level ${open ? '' : 'locked'}"><p class="eyebrow">Level ${i + 1} of 3</p><h2>${LEVEL_NAME[lv]}</h2>
      <p class="muted">${n} of ${ls.length} lessons${placed(c, lv) ? ' · placed in by test' : ''}${!open ? ` · opens when you finish ${LEVEL_NAME[LEVELS[i - 1]]}` : ''}</p><div class="bar"><div style="width:${n / ls.length * 100}%"></div></div>
      ${done ? `<p><a class="btn ghost" href="#/lfinal/${c.id}/${lv}">${fin ? `Retake the ${LEVEL_NAME[lv]} final (best ${fin.best}%)` : `Take the ${LEVEL_NAME[lv]} final`}</a></p>` : !open ? `<p class="muted">Already know this? <a href="#/place/${c.id}/${lv}">Take a 10-question placement check</a> to skip ahead.</p>` : ''}
      ${units.map(u => unitBlock(c, u, st)).join('')}</section>`;
  }).join('');
}
async function placeTest(cid, lv) {
  const c = await getCourse(cid), i = LEVELS.indexOf(lv);
  if (i < 1) { location.hash = `#/c/${cid}`; return; }
  const below = levelLessons(c, LEVELS[i - 1]), items = pickItems(c, below, 10, 0).filter(x => x.q.type !== 'explain');
  startTest(c, `Placement: skip to ${LEVEL_NAME[lv]}`, `${cid}/place-${lv}`, items);
  TS.onDone = (pct, el) => {
    if (pct >= 80) { S.levels[`${cid}/${lv}`] = today(); save(); }
    el.innerHTML = `<p class="eyebrow">${esc(c.title)}</p><h1>${pct >= 80 ? `You tested into ${LEVEL_NAME[lv]}` : 'Not yet'}</h1><div class="pass"><h2>${pct}%</h2>
      <p>${pct >= 80 ? `${LEVEL_NAME[lv]} is open now, and your next lesson starts there. You can still go back to any ${LEVEL_NAME[LEVELS[i - 1]]} lesson.` : `80 percent is needed to skip ahead. Working through ${LEVEL_NAME[LEVELS[i - 1]]} will be quick where you already know it.`}</p>
      <a class="btn" href="#/c/${cid}">Back to the course</a></div>`;
  };
}
async function levelFinal(cid, lv) {
  const c = await getCourse(cid);
  if (!levelDone(c, lv)) { location.hash = `#/c/${cid}`; return; }
  startTest(c, `${LEVEL_NAME[lv]} final`, `${cid}/final-${lv}`, pickItems(c, levelLessons(c, lv), 15, 2));
}

// ---------- learning profile on the Progress page ----------
function profileHTML(names) {
  const P = S.prof, rows = (o, f, min) => Object.entries(o).filter(([, v]) => v.n >= min).map(([k, v]) => ({ k, label: f(k), r: rate(v), n: v.n }));
  const units = rows(P.unit, k => names(k), 5).sort((a, b) => b.r - a.r);
  const TYPES = { gen: 'Maths problems', short: 'Short answers', recall: 'Longer recall', order: 'Putting things in order', explain: 'Explaining in your own words' };
  const types = rows(P.type, k => TYPES[k] || k, 3).sort((a, b) => b.r - a.r);
  const hours = rows(P.hour, k => `${k}:00`, 10).sort((a, b) => b.r - a.r);
  const avg = P.ms.n ? Math.round(P.ms.sum / P.ms.n / 1000) : null, r30 = rate(P.r30);
    if (!Object.keys(P.type).length) return '<p class="muted">Your profile builds up as you answer questions. Come back after a few sessions.</p>';
  const rws = xs => `<div class="rows">${xs.map(x => `<div class="row"><div><b>${esc(x.label)}</b><p class="muted">${x.n} answers</p></div><span>${x.r}%</span></div>`).join('')}</div>`;
  return `<h3>Strongest areas</h3>${units.length ? rws(units.slice(0, 3)) : '<p class="muted">Needs at least 5 answers in a unit.</p>'}
    <h3>Areas to work on</h3>${units.length > 3 ? rws(units.slice(-3).reverse()) : '<p class="muted">Needs answers in more units.</p>'}
    <h3>Question types</h3>${rws(types)}
    <h3>Habits</h3><div class="rows">${avg !== null ? `<div class="row"><div><b>Average time to answer</b></div><span>${avg} seconds</span></div>` : ''}${hours[0] ? `<div class="row"><div><b>Your best hour</b><p class="muted">${hours[0].r}% right</p></div><span>${esc(hours[0].label)}</span></div>` : ''}<div class="row"><div><b>Recall after 30 days or more</b><p class="muted">The target is 85%</p></div><span>${r30 === null ? 'Not yet' : r30 + '%'}</span></div></div>`;
}

// ---------- the five-year path ----------
const PATH = [
  { y: 1, name: 'Foundations', goal: 'A map of the world and of knowledge', items: [['history', 'basic'], ['world-geography', 'basic'], ['maths-foundations', 'basic'], ['economics', 'basic'], ['canada', 'basic'], ['chemistry-physics', 'basic'], ['football', 'basic']] },
  { y: 2, name: 'How things work', goal: 'Causes and mechanisms', items: [['empires', 'basic'], ['religions', 'basic'], ['philosophy', 'basic'], ['history', 'moderate'], ['economics', 'moderate'], ['how-software-works', 'basic'], ['computer-science', 'basic'], ['maths-foundations', 'moderate']] },
  { y: 3, name: 'Depth', goal: 'Names, dates, debates and comparisons', items: [['empires', 'moderate'], ['religions', 'moderate'], ['philosophy', 'moderate'], ['biology', 'basic'], ['maths-foundations', 'advanced'], ['statistics', 'basic'], ['english', 'basic'], ['literature', 'basic']] },
  { y: 4, name: 'Mastery', goal: 'Thinking like an expert', items: [['history', 'advanced'], ['empires', 'advanced'], ['religions', 'advanced'], ['philosophy', 'advanced'], ['economics', 'advanced'], ['calculus', 'basic'], ['psychology', 'basic']] },
  { y: 5, name: 'Synthesis', goal: 'Connecting everything', items: [['calculus', 'moderate'], ['astronomy', 'basic'], ['politics', 'basic'], ['arts', 'basic'], ['military-history', 'basic'], ['debate', 'basic']] },
];
function pathView() {
  const prog = ([id, lv]) => { const c = course(id); if (!c) return null; const ls = c.lessons.filter(l => (l.level || 'basic') === lv); return { c, lv, n: ls.filter(l => passed(id, l.id)).length, t: ls.length }; };
  const years = PATH.map(Y => { const it = Y.items.map(prog).filter(x => x && x.t), n = it.reduce((a, x) => a + x.n, 0), t = it.reduce((a, x) => a + x.t, 0); return { ...Y, it, n, t }; });
  const cur = years.find(Y => Y.n < Y.t) || years[years.length - 1], nx = cur.it.find(x => x.n < x.t);
  const total = years.reduce((a, Y) => a + Y.t, 0), doneAll = years.reduce((a, Y) => a + Y.n, 0), perDay = goalPlan(S.goal.min).n;
  const left = total - doneAll, daysPerWeek = S.goal.days.length || 7, weeks = Math.ceil(left / Math.max(1, perDay * daysPerWeek));
  page('path', `<section><p class="eyebrow">The five-year path</p><h1>Year ${cur.y}: ${esc(cur.name)}</h1><p class="lead">${esc(cur.goal)}. ${doneAll} of ${total} path lessons done. At ${S.goal.min} minutes a day, ${S.goal.days.length} days a week, the rest takes about ${weeks > 104 ? Math.round(weeks / 52) + ' years' : weeks + ' weeks'}.</p>
    ${nx ? `<p>Next on the path: <b>${esc(nx.c.title)}</b>, ${LEVEL_NAME[nx.lv]} level. ${S.enrolled.includes(nx.c.id) ? `<a class="btn" href="#/c/${nx.c.id}">Continue</a>` : `<button class="btn" onclick="SN.toggle('${nx.c.id}')">Take this course</button>`}</p>` : ''}</section>
  ${years.map(Y => `<section class="unit year ${Y === cur ? 'cur' : ''}"><p class="eyebrow">Year ${Y.y}${Y === cur ? ' · you are here' : Y.n >= Y.t && Y.t ? ' · complete' : ''}</p><h2>${esc(Y.name)}</h2><p class="muted">${esc(Y.goal)} · ${Y.n} of ${Y.t} lessons</p><div class="bar"><div style="width:${Y.t ? Y.n / Y.t * 100 : 0}%"></div></div>
    <ol class="lessons">${Y.it.map((x, k) => `<li class="${x.n >= x.t ? 'ok' : x === nx ? 'nx' : ''} withthumb">${cthumb(x.c.id, 'lthumb')}<span class="num">${k + 1}</span><a href="#/c/${x.c.id}">${esc(x.c.title)}</a><span class="st">${LEVEL_NAME[x.lv]} · ${x.n} of ${x.t}</span></li>`).join('')}</ol></section>`).join('')}
  <p class="muted">You can take any course at any time. The path just keeps the order that builds best: basics first, then depth.</p>`);
}

// ---------- Courses (enrol / leave) ----------
// One card per course: picture, progress, a clear Open button.
function courseCard(c, mine) {
  const st = courseStats(c), pct = Math.round(st.done / st.total * 100);
  return `<div class="mcard" style="--accent:${acc(c.accent)}">
    <a class="mcover" href="#/c/${c.id}" tabindex="-1" aria-label="${esc(c.title)}">${cover(c, groupOf(c))}</a>
    <div class="mbody"><h2><a href="#/c/${c.id}">${esc(c.title)}</a></h2><p class="muted">${esc(c.promise)}</p>
      ${mine ? `<div class="bar" role="progressbar" aria-label="Course progress" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div><span class="muted">${st.done} of ${st.total} lessons understood${st.next ? ' · next: ' + esc(st.next.title) : ''}</span>`
        : `<span class="muted">${c.lessons.length} lessons · ${c.units.length} units</span>`}
      <div class="macts">${mine === 'paused' ? `<button class="btn" onclick="SN.resume('${c.id}')">Resume</button><a class="linkbtn" href="#/c/${c.id}">Look inside</a><button class="linkbtn" onclick="SN.toggle('${c.id}')">Leave</button>`
        : mine ? `<a class="btn" href="#/c/${c.id}">Open course</a><button class="linkbtn" onclick="SN.pause('${c.id}')">Pause</button><button class="linkbtn" onclick="SN.toggle('${c.id}')">Leave</button>`
        : `<a class="btn ghost" href="#/c/${c.id}">Look inside</a><button class="btn" onclick="SN.toggle('${c.id}')">Take this course</button>`}</div></div></div>`;
}
async function coursesView() {
  const mine = INDEX.filter(c => S.enrolled.includes(c.id)), paused = INDEX.filter(c => (S.paused || []).includes(c.id));
  const shelf = await careerShelf(course);
  page('courses', `<h1>Learn</h1>${shelf}${shelf && mine.length ? '<h2 class="sub">Your other courses</h2>' : ''}
  ${mine.length ? `<div class="mcards">${mine.map(c => courseCard(c, true)).join('')}</div>` : `<div class="emptyst"><p class="lead">You're not taking a course right now.</p><a class="btn" href="#/library">Find one in Explore</a></div>`}
  ${paused.length ? `<h2 class="sub">Paused</h2><p class="muted">Paused courses keep all your progress. Their reviews wait until you resume.</p><div class="mcards">${paused.map(c => courseCard(c, 'paused')).join('')}</div>` : ''}
  <p><a class="btn ghost" href="#/library">Explore all ${siteCount().courses} courses</a></p>`);
}
function libraryView() {
  page('library', `<section class="libhero"><h1>Explore</h1><p class="lead">${siteCount().courses} courses and ${siteCount().lessons.toLocaleString()} lessons. Open any course to look inside; take up to three at a time.</p>${S.profile ? '' : '<p><a class="btn" href="#/find">Find the right courses for me</a></p>'}<p class="libjump"><a href="#/careers">Careers: paths to a real job</a><a href="#/code">Code pad: write and run code</a></p></section>
  ${library(INDEX, 'browse')}`);
  SN.find('');
}
const streakDays = () => streak();
function weekGoal() {
  const days = Array.from({ length: 7 }, (_, i) => new Date(Date.now() - (6 - i) * 864e5).toLocaleDateString('en-CA'));
  const LBL = { met: 'Goal met', part: 'Partly met', rest: 'Rest day', miss: 'Missed', open: 'Today', none: '' };
  const met = days.filter(d => dayStatus(d) === 'met').length, planned = days.filter(d => S.goal.days.includes(new Date(d + 'T12:00').getDay())).length;
  return `<div class="rows week">${days.map(d => `<div class="row"><div><b>${new Date(d + 'T12:00').toLocaleDateString(undefined, { weekday: 'long' })}</b></div><span class="muted">${minutesOn(d)} min</span><span class="st ${dayStatus(d)}">${LBL[dayStatus(d)]}</span></div>`).join('')}</div>
  <p class="muted">${met} of ${planned} study days met at ${S.goal.min} minutes a day. <a href="#/settings">Change your goal</a>.</p>
  ${Object.keys(S.journal).length ? `<details class="journal"><summary>Your journal (${Object.keys(S.journal).length} ${Object.keys(S.journal).length === 1 ? 'line' : 'lines'})</summary><ul>${Object.entries(S.journal).sort((a, b) => b[0] < a[0] ? -1 : 1).slice(0, 60).map(([d, t]) => `<li><span class="muted">${d}</span> ${esc(t)}</li>`).join('')}</ul></details>` : ''}`;
}
function heat(weeks = 12) {
  const days = [], now = new Date(); now.setHours(12);
  const start = new Date(now - (weeks * 7 - 1) * 864e5);
  for (let i = 0; i < weeks * 7; i++) { const d = new Date(+start + i * 864e5).toLocaleDateString('en-CA'); const v = minutesOn(d) || (S.log[d] ? 5 : 0); days.push({ d, v }); }
  const g = S.goal.min, lvl = v => v === 0 ? 0 : v * 2 < g ? 1 : v < g ? 2 : v < g * 2 ? 3 : 4;
  return `<div class="heat" role="img" aria-label="Study activity over the last ${weeks} weeks">${days.map(x => `<i class="h${lvl(x.v)}" title="${x.d}: ${x.v} minutes"></i>`).join('')}</div>`;
}
function minutesChart() {
  const days = [...Array(14)].map((_, k) => { const d = new Date(Date.now() - (13 - k) * 864e5); return { d, m: minutesOn(d.toISOString().slice(0, 10)) || 0 }; });
  const g = S.goal.min || 30, top = Math.max(g, ...days.map(x => x.m)) * 1.15, W = 640, H = 170, bw = W / 14;
  const bars = days.map((x, k) => { const h = x.m / top * (H - 28); return `<rect x="${k * bw + 6}" y="${H - 22 - h}" width="${bw - 12}" height="${Math.max(h, x.m ? 2 : 0)}" rx="3" class="${x.m >= g ? 'met' : x.m ? 'part' : ''}"><title>${x.d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}: ${Math.round(x.m)} min</title></rect><text x="${k * bw + bw / 2}" y="${H - 6}" text-anchor="middle">${x.d.toLocaleDateString(undefined, { weekday: 'narrow' })}</text>`; }).join('');
  const gy = H - 22 - g / top * (H - 28);
  return `<figure class="mchart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Minutes studied per day for the last 14 days"><line x1="0" x2="${W}" y1="${gy}" y2="${gy}" class="goal"/><text x="${W - 4}" y="${gy - 5}" text-anchor="end" class="gl">Goal ${g} min</text>${bars}</svg><figcaption>${Math.round(days.reduce((s, x) => s + x.m, 0))} minutes in two weeks · ${days.filter(x => x.m >= g).length} days at goal</figcaption></figure>`;
}
async function progressView() {
  const taken = INDEX.filter(c => S.enrolled.includes(c.id) || (S.paused || []).includes(c.id) || courseStats(c).done);
  const passedN = Object.values(S.lessons).filter(x => x.passed).length, qN = Object.keys(S.q).length;
  const fulls = await Promise.all(taken.map(c => getCourse(c.id)));
  const kept = fulls.reduce((n, f) => n + retained(f).n, 0);
  const wk = Date.now() - 7 * 864e5, wLessons = Object.values(S.lessons).filter(x => x.passed && x.passed >= wk).length;
  const wDays = [...Array(7)].map((_, k) => new Date(Date.now() - k * 864e5).toLocaleDateString('en-CA'));
  const wMin = Math.round(wDays.reduce((t, d) => t + (minutesOn(d) || 0), 0)), wRev = wDays.reduce((t, d) => t + ((S.log[d] || {}).reviews || 0), 0);
  page('progress', `<div class="youhead"><h1>You</h1><a class="btn small ghost" href="#/settings">Settings</a></div>
  <p class="lead">${wLessons || wRev ? `This week: ${wLessons} new lesson${wLessons === 1 ? '' : 's'}, ${wRev} review${wRev === 1 ? '' : 's'} and ${wMin} minutes.` : 'Nothing logged this week yet.'}</p>
  <section class="progress"><div><b>${streakDays()}</b><span>day streak</span></div><div><b>${passedN}</b><span>lessons understood</span></div><div><b>${kept}</b><span>ideas you can still explain</span></div><div><b>${qN}</b><span>questions in review</span></div></section>
  <h2 class="sub">The last two weeks</h2>${minutesChart()}
  ${weakUnits().length ? `<p><a class="btn ghost" href="#/weak">See your weak spots (${weakUnits().length})</a></p>` : ''}
  <h2 class="sub">Level and XP</h2>${levelHTML()}
  <h2 class="sub">Achievements</h2>${achievementsHTML()}
  <h2 class="sub">Your goal this week</h2>${weekGoal()}
  <h2 class="sub">Your learning profile</h2>${profileHTML(k => { const [cid, uid] = k.split('/'), c = course(cid), u = c && c.units.find(x => x.id === uid); return u ? `${u.title} (${c.title})` : k; })}
  <h2 class="sub">The last 12 weeks</h2>${heat()}<p class="muted">Each square is a day. Darker means more minutes studied, measured against your goal.</p>
  <h2 class="sub">Courses</h2>
  ${taken.length ? `<div class="pcourses">${taken.map(c => { const st = courseStats(c), pct = Math.round(st.done / st.total * 100), us = c.units.map(u => S.units[c.id + '/' + u.id]).filter(Boolean);
    return `<a class="prow" href="#/c/${c.id}" style="--accent:${acc(c.accent)}"><span class="pc">${cover(c)}</span><span class="pb"><b>${esc(c.title)}</b><span class="lbar"><i style="width:${pct}%"></i></span><span class="muted">${st.done} of ${st.total} lessons · ${pct}%${us.length ? ` · ${us.length} unit review${us.length > 1 ? 's' : ''} passed` : ''}${(S.paused || []).includes(c.id) ? ' · paused' : ''}</span></span></a>`; }).join('')}</div>` : '<p class="muted">Take a course to see your progress here.</p>'}`);
}
SN.pause = id => { S.enrolled = S.enrolled.filter(x => x !== id); S.paused = [...new Set([...(S.paused || []), id])]; if (S.active === id) S.active = S.enrolled[0] || null; if (S.sess && S.sess.cid === id) S.sess = null; save(); coursesView(); };
SN.resume = id => { if (S.enrolled.length >= 3 && !isAdmin()) return say('You are taking three courses. Pause or leave one first.'); S.paused = (S.paused || []).filter(x => x !== id); S.enrolled.push(id); if (!S.active) S.active = id; save(); coursesView(); };
SN.toggle = id => { S.paused = (S.paused || []).filter(x => x !== id); const i = S.enrolled.indexOf(id); if (i >= 0) S.enrolled.splice(i, 1); else { if (S.enrolled.length >= 3 && !isAdmin()) return say('Three courses at most.'); S.enrolled.push(id); } if (!S.enrolled.includes(S.active)) S.active = S.enrolled[0] || null; save(); coursesView(); };

// ---------- Course page ----------
// a unit as a stretch of path: each lesson a stop (done, next, open, later), the unit review as the checkpoint at the end
const PICO = { done: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>', dot: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.5"/></svg>', gate: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4m0 0h11l-2 4 2 4H6"/></svg>' };
// the course at a glance: size, time, levels, and how much of it is checked against sources
const checkedShare = c => { const n = (c && c.lessons || []).length; return n && c.lessons.filter(l => l.src).length / n >= 0.9; };
function courseFacts(c) {
  if (!c || !c.lessons) return '';
  const n = c.lessons.length, hrs = Math.max(1, Math.round(n * 9 / 60)), lv = [...new Set(c.lessons.map(l => l.level))].length, src = c.lessons.filter(l => l.src).length;
  return `<p class="cfacts"><span>${n} lessons</span><span>about ${hrs} hour${hrs > 1 ? 's' : ''}</span><span>${lv} level${lv > 1 ? 's' : ''}</span>${src ? `<span>${src === n ? 'every lesson' : `${src} lesson${src > 1 ? 's' : ''}`} checked against sources</span>` : ''}</p>`;
}
function unitBlock(c, u, st) {
  const cid = c.id, ui = c.units.indexOf(u), ls = c.lessons.map((l, i) => ({ l, i })).filter(x => x.l.unit === u.id);
  const rows = ls.map(({ l, i }) => {
    const ok = passed(cid, l.id), open = isOpen(c, i), nx = st.next && st.next.id === l.id, cls = ok ? 'done' : nx ? 'next' : open ? 'open' : 'later';
    const stop = open || ok ? `<a class="ui-stop" href="#/c/${cid}/${l.id}" tabindex="-1" aria-hidden="true">${ok ? PICO.done : PICO.dot}</a>` : `<span class="ui-stop">${PICO.dot}</span>`;
    return `<li class="${cls}">${stop}<div class="pinfo">${open || ok ? `<a href="#/c/${cid}/${l.id}">${esc(l.title)}</a>` : `<span>${esc(l.title)}</span>`}<span class="ui-meta">Lesson ${i + 1}${ok ? ' · Done' : nx ? ' · Next' : ''}</span></div></li>`; }).join('');
  const ud = unitDone(c, u.id), best = (S.units[cid + '/' + u.id] || {}).best;
  const gate = `<li class="gate ${best >= 70 ? 'done' : ud ? 'next' : 'later'}">${ud ? `<a class="ui-stop" href="#/unit/${cid}/${u.id}" tabindex="-1" aria-hidden="true">${PICO.gate}</a>` : `<span class="ui-stop">${PICO.gate}</span>`}<div class="pinfo">${ud ? `<a href="#/unit/${cid}/${u.id}">Unit checkpoint</a>` : '<span>Unit checkpoint</span>'}<span class="ui-meta">${best != null ? `Best ${best}%${best >= 70 ? '' : ' · try again'}` : ud ? 'A short review of the whole unit' : 'Opens when the unit is done'}</span></div></li>`;
  return `<section class="unit cunit" id="u-${esc(u.id)}"><p class="eyebrow">Unit ${ui + 1}</p><h3>${esc(u.title)}</h3>${u.question ? `<p class="muted">${esc(u.question)}</p>` : ''}<ol class="ui-path cpath" style="--a:${acc(c.accent)}">${rows}${gate}</ol></section>`;
}
async function courseView(cid) {
  const c = await getCourse(cid), st = courseStats(c);
  const unitHTML = levelBands(c, st), deck = await deckFor((course(cid) || {}).merged || cid);
  page('courses', `<div class="chead${course(cid) && course(cid).cover ? ' withcover' : ''}" style="--accent:${acc(c.accent)}">${course(cid) && course(cid).cover ? `<div class="chcover">${cthumb(cid, 'chimg')}</div>` : ''}<div class="chtext">${course(cid) && course(cid).merged ? `<p class="note">This course has been merged into <a href="#/c/${course(cid).merged}">${esc((course(course(cid).merged) || {}).title || 'a deeper course')}</a>. Your progress was carried over, and the new course has replaced this one in your list.</p>` : ''}<p class="eyebrow">${course(cid) && course(cid).imported && !checkedShare(course(cid)) ? 'Starter course · converted from the old flashcards, not yet rewritten in depth' : 'Course'}</p><h1>${cicon(cid, 'cicon h1i')}${esc(c.title)}${isPremium(course(cid)) ? ' ' + premTag() : ''}</h1><p class="lead">${esc(c.promise)}</p>${courseFacts(course(cid))}${careersWith(cid).length ? `<p class="muted">Used in these careers: ${careersWith(cid).map(x => `<a href="#/careers/${x.id}">${esc(x.title)}</a>`).join(', ')}</p>` : ''}${isPremium(course(cid)) && premLocked() ? `<p class="note">This is a Premium course. <a href="#/premium">See what Premium includes</a>.</p>` : ''}
  <div class="bar"><div style="width:${st.done / st.total * 100}%"></div></div><p class="muted">${st.done} of ${st.total} lessons understood</p>
  ${st.next ? `<a class="btn" href="#/c/${cid}/${st.next.id}">${st.done ? 'Continue' : 'Start'}: ${esc(st.next.title)}</a>` : ''} ${dueQuestions(c).length ? `<a class="btn ghost" href="#/review/${cid}">Review (${dueQuestions(c).length} due)</a>` : ''}${(S.units[cid + '/final'] || {}).best >= 80 ? ` <a class="btn ghost" href="#/cert/${cid}">Your certificate</a>` : ''}</div></div>
  ${deck ? `<a class="ecta" href="#/know/${esc(deck.id)}"><span><b>Play the ${esc(deck.title)} encyclopedia</b><small>${deck.n.toLocaleString()} ${deck.group === 'Sports' ? 'players, positions, champions and records' : 'names, dates and facts'} to collect through games.</small></span></a>` : ''}
  ${cid === 'religions' ? `<section class="refbox"><h2>Reference</h2><p class="muted">Go deeper alongside the lessons.</p><div class="refgrid">
    <a href="#/ref/religions">Religions in depth</a><a href="#/ref/scripture">Scriptures in order: drills</a><a href="#/ref/trees">Denomination trees</a><a href="#/ref/timeline">Timeline</a><a href="#/ref/figures">407 figures</a><a href="#/ref/texts">Texts in context</a></div></section>` : ''}
  ${isAdmin() && SPORTS.has(cid) && !(REMOTE_OK && heads()) ? `<p class="note">${REMOTE_OK ? 'Player photos are off in this browser. <a href="#/settings">Load your roster file in Settings</a> to show headshots here.' : `Player photos can't show inside Claude, which blocks pictures from other websites. <a href="${LIVE}#/c/${esc(cid)}" target="_blank" rel="noopener">Open this course on the live site</a> and load your roster file there.`}</p>` : ''}<nav class="tabs">${c.timeline !== false ? `<a href="#/timeline/${cid}">Course timeline</a>` : ''}${(c.people || []).length ? `<a href="#/people/${cid}">People (${c.people.length})</a>` : ''}${allDone(c) ? `<a href="#/final/${cid}">Final exam${S.units[cid + '/final'] ? ' (best ' + S.units[cid + '/final'].best + '%)' : ''}</a>` : `<span class="muted">Final exam opens when every unit is done</span>`}</nav>
  <h2 class="sub">Units</h2>${unitCards(c)}${c.lessons.some(l => (l.pre || []).length) && !(course(cid) || {}).imported ? `<details class="cmapd"><summary>Course map: how the lessons build on each other</summary>${courseMap(c)}</details>` : ''}${unitHTML}`);
}

// ---------- lesson text: **bold**, *titles*, `code`, lists and small tables ----------
const inline = s => esc(s).split(/(`[^`]+`)/).map(x => /^`[^`]+`$/.test(x) ? `<code>${x.slice(1, -1)}</code>` : x.replace(/\*\*([^*\n]+)\*\*/g, '<b class="kt">$1</b>').replace(/(^|[^*\w])\*([^*\s](?:[^*\n]*[^*\s])?)\*(?![*\w])/g, '$1<em>$2</em>')).join('');
const plain = s => String(s ?? '').replace(/\*\*([^*\n]+)\*\*/g, '$1').replace(/(^|[^*\w])\*([^*\s](?:[^*\n]*[^*\s])?)\*(?![*\w])/g, '$1$2');
function rich(p, gp, fmt) {   // one paragraph of a lesson file; a paragraph can hold an opening line and then a list
  const rows = p.split('\n'), kind = x => /^\s*[-*] /.test(x) ? 'ul' : /^\s*\d+[.)] /.test(x) ? 'ol' : /^\|.*\|\s*$/.test(x) ? 'table' : 'p';
  if (rows.every(x => kind(x) === 'p') || (rows.length === 1 && kind(p) === 'ol')) return `<p data-gp="${gp}">${fmt(p)}</p>`;
  const out = []; rows.forEach(x => { const k = kind(x), last = out[out.length - 1]; if (last && last.k === k) last.v.push(x); else if (last && k === 'p' && last.k !== 'p' && /^\s/.test(x)) last.v[last.v.length - 1] += ' ' + x.trim(); else out.push({ k, v: [x] }); });
  return `<div class="rich" data-gp="${gp}" data-say="${esc(plain(rows.map(x => x.replace(/^\s*([-*]|\d+[.)]) /, '').replace(/^\|[\s:|-]+\|\s*$/, '').replace(/\s*\|\s*/g, ', ').replace(/`/g, '').trim()).filter(Boolean).map(x => /[.!?:]$/.test(x) ? x : x + '.').join(' ')))}">${out.map(({ k, v }) => { if (k === 'p') return `<p>${fmt(v.join(' '))}</p>`;
    if (k === 'table') { const cells = v.filter(x => !/^\|[\s:|-]+\|\s*$/.test(x)).map(x => x.trim().slice(1, -1).split('|').map(c => c.trim())); return `<div class="ltable"><table><thead><tr>${cells[0].map(c => `<th>${fmt(c)}</th>`).join('')}</tr></thead><tbody>${cells.slice(1).map(c => `<tr>${c.map(x => `<td>${fmt(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; }
    return `<${k}>${v.map(x => `<li>${fmt(x.replace(/^\s*([-*]|\d+[.)]) /, ''))}</li>`).join('')}</${k}>`; }).join('')}</div>`;
}

// ---------- Lesson ----------
let L = null; // the check in progress
async function lessonView(cid, lid) {
  const c = await getCourse(cid), idx = c.lessons.findIndex(l => l.id === lid), l = c.lessons[idx];
  if (!l) { location.hash = `#/c/${cid}`; return; }
  if (!isOpen(c, idx) && !passed(cid, lid) && !(await onPath(cid, lid, course))) { page('courses', `<p class="eyebrow">${esc(c.title)}</p><h1>${esc(l.title)}</h1><p>This lesson opens after you pass the one before it.</p><a class="btn" href="#/c/${cid}/${courseStats(c).next.id}">Go to your next lesson</a>`); return; }
  const unit = c.units.find(u => u.id === l.unit), ref = l.visuals.some(v => v.kind === 'tree') ? await getRef() : null;
  const world = l.visuals.some(v => v.kind === 'map') ? await getWorld().catch(() => null) : null;
  const vis = k => l.visuals.filter(v => v.kind === k);
  // A run of "Name: fact" lines reads as a compact list, with the flag beside each country when the lesson has flags.
  const flagOf = {}; vis('flags').forEach(v => String(v.arg).split(';').forEach(x => { const [cc, n] = x.split('='); if (n) flagOf[n.trim()] = cc.trim(); }));
  const FACT = /^(?!Example: )([^:]{2,60}): (.+)$/;
  const COVERS = /^In this lesson: (.+?)\.?$/;
  const andList = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a[0] || '';
  const covers = (p, i, j) => { const t = p.match(COVERS)[1].split(/, | and (?=[^,]+$)/).map(x => x.trim()).filter(Boolean);
    return `<ul class="tchips" tabindex="0" data-gp="${i}.${j}" data-say="${esc('This lesson covers ' + andList(t) + '.')}" aria-label="Topics in this lesson">${t.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`; };
  // generic headings over a list of terms name the terms instead; the opening "Why it matters" needs no heading
  const GENERIC = new Set(['The basic idea', 'More to know', 'Going deeper', 'A closer look', 'Key terms']);
  const STOCK = new Set(['Why it matters', 'The basic idea', 'How it works', 'Going deeper', 'More to know']);   // labels every lesson shares say nothing, so the text simply runs on
  const headOf = s => { if (s.h === 'Watch out for') return 'Common mistakes'; if (s.h === 'Why it matters' || s.h === 'How it works') return ''; if (!GENERIC.has(s.h)) return s.h;
    const terms = s.p.map(p => plain((p.match(FACT) || [])[1])).filter(t => t && t !== 'In this lesson' && t.length <= 40);
    if (terms.some(t => t.length > 26)) return STOCK.has(s.h) ? '' : s.h;   // long terms make a heading nobody can read
    return terms.length >= 2 && terms.length >= s.p.length * 0.6 ? (terms.length <= 4 ? andList(terms) : `${terms.slice(0, 3).join(', ')} and ${terms.length - 3} more`) : STOCK.has(s.h) ? '' : s.h; };
  const body = (s, i) => (s.p.length >= 3 && s.p.filter(p => FACT.test(p)).length >= s.p.length * 0.6) || s.p.some(p => { const m = p.match(FACT); return m && flagOf[m[1]]; })
    ? `<dl class="flist">${s.p.map((p, j) => { if (COVERS.test(p)) return covers(p, i, j); const m = p.match(FACT); return m ? `<div class="fact" data-gp="${i}.${j}">${flagOf[m[1]] ? `<img data-flag="${esc(flagOf[m[1]])}" alt="Flag of ${esc(m[1])}" width="60" height="45">` : ''}<dt>${inline(m[1]).replace(/<\/?b[^>]*>/g, '')}</dt><dd>${inline(m[2])}</dd></div>` : `<div class="fact" data-gp="${i}.${j}"><dd>${inline(p)}</dd></div>`; }).join('')}</dl>`
    : s.p.map((p, j) => COVERS.test(p) ? covers(p, i, j) : p.startsWith('```') ? `<pre class="code"><code>${esc(p.replace(/^```[a-z]*\n?/, '').replace(/\n?```$/, ''))}</code></pre>` : /^Example: /.test(p) ? `<div class="exbox"><span class="exlab">Example</span>${rich(p.replace(/^Example: /, ''), `${i}.${j}`, fmt)}</div>` : rich(p, `${i}.${j}`, fmt)).join('');
  const kterms = ((l.sections[0] && l.sections[0].p.find(p => COVERS.test(p)) || '').match(COVERS) || [, ''])[1].split(/, | and (?=[^,]+$)/).map(x => x.trim()).filter(x => x.length >= 3 && x.length <= 40);
  const flat = x => plain(String(x)).replace(/^[-\s]+/, '').replace(/\s+/g, ' ').trim(), lbody = flat(l.sections.flatMap(s => s.p).join(' ')), said = x => lbody.includes(flat(x).slice(0, 60));
  const kseen = new Set(), fmt = s => bold(inline(s));
  const bold = html => { kterms.forEach(t => { if (kseen.has(t)) return; const re = new RegExp(`(^|[^\\w>])(${esc(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?=[^\\w]|$)`, 'i');
    if (re.test(html)) { html = html.replace(re, '$1<b class="kt">$2</b>'); kseen.add(t); } }); return html; };
  const flagsInFacts = l.sections.some(s => s.p.some(p => { const m = p.match(FACT); return m && flagOf[m[1]]; }));
  const kindOf = h => ({ 'Why it matters': 'why', 'The basic idea': 'basic', 'How it works': 'how', 'A closer look': 'closer', 'Watch out for': 'watch' })[h] || 'other';
  const sec = (s, i) => `<section class="lsec k-${kindOf(s.h)}" id="sec-${i}">${headOf(s) ? `<h2 data-h="${esc(s.h)}">${esc(headOf(s))}</h2>` : ''}${body(s, i)}<div class="secbar"><button class="linkbtn" onclick="SN.reex(${i},this)">Explain this differently</button></div><div class="reex"></div></section>`;
  const ppl = (c.people || []).filter(p => p.lessons.includes(lid));
  const csteps = CITYC.has(cid) && !vis('guide').length ? cityScan(l) : null, cworld = csteps ? world || await getWorld().catch(() => null) : null;
  const gfig = (vis('guide').length && guideFig(vis('guide')[0], l)) || (cworld && cityGuide(cworld, csteps)) || (world && vis('map').length && mapGuide(world, vis('map')[0].arg, l)) || chessGuide(l) || dgGuide(l) || cmGuide(l) || (G = null, '');
  const words = l.sections.reduce((n, s) => n + s.p.join(' ').split(/\s+/).length, 0);
  const mq = words > 350 && l.sections.length >= 4 ? l.questions.find(q => q.type === 'short' && (q.choices || []).length >= 2 && q.a.length <= 60) : null;
  const midAt = mq ? Math.floor(l.sections.length / 2) : -1;
  const midq = mq ? `<aside class="midq" aria-label="Quick check"><p class="midlab">Quick check, not scored</p><p class="q">${esc(mq.q)}</p><div class="opts">${shuffle([mq.a, ...mq.choices.slice(0, 3)]).map(o => `<button class="opt" data-ok="${o === mq.a ? 1 : 0}" onclick="SN.midq(this)">${esc(o)}</button>`).join('')}</div><p class="midwhy" hidden>${esc(mq.why || '')}</p></aside>` : '';
  const sections = l.sections.map((s, i) => (i === midAt ? midq : '') + sec(s, i) + (i === 0 ? (vis('photo').length ? vis('photo').map(photo).join('') : '') + (flagsInFacts ? '' : vis('flags').map(v => flagsGrid(v.arg)).join('')) + (G && G.type === 'cm' ? '' : vis('cmap').map(v => cmap(v.arg, l.title)).join('')) : i === 1 ? (world && !(G && G.type === 'map') ? vis('map').map(v => worldMap(world, v.arg, false, Math.min(innerWidth - 32, 660))).join('') : '') + vis('econ').map(v => econChart(v.arg)).join('') + ['numline', 'fracbar', 'array', 'shape'].flatMap(k => vis(k)).map(v => mathVisual(v.kind, v.arg)).join('') : i === 2 ? vis('tree').map(v => tree(ref, v.arg)).join('') : '') + (i === Math.min(1, l.sections.length - 1) ? DKINDS.flatMap(k => vis(k)).filter(v => !(G && G.type === 'dg' && G.v === v)).map(v => diagram(v)).join('') : '') + (i === 0 ? teamStrip(cid, l) + headStrip(l) : ''));
  const br = l.bridge ? l.bridge.split('/') : null, brc = br && course(br[0]);
  L = { c, l, cid, lid, step: 'read' };
  page('courses', `<article class="lesson" style="--accent:${acc(c.accent)}"><nav class="lcrumb" aria-label="Where you are"><a href="#/c/${cid}">${esc(c.title)}</a><span>${esc(unit.title)}</span><span class="lcount">Lesson ${idx + 1} of ${c.lessons.length}</span></nav>
  <h1>${esc(l.title)}</h1>${l.summary && !said(l.summary) ? `<p class="lsum">${inline(l.summary)}</p>` : ''}${course(cid) && course(cid).merged ? `<p class="note">This is an old course. Its lessons now live in <a href="#/c/${finalId(cid)}">${esc((course(finalId(cid)) || {}).title || 'a newer course')}</a>, with photos, maps and better questions.</p>` : ''}${audioBar()}${l.when.label ? `<p class="muted when"><span class="when-date">${esc(l.when.label)}</span><a class="when-link" href="#/timeline/${cid}">See it on the timeline <span aria-hidden="true">→</span></a></p>` : ''}${passed(cid, lid) ? '<p class="badge">You passed this lesson</p>' : ''}
  ${gfig ? `<div class="gwrap">${gfig}${sections.join('')}</div>` : sections.join('')}
  <details class="lfb"><summary>Report a problem with this lesson</summary><span class="fbk">It is <button onclick="SN.flag(0,'confusing',this)">confusing</button><button onclick="SN.flag(0,'wrong',this)">wrong</button><button onclick="SN.flag(0,'dull',this)">dull</button></span></details>
  ${(l.recap || []).length || kterms.length ? `<section class="recap" aria-label="Now you know">${(l.recap || []).length ? `<h2>Now you know</h2><ul>${l.recap.map(x => `<li>${inline(x)}</li>`).join('')}</ul>` : ''}${kterms.length ? `<p class="kterms"><span>Key terms</span> ${kterms.map(esc).join(' · ')}</p>` : ''}</section>` : ''}
  ${vis('links').length ? links(c, l) : ''}
  ${(l.sources || []).length ? `<aside class="srcs"><h3>Checked against</h3><ul>${l.sources.map(x => `<li><a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a></li>`).join('')}</ul></aside>` : ''}
  ${ppl.length ? `<aside class="people"><h3>People in this lesson</h3><div class="chips">${ppl.map(p => `<a href="#/people/${cid}/${encodeURIComponent(p.name)}">${esc(p.name)}</a>`).join('')}</div></aside>` : ''}
  ${l.reference || l.drills.length || brc ? `<aside class="more"><h3>Go further</h3>${l.reference ? `<a href="#/ref/religions/${l.reference}">Read the full ${esc(l.reference.charAt(0).toUpperCase() + l.reference.slice(1))} page</a>` : ''}${l.drills.map(d => `<a href="#/drill/${d}">Practise a list in order: ${esc(d)}</a>`).join('')}${brc ? `<a href="#/c/${br[0]}/${br[1]}">Also in ${esc(brc.title)}: ${esc((brc.lessons.find(x => x.id === br[1]) || {}).title || '')}</a>` : ''}</aside>` : ''}
  ${l.questions.some(q => q.type === 'gen') ? `<section class="practice" id="practice"><h2>Practice</h2><p class="muted">Unlimited problems of this kind, each one new. Practice does not affect your reviews.</p><button class="btn ghost" onclick="SN.practice()">Give me a problem</button></section>` : ''}
  ${l.lab ? '<div id="lab"></div>' : ''}<section id="check" class="check"></section></article>`, 'narrow');
  if (l.lab) mountLab(document.getElementById('lab'), `${cid}/${lid}`, l.lab);
  renderCheck(); if (G) guideWatch();
  if (cardsFor(cid) && !CARDS_OFF.has(cid + '/' + lid)) buildCards(l, cid, lid);
}

// ---------- lessons as short cards (tools/DESIGN.md): one idea at a time, a question between them ----------
// Hockey is the trial; Settings can turn cards on for every course, or off. "Read as one page" switches back for this lesson.
const cardsFor = cid => (S.settings.cards || 'trial') === 'all' || ((S.settings.cards || 'trial') === 'trial' && CARD_TRIAL.has(cid));
const CARD_TRIAL = new Set(['hockey']), CARDS_OFF = new Set();
let CS = null;
// a question missed on a card goes to the review pile: it comes back soon after the lesson is passed
function cardMisses(cid, lid) {
  const m = S.cardMiss || {}; let n = 0;
  Object.keys(m).filter(k => k.startsWith(cid + '/' + lid + '/')).forEach(k => { const st = S.q[k]; if (st) { S.q[k] = { ...st, due: Math.min(st.due, Date.now() + 864e5), failedLast: true }; n++; } delete m[k]; });
  S.cardMiss = m; return n;
}
function buildCards(l, cid, lid) {
  const art = document.querySelector('article.lesson'); if (!art) return;
  const host = art.querySelector('.gwrap') || art, steps = []; let cur = null;
  [...host.children].forEach(el => {
    if (el.classList.contains('guide')) return;                                  // the guided picture stays beside every card
    if (el.classList.contains('midq')) { el.remove(); return; }                  // the cards ask their own questions
    if (el.classList.contains('lsec')) { cur = { els: [el] }; steps.push(cur); return; }
    if (cur && el.id !== 'check' && !el.matches('aside, .recap, .practice')) cur.els.push(el);
  });
  if (steps.length < 2) return;
  // one question after a card when the lesson has one about that card: multiple choice, short answer, never the same twice
  const used = new Set(); let asked = 0;
  const qs = l.questions.map((q, i) => ({ q, i })).filter(({ q }) => q.type === 'short' && (q.choices || []).length >= 2 && String(q.a).length <= 80);
  const out = [];
  steps.forEach((st, si) => {
    out.push(st);
    const h = l.sections[si] && l.sections[si].h; if (!h || asked >= 5) return;
    const hit = qs.find(x => !used.has(x.i) && secOf(l, x.q) === h); if (!hit) return;
    used.add(hit.i); asked++;
    const key = `${cid}/${lid}/${hit.q.k != null ? hit.q.k : hit.i}`, opts = shuffle([hit.q.a, ...hit.q.choices.slice(0, 3)]);
    const el = document.createElement('section'); el.className = 'lcq';
    el.innerHTML = `<p class="lcqlab">Quick question</p><p class="lcqq">${esc(hit.q.q)}</p><div class="lcqopts">${opts.map(o => `<button class="lcqopt" data-ok="${o === hit.q.a ? 1 : 0}">${esc(o)}</button>`).join('')}</div><p class="lcqwhy" hidden></p>`;
    el.querySelectorAll('.lcqopt').forEach(b => b.onclick = () => SN.cardAnswer(b, key, hit.q));
    st.els[st.els.length - 1].after(el); out.push({ els: [el], q: hit.q });
  });
  const recap = art.querySelector('.recap'); if (recap) out.push({ els: [recap] });
  out.forEach((st, k) => st.els.forEach(e => { e.dataset.step = k; }));
  // everything else waits until the cards are done: it comes back with the quiz
  let past = false; [...host.children].forEach(e => { if (e.dataset.step) { past = true; return; } if (past && !e.classList.contains('guide') && e.id !== 'check') e.dataset.cmhide = 1; });
  if (host !== art) { let n = host.nextElementSibling; while (n) { if (!n.dataset.step && n.id !== 'check') n.dataset.cmhide = 1; n = n.nextElementSibling; } }
  art.classList.add('cardmode');
  const sw = document.createElement('button'); sw.className = 'linkbtn cbswitch'; sw.textContent = 'Read as one page'; sw.onclick = () => SN.cardsOff();
  (art.querySelector('.lcrumb') || art.querySelector('h1')).appendChild(sw);
  CS = { steps: out, i: 0, cid, lid }; showCard(0, false);
}
function showCard(i, scroll = true) {
  if (!CS) return; CS.i = Math.max(0, Math.min(CS.steps.length - 1, i));
  document.querySelectorAll('.cardmode [data-step]').forEach(e => e.classList.toggle('cur', Number(e.dataset.step) === CS.i));
  const st = CS.steps[CS.i], n = CS.steps.length;
  document.body.classList.add('incards');
  let bar = document.querySelector('.cardbar');
  if (!bar) { bar = document.createElement('div'); bar.className = 'cardbar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Lesson cards');
    bar.innerHTML = `<button class="cbback" aria-label="Previous card" onclick="SN.cardGo(-1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><div class="cbmeter" role="progressbar" aria-label="Cards read" aria-valuemin="1"><i></i></div><span class="cbcount"></span><button class="btn cbnext" onclick="SN.cardGo(1)">Continue</button>`;
    const art = document.querySelector('article.lesson'); if (art) bar.style.setProperty('--accent', getComputedStyle(art).getPropertyValue('--accent'));
    document.body.appendChild(bar); }
  bar.querySelector('.cbmeter').setAttribute('aria-valuemax', n);
  bar.querySelector('.cbmeter i').style.width = `${(CS.i + 1) / n * 100}%`; bar.querySelector('.cbmeter').setAttribute('aria-valuenow', CS.i + 1);
  bar.querySelector('.cbcount').textContent = `${CS.i + 1} of ${n}`; bar.querySelector('.cbback').disabled = CS.i === 0;
  const nx = bar.querySelector('.cbnext'), waiting = st.q && !st.done;
  nx.textContent = CS.i === n - 1 ? 'Take the quiz' : 'Continue'; nx.disabled = !!waiting; nx.title = waiting ? 'Answer the question first' : '';
  if (scroll) { const g = document.querySelector('.gwrap .guide'), pin = g && getComputedStyle(g).position === 'sticky' && innerWidth < 1100 ? g.offsetHeight : 0;
    const top = st.els[0].getBoundingClientRect().top + scrollY - 76 - pin; scrollTo({ top: Math.max(0, CS.i === 0 ? 0 : top), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  document.dispatchEvent(new CustomEvent('sn:card', { detail: st.els[0] }));
}
SN.cardGo = d => {
  if (!CS) return;
  if (d > 0 && CS.i === CS.steps.length - 1) {   // last card: on to the quiz, with the whole lesson there to scroll back through
    document.querySelector('article.lesson').classList.remove('cardmode'); document.body.classList.remove('incards'); document.querySelectorAll('.cardbar, .cbswitch').forEach(e => e.remove());
    document.querySelectorAll('[data-cmhide]').forEach(e => delete e.dataset.cmhide);
    CS = null; const ch = document.getElementById('check'); if (ch) ch.scrollIntoView({ behavior: 'smooth', block: 'start' }); return;
  }
  showCard(CS.i + d);
};
SN.cardAnswer = (b, key, q) => {
  const box = b.closest('.lcq'); if (box.dataset.done) return; box.dataset.done = 1;
  const ok = b.dataset.ok === '1';
  box.querySelectorAll('.lcqopt').forEach(x => { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('right'); });
  if (!ok) { b.classList.add('wrong'); S.cardMiss = S.cardMiss || {}; S.cardMiss[key] = Date.now(); save(); }
  const why = box.querySelector('.lcqwhy'); why.hidden = false;
  why.innerHTML = `<b>${ok ? pickOne(['Right.', 'Yes.', 'Exactly.']) : 'Not quite.'}</b> ${esc(q.why || (ok ? '' : 'The answer is ' + q.a + '.'))}${ok ? '' : ' <span class="muted">It will come back in your reviews.</span>'}`;
  if (CS) { CS.steps[CS.i].done = true; showCard(CS.i, false); }
};
const pickOne = a => a[Math.floor(Math.random() * a.length)];
SN.cardsSet = v => { S.settings.cards = v; save(); toast(v === 'off' ? 'Lessons show as one page.' : v === 'all' ? 'Lessons show as cards in every course.' : 'Cards in Hockey, one page elsewhere.'); };
setInterval(() => { if (CS && document.querySelector('article.lesson.cardmode') && !document.querySelector('.cardbar')) showCard(CS.i, false); }, 400);
SN.cardsOff = () => { if (!CS) return; CARDS_OFF.add(CS.cid + '/' + CS.lid); lessonView(CS.cid, CS.lid); };
addEventListener('keydown', e => { if (!CS || e.target.closest('input, textarea, select')) return; if (e.key === 'ArrowRight') { const b = document.querySelector('.cbnext'); if (b && !b.disabled) SN.cardGo(1); } if (e.key === 'ArrowLeft') SN.cardGo(-1); });
// the narrator moves the cards along with it
document.addEventListener('sn:reading', e => { if (!CS || !e.detail) return; const st = e.detail.closest('[data-step]'); if (st && Number(st.dataset.step) !== CS.i && !(CS.steps[CS.i].q && !CS.steps[CS.i].done)) showCard(Number(st.dataset.step)); });
SN.reex = async (i, btn) => {
  const box = btn.nextElementSibling; box.textContent = 'Thinking…';
  try { const t = await reexplain(L.l, L.l.sections[i]); box.innerHTML = t ? `<p>${esc(t)}</p>` : `<p class="muted">Add an Anthropic API key in Settings to use the tutor (it works without one inside Claude).</p>`; } catch (e) { box.textContent = e.message; }
};

// ---------- pictures for lists: a lesson's photo, else its course cover ----------
const lphoto = l => (l && l.visuals || []).find(v => v.kind === 'photo');
// ---------- player headshots: only in a browser where the owner loaded their own roster file (Settings) ----------
// Nothing here ships with the site: the roster stays in this browser's storage and the photos load from ESPN's servers.
const HKEY = 'supernova-heads';
const normName = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\b(jr|sr|ii|iii|iv)\b\.?/g, '').replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
let HEADS; const heads = () => { if (HEADS === undefined) { try { HEADS = JSON.parse(localStorage.getItem(HKEY) || 'null'); } catch (e) { HEADS = null; } } return HEADS; };
const LG = { nba: 'nba', nfl: 'nfl', nhl: 'nhl', mlb: 'mlb', wnba: 'wnba', basketball: 'nba', football: 'nfl', hockey: 'nhl', baseball: 'mlb' };
function rosterMap(data) {   // walk any JSON: objects with a person's name and a headshot URL, or an ESPN athlete id plus a league
  const out = {};
  const walk = (o, lg) => {
    if (Array.isArray(o)) return o.forEach(x => walk(x, lg));
    if (!o || typeof o !== 'object') return;
    const l2 = LG[String(o.league || o.sport || o.leagueAbbr || '').toLowerCase()] || lg;
    const nm = ['displayName', 'fullName', 'name', 'playerName', 'player'].map(k => o[k]).find(v => typeof v === 'string' && v.includes(' '));
    if (nm) {
      const h = o.headshot || o.headshotUrl || o.headshot_url || o.image || o.photo || o.img;
      let url = typeof h === 'string' ? h : h && typeof h.href === 'string' ? h.href : '';
      const id = o.athleteId || o.espnId || o.espn_id || o.id;
      if (!url && l2 && /^\d+$/.test(String(id || ''))) url = `https://a.espncdn.com/i/headshots/${l2}/players/full/${id}.png`;
      if (/^https:\/\//.test(url)) {   // keep a few facts when the file has them: team, position, games, appearances, caps
        const pick = ks => { for (const k of ks) { const v = o[k]; if (v != null && v !== '' && typeof v !== 'object') return String(v); if (v && typeof v === 'object' && (v.displayName || v.abbreviation || v.name)) return String(v.displayName || v.abbreviation || v.name); } return ''; };
        const st = o.stats || o.statistics || o.career || {};
        const num = ks => { for (const k of ks) { const v = o[k] ?? (typeof st === 'object' ? st[k] : undefined); if (v != null && v !== '' && !isNaN(+String(v).replace(/,/g, ''))) return +String(v).replace(/,/g, ''); } return null; };
        const rec = { u: url, t: pick(['team', 'teamName', 'club']), p: pick(['position', 'pos']),
          gp: num(['gamesPlayed', 'games_played', 'games', 'gp', 'GP']), ap: num(['appearances', 'apps', 'matches']), caps: num(['caps', 'internationalCaps', 'international_caps']) };
        out[normName(nm)] = (rec.t || rec.p || rec.gp != null || rec.ap != null || rec.caps != null) ? rec : url;
      }
    }
    for (const [k, v] of Object.entries(o)) if (v && typeof v === 'object') walk(v, LG[k.toLowerCase()] || l2);
  };
  walk(data, null); return out;
}
SN.headsLoad = input => { const f = input.files && input.files[0]; if (!f) return; const msg = document.getElementById('headsmsg');
  f.text().then(t => { const m = rosterMap(JSON.parse(t)), n = Object.keys(m).length; if (!n) { msg.textContent = 'No players with a name and an ESPN id or headshot link were found in that file.'; return; }
    try { localStorage.setItem(HKEY, JSON.stringify(m)); HEADS = m; msg.textContent = `Loaded ${n.toLocaleString()} players. Their photos now show in sports lessons, in this browser only.`; } catch (e) { msg.textContent = 'That file is too big for this browser\'s storage.'; } })
   .catch(() => { msg.textContent = 'That file could not be read as JSON.'; }); };
SN.headsClear = () => { localStorage.removeItem(HKEY); HEADS = null; route(); };
// the players a lesson names (its concept list and "Name: …" facts) that have a headshot
const LKEY = 'supernova-logos';
const logosOn = () => { try { return localStorage.getItem(LKEY) === '1'; } catch (e) { return false; } };
SN.logos = on => { try { on ? localStorage.setItem(LKEY, '1') : localStorage.removeItem(LKEY); } catch (e) {} };
function teamStrip(cid, l) {
  if (!logosOn() || !REMOTE_OK) return '';
  const text = [l.title, ...(l.visuals || []).filter(v => v.kind === 'cmap').map(v => v.arg), ...l.sections.flatMap(s => s.p)].join(' \n ');
  const t = teamLogos(cid, text);
  return t.length ? `<section class="heads tlogos"><h2>Teams in this lesson</h2><div class="hgrid">${t.map(([n, u]) => `<figure><img src="${esc(u)}" alt="${esc(n)} logo" loading="lazy" referrerpolicy="no-referrer" onerror="const s = this.closest('section'); this.closest('figure').remove(); if (s && !s.querySelector('figure')) s.remove()"><figcaption>${esc(n)}</figcaption></figure>`).join('')}</div></section>` : '';
}
const hurl = v => typeof v === 'string' ? v : v.u;
const hfacts = v => { if (typeof v === 'string') return ''; const bits = [v.t, v.p].filter(Boolean).join(' · '), st = [v.gp != null ? `${v.gp.toLocaleString()} games` : '', v.ap != null ? `${v.ap.toLocaleString()} appearances` : '', v.caps != null ? `${v.caps.toLocaleString()} caps` : ''].filter(Boolean).join(' · ');
  return (bits ? `<small>${esc(bits)}</small>` : '') + (st ? `<small class="hst">${esc(st)}</small>` : ''); };
// Claude artifacts block pictures from other websites, so ESPN photos and logos only work on the live site (or locally)
const REMOTE_OK = typeof location !== 'undefined' && /(^|\.)github\.io$|^localhost$|^127\.0\.0\.1$/.test(location.hostname);
const LIVE = 'https://noahreal.github.io/SuperNova/';
const SPORTS = new Set(['hockey', 'basketball', 'baseball', 'american-football', 'football', 'olympics-tennis-golf', 'fighting-martial-arts', 'motorsport-racing']);
// the players a lesson names (title, concept list, "Name: ..." facts) that have a headshot: [name, url, record]
function lessonPlayers(l) {
  const H = heads(); if (!H || !REMOTE_OK || !l) return [];
  const names = [...String(l.title || '').split(/,|\band\b|&|\bvs\.?\b/), ...(l.visuals || []).filter(v => v.kind === 'cmap').flatMap(v => v.arg.split(';')), ...(l.sections || []).flatMap(s => s.p.map(p => (p.match(/^([^:]{4,40}):/) || [])[1] || ''))].map(x => x.trim()).filter(Boolean);
  const seen = new Set(), out = [];
  for (const n of names) { const k = normName(n); if (H[k] && !seen.has(k)) { seen.add(k); out.push([n, hurl(H[k]), H[k]]); } }
  return out;
}
const faceImg = (n, u, cls) => `<img class="${cls}" src="${esc(u)}" alt="${esc(n)}" loading="lazy" referrerpolicy="no-referrer" onerror="const p = this.parentNode; this.remove(); if (p && !p.querySelector('img')) p.classList.add('nofaces')">`;
function headStrip(l) {
  const H = heads(); if (!H || !REMOTE_OK) return '';
  const names = [...(l.visuals || []).filter(v => v.kind === 'cmap').flatMap(v => v.arg.split(';')), ...l.sections.flatMap(s => s.p.map(p => (p.match(/^([^:]{4,40}):/) || [])[1] || ''))].map(x => x.trim()).filter(Boolean);
  const seen = new Set(), hit = names.filter(n => { const k = normName(n); if (!H[k] || seen.has(k)) return false; seen.add(k); return true; }).slice(0, 12);
  return hit.length ? `<section class="heads"><h2>Players in this lesson</h2><div class="hgrid">${hit.map(n => `<figure><img src="${esc(hurl(H[normName(n)]))}" alt="${esc(n)}" loading="lazy" referrerpolicy="no-referrer" onerror="const s = this.closest('section'); this.closest('figure').remove(); if (s && !s.querySelector('figure')) s.remove()"><figcaption>${esc(n)}${hfacts(H[normName(n)])}</figcaption></figure>`).join('')}</div></section>` : '';
}
// a lesson's own visual, shrunk: its photo, else its map, flags, chart or drawn diagram (never another lesson's picture)
let SEENTH = new Set();
const tkey = h => String(h).replace(/^<span class="[^"]*"/, '');   // same picture whatever its size
const MATHK = ['numline', 'fracbar', 'array', 'shape'];
const svgOf = (h, cls) => { const m = String(h || '').match(/<svg[\s\S]*<\/svg>/), f = ((String(h).match(/<figure class="([^"]*)"/) || [])[1] || '').replace(/\bquiz\b/, '');
  return m ? `<span class="${cls} vth ${f}" aria-hidden="true">${m[0].replace(/ role="[^"]*"/, '').replace(/ aria-label="[^"]*"/, '').replace(/<title>.*?<\/title>/g, '')}</span>` : ''; };
function vthumb(l, cls) {
  const vs = (l && l.visuals) || [];
  const mp = vs.find(v => v.kind === 'map');
  if (mp) { const w = worldNow(); return w ? svgOf(worldMap(w, mp.arg, true), cls) : `<span class="${cls} vth mapwait" data-map="${esc(mp.arg)}" aria-hidden="true"></span>`; }
  const fl = vs.find(v => v.kind === 'flags'); if (fl) { const cc = fl.arg.split(';')[0].split('=')[0].trim(); if (cc) return `<img class="${cls} flagm" data-flag="${esc(cc)}" alt="">`; }
  for (const v of vs) {
    if (v.kind === 'guide' && v.arg && SCENES[v.arg.scene]) { const st = (v.arg.steps || [])[0]; return svgOf(sceneSVG(v.arg.scene, st ? st.r : [], ' '), cls); }
    const h = DKINDS.includes(v.kind) ? diagram(v) : v.kind === 'econ' ? econChart(v.arg) : MATHK.includes(v.kind) ? mathVisual(v.kind, v.arg) : '';
    const out = h && svgOf(h, cls); if (out) return out;
  }
  return '';
}
if (typeof document !== 'undefined') new MutationObserver(() => { const w = document.querySelectorAll('.mapwait'); if (w.length) getWorld().then(world => w.forEach(el => { const h = worldMap(world, el.dataset.map, true), m = h.match(/<svg[\s\S]*<\/svg>/); el.classList.remove('mapwait'); el.classList.add('diagram', 'wmap'); if (m) el.innerHTML = m[0].replace(/ role="[^"]*"/, '').replace(/ aria-label="[^"]*"/, ''); })); }).observe(document.documentElement, { childList: true, subtree: true });
function thumb(l, cid, cls = 'lthumb') {
  const fs = lessonPlayers(l).slice(0, 3);   // the lesson's players, when the owner loaded their roster
  if (fs.length) return `<span class="${cls} faces f${fs.length}" aria-hidden="true">${fs.map(([n, u]) => faceImg(n, u, 'face')).join('')}</span>`;
  const p = lphoto(l), src = p ? p.src : '';   // never fall back to another picture: each photo appears once
  if (src) return `<img class="${cls}" src="${esc(src)}" alt="" loading="lazy" onerror="SN.unpack(this)">`;
  const v = vthumb(l, cls); if (v && !SEENTH.has(tkey(v))) { SEENTH.add(tkey(v)); return v; }   // the same diagram never shows twice on a page
  const k = ((l && l.visuals) || []).map(v => v.kind), ico = k.includes('econ') ? '<path d="M3 19h18M5 16l4-5 4 3 6-8"/>' : k.some(x => x === 'map' || x === 'flags') ? '<path d="M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>' : k.includes('timeline') ? '<path d="M3 12h18"/><circle cx="7" cy="12" r="2"/><circle cx="13" cy="12" r="2"/><circle cx="19" cy="12" r="2"/>' : '<circle cx="12" cy="12" r="2.5"/><circle cx="5" cy="6" r="1.8"/><circle cx="19" cy="6" r="1.8"/><circle cx="6" cy="19" r="1.8"/><circle cx="18" cy="19" r="1.8"/><path d="M10 10.5 6.4 7.2M14 10.5l3.6-3.3M10.3 13.8 7.3 17.6M13.7 13.8l3 3.8"/>';
  return `<span class="${cls} blank" aria-hidden="true"><svg viewBox="0 0 24 24">${ico}</svg></span>`;
}
const cthumb = (cid, cls = 'cthumb') => { const c = course(cid); return c && c.cover ? `<img class="${cls}" src="${esc(c.cover.src)}" alt="" loading="lazy" onerror="SN.unpack(this)">` : `<span class="${cls} blank" style="--accent:${acc(c ? c.accent : '#888')}"></span>`; };
const unitFlags = ls => [...new Set(ls.flatMap(l => (l.visuals || []).filter(v => v.kind === 'flags').flatMap(v => v.arg.split(';').map(x => x.split('=')[0].trim()))))].filter(Boolean).slice(0, 4);
// a picture card for each unit: a mosaic of its lesson photos, its level and progress
function unitCards(c) {
  const SEEN = new Set();   // prefer a different picture on each unit tile
  return `<div class="ucards">${c.units.map((u, k) => { const ls = c.lessons.filter(l => l.unit === u.id), done = ls.filter(l => passed(c.id, l.id)).length, faces = ls.map(l => lessonPlayers(l)[0]).filter(Boolean).slice(0, 4), pics = ls.filter(l => lphoto(l) && lphoto(l).src !== ((course(c.id) || {}).cover || {}).src).slice(0, 4), nf = unitFlags(ls).length, lv = (ls[0] && ls[0].level) || 'basic';
    return `<button class="ucard" onclick="document.getElementById('u-${esc(u.id)}').scrollIntoView({behavior:'smooth'})"><span class="mosaic m${Math.max(1, faces.length || pics.length || nf)}${faces.length ? ' fmos' : ''}">${faces.length ? faces.map(([n, u]) => faceImg(n, u, 'mimg face')).join('') : pics.length ? pics.map(l => thumb(l, c.id, 'mimg')).join('') : unitFlags(ls).length ? unitFlags(ls).map(cc => `<img class="mimg flagm" data-flag="${esc(cc)}" alt="">`).join('') : u.cover ? `<img class="mimg" src="${esc(u.cover.src)}" alt="" loading="lazy" onerror="SN.unpack(this)">` : (() => { const opts = ls.map(l => vthumb(l, 'mimg')).filter(Boolean), pick = opts.find(h => !SEEN.has(tkey(h))); if (pick) SEEN.add(tkey(pick)); return pick || unitSky(c, ls, k); })()}</span>
      <span class="ub"><span class="eyebrow">Unit ${k + 1} · ${LEVEL_NAME[lv] || ''}</span><b>${esc(u.title)}</b><span class="muted">${done} of ${ls.length} lesson${ls.length === 1 ? '' : 's'}</span><span class="lbar"><i style="width:${ls.length ? done / ls.length * 100 : 0}%"></i></span></span></button>`; }).join('')}</div>`;
}

// ---------- Guided visuals: one picture that lights up the part each paragraph is about ----------
let G = null, GOBS = null;
const FACTRE = /^(?!Example: )([^:]{2,60}): (.+)$/;
function guideFig(v, l) {
  const a = v.arg || {}, sc = SCENES[a.scene]; if (!sc) { G = null; return ''; }
  const steps = (a.steps || []).map(x => ({ ...x, t: plain(x.t || ''), r: x.r.filter(r => sc.regions[r] || (sc.spots || {})[r]) })).filter(x => x.r.length);
  if (steps.length < 2) { G = null; return ''; }
  G = { type: 'scene', scene: a.scene, steps, cur: -1 };
  return gshell(sceneSVG(a.scene, [], '', { spots: steps.some(x => x.r.some(r => (sc.spots || {})[r])) }), steps.map(x => x.t || sceneName(a.scene, x.r[0])));
}
function mapGuide(world, arg, l) {
  const names = String(arg || '').split(';').map(x => x.trim()).filter(n => world[n]);
  if (names.length < 2) { G = null; return ''; }
  // "Turkey (Türkiye)" is found as "Turkey" or "Türkiye"; "Côte d'Ivoire (Ivory Coast)" as either name
  const forms = n => [n, ...(n.match(/^(.+?) \((.+)\)$/) || []).slice(1)].filter(Boolean);
  const re = names.map(n => [n, new RegExp('(^|[^A-Za-zÀ-ÿ])(' + forms(n).map(f => f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![A-Za-zÀ-ÿ])')]);
  const steps = [];
  l.sections.forEach((s, i) => s.p.forEach((p, j) => { const hit = re.filter(([, r]) => r.test(p)).map(([n]) => n); const m = p.match(FACTRE);
    if (hit.length && hit.length <= 5 && !/^in this lesson/i.test(p)) steps.push({ k: `${i}.${j}`, r: hit, t: m && !hit.includes(m[1]) && m[1].length <= 32 ? m[1] : '' }); }));
  if (steps.length < 2) { G = null; return ''; }
  G = { type: 'map', steps, cur: -1 };
  const svg = (worldMap(world, arg).match(/<svg[\s\S]*<\/svg>/) || [''])[0];
  return gshell(svg, steps.map(x => x.r.join(', ')), 'gmap');
}
// the concept map steps too: each topic around the edge lights up as the lesson reaches its paragraph
function cmGuide(l) {
  const v = (l.visuals || []).find(x => x.kind === 'cmap'); if (!v) return '';
  const ts = String(v.arg || '').split(';').map(x => x.trim()).filter(Boolean).slice(0, 8), nt = ts.map(normT);
  const steps = [];
  l.sections.forEach((s, i) => s.p.forEach((p, j) => { if (/^in this lesson/i.test(p)) return;
    const m = p.match(FACTRE), head = m && m[1].length <= 60 ? normT(m[1]) : '', body = ' ' + normT(p) + ' ';
    let hit = head ? nt.map((t, n) => (t === head || (t.length >= 4 && head.startsWith(t)) || (head.length >= 4 && t.startsWith(head))) ? n : -1).filter(n => n >= 0) : [];
    if (!hit.length) hit = nt.map((t, n) => t.length >= 5 && body.includes(' ' + t + ' ') ? n : -1).filter(n => n >= 0).slice(0, 2);
    if (hit.length) steps.push({ k: `${i}.${j}`, r: hit }); }));
  if (steps.length < 2 || new Set(steps.flatMap(x => x.r)).size < 2) return '';
  G = { type: 'cm', steps, cur: -1, names: steps.map(x => x.r.map(n => ts[n]).join(', ')) };
  return gshell(`<ol class="gterms" aria-label="Ideas in this lesson">${ts.map(t => `<li>${esc(t)}</li>`).join('')}</ol>`, G.names, 'gcm', 'The idea you are reading about lights up.');
}
// a drawn diagram (flow, cycle, term cards, bars...) steps too: each paragraph lights the item it is about
const DGSTEP = ['flow', 'cycle', 'stack', 'funnel', 'pyramid', 'words', 'bars', 'grid', 'roots', 'branch', 'dates'];
const normT = t => String(t || '').toLowerCase().replace(/&amp;/g, '&').replace(/&#39;|&quot;/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
function dgGuide(l) {
  if (innerWidth < 1100) return '';   // with no panel beside the text, the diagram sits in the lesson at full size instead
  const v = (l.visuals || []).find(x => DGSTEP.includes(x.kind)); if (!v) return '';
  const html = diagram(v, true), svg = (html.match(/<svg[\s\S]*<\/svg>/) || [''])[0]; if (!svg) return '';
  const texts = [...svg.matchAll(/<text[^>]*class="([^"]*)"[^>]*>([^<]*)<\/text>/g)].map((m, n) => ({ n, cls: m[1], t: normT(m[2]), raw: m[2].replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"') }));
  const labels = texts.filter(x => /\b(b|big|mid)\b/.test(x.cls) || (['bars', 'dates'].includes(v.kind) && x.cls === 'lab')).filter(x => x.t.length >= 3 && !/^\d+( bc)?$/.test(x.t));
  if (labels.length < 2) return '';
  const steps = [];
  l.sections.forEach((s, i) => s.p.forEach((p, j) => { if (/^in this lesson/i.test(p)) return; const m0 = p.match(FACTRE), m = m0 && m0[1].length <= 34 ? m0 : null, head = normT(m ? m[1] : ''), body = ' ' + normT(p) + ' ';
    let hit = head ? labels.filter(x => head === x.t || (x.t.length >= 4 && head.startsWith(x.t)) || (head.length >= 4 && x.t.startsWith(head))) : [];
    if (!hit.length) hit = labels.filter(x => x.t.length >= 5 && body.includes(' ' + x.t + ' ')).slice(0, 2);
    if (hit.length) steps.push({ k: `${i}.${j}`, r: hit.map(x => x.n), t: m ? m[1] : '' }); }));
  if (steps.length < 2 || new Set(steps.flatMap(x => x.r)).size < 2) return '';
  G = { type: 'dg', v, steps, cur: -1, names: steps.map(x => x.t || texts[x.r[0]].raw) };
  const cap = (html.match(/<figcaption>([\s\S]*?)<\/figcaption>/) || ['', ''])[1];
  return gshell(svg, G.names, 'gdg econ dg', cap);   // the diagram's own styles (box fills, labels) apply here too
}
// a line of chess moves in a paragraph plays out on the board while you read it
// team, club and host-city lessons: a map with a dot per city, lit as each paragraph names it
const CITYC = new Set(['hockey', 'basketball', 'baseball', 'american-football', 'football', 'football-soccer', 'olympics-tennis-golf', 'sports-entertainment-business']);
function cityScan(l) {
  const steps = [];
  l.sections.forEach((s, i) => s.p.forEach((p, j) => { if (/^in this lesson/i.test(p)) return; const m = p.match(FACTRE), cs = citiesIn(p, 2).filter(cityOf);
    if (cs.length) steps.push({ k: `${i}.${j}`, r: cs, t: m && m[1].length <= 40 ? m[1] : '' }); }));
  return steps.length >= 2 && new Set(steps.flatMap(x => x.r)).size >= 2 ? steps : null;
}
function cityGuide(world, steps) {
  const all = [...new Set(steps.flatMap(x => x.r))], pts = all.map(c => { const [la, lo] = cityOf(c); return [c, lo, -la]; });
  let x0 = Math.min(...pts.map(p => p[1])), x1 = Math.max(...pts.map(p => p[1])), y0 = Math.min(...pts.map(p => p[2])), y1 = Math.max(...pts.map(p => p[2]));
  let w = Math.max(x1 - x0, 14), h = Math.max(y1 - y0, 8); const pad = Math.max(w, h) * 0.18; x0 -= pad + (w - (x1 - x0)) / 2; y0 -= pad + (h - (y1 - y0)) / 2; w += pad * 2; h += pad * 2;
  if (w / h < 1.7) { const nw = h * 1.7; x0 -= (nw - w) / 2; w = nw; } else { const nh = w / 1.7; y0 -= (nh - h) / 2; h = nh; }
  const shapes = Object.entries(world).filter(([, v]) => { const b = v.m; return b[2] >= x0 && b[0] <= x0 + w && b[3] >= y0 && b[1] <= y0 + h; }).map(([k, v]) => `<path d="${v.p}"/>`).join('');
  const shown = mapPx(1.7), r = w / shown * 4.2, fs = w / shown * 12.5, at = placeLabels(pts.map(([c, x, y]) => [c, x, y - r * 2.2]), fs, [x0, y0, w, h], r * 4.6);
  const dots = pts.map(([c, x, y], i) => `<g class="cty" data-c="${esc(c)}"><circle class="halo" cx="${x}" cy="${y}" r="${r * 2.6}"/><circle cx="${x}" cy="${y}" r="${r}"/>${at[i] ? `<text x="${at[i][0]}" y="${at[i][1]}" font-size="${fs}" style="text-anchor:middle">${esc(c)}</text>` : ""}</g>`).join('');
  G = { type: 'city', steps, cur: -1 };
  return gshell(`<svg class="citymap" viewBox="${x0} ${y0} ${w} ${h}" role="img" aria-label="Map of the cities in this lesson"><g class="land" stroke-width="${w / 900}">${shapes}</g>${dots}</svg>`, steps.map(x => x.t || x.r.join(', ')), 'gcity');
}
let CHESSSTOP = null;
function chessGuide(l) {
  const steps = [];
  l.sections.forEach((s, i) => s.p.forEach((p, j) => { if (!hasLine(p)) return; const fr = playLine(p.slice(p.search(/(^|\s)1\./)));
    if (fr.length < 2) return; const nm = (p.match(/moves (?:of|in) (?:the )?(.+?)(?: and what| \?|\?)/i) || p.match(/^([^:]{3,40}):/) || [])[1] || '';
    steps.push({ k: `${i}.${j}`, fr, t: nm, line: plain((p.match(/1\.[\s\S]*$/) || [''])[0].split(/\n|(?<=[a-h][1-8][+#]?|O-O|mate)[.;:,] /)[0]).replace(/\.$/, '').slice(0, 90) }); }));
  if (steps.length < 2) return '';
  G = { type: 'chess', steps, cur: -1 };
  return gshell(boardSVG(), steps.map(x => x.t || x.line.slice(0, 30)), 'gchess');
}
const gshell = (svg, names, cls = '', cap = '') => `<figure class="guide ${cls}" id="guide"><div class="gsvg" id="gsvg">${svg}</div><figcaption id="gcap"><span class="muted">${cap || 'Each part lights up as you read about it.'}</span></figcaption>
  <div class="gnav"><button class="gfold" onclick="SN.gfold()" aria-label="Hide or show the picture" aria-expanded="true"></button><div class="gdots">${names.map((n, k) => `<button aria-label="Show ${esc(n)}" onclick="SN.gstep(${k}, true)"></button>`).join('')}</div></div></figure>`;
SN.gstep = (n, jump) => {
  if (!G || !G.steps[n]) return;
  const st = G.steps[n], box = document.getElementById('gsvg'), cap = document.getElementById('gcap'); if (!box) return;
  if (n !== G.cur) {
    G.cur = n;
    if (G.type === 'scene') sceneStep(box.querySelector('svg'), G.scene, st.r, st.t || '');
    else if (G.type === 'city') { box.querySelector('svg').classList.add('stepping'); box.querySelectorAll('.cty').forEach(g => g.classList.toggle('on', st.r.includes(g.dataset.c))); }
    else if (G.type === 'chess') { if (CHESSSTOP) CHESSSTOP(); CHESSSTOP = animate(box.querySelector('svg'), st.fr); }
    else if (G.type === 'cm') { box.classList.add('stepping'); const li = [...box.querySelectorAll('li')], ol = li[0] && li[0].parentNode; li.forEach((g, i) => { const was = g.classList.contains('hit'), on = st.r.includes(i); g.classList.toggle('hit', on); if (was && !on) g.classList.add('seen'); }); const f = li[st.r[0]]; if (f && ol.scrollWidth > ol.clientWidth) ol.scrollTo({ left: f.offsetLeft - 16, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
    else if (G.type === 'dg') { const tx = box.querySelectorAll('svg text'); box.querySelectorAll('.hit').forEach(e => e.classList.remove('hit')); box.classList.add('stepping');
      st.r.forEach(n => { const t = tx[n]; if (!t) return; t.classList.add('hit'); let e = t.previousElementSibling, k = 0;
        while (e && k < 6 && !(/^(rect|path|circle)$/i.test(e.tagName) && !e.classList.contains('arrow'))) { if (e.tagName === 'text') e.classList.add('hit'); e = e.previousElementSibling; k++; }
        if (!e || k >= 6) { e = t.nextElementSibling; if (!(e && /^(rect|circle)$/i.test(e.tagName))) e = null; }
        if (e) e.classList.add('hit'); let nx = t.nextElementSibling; while (nx && nx.tagName === 'text' && !/\b(b|big|mid)\b/.test(nx.getAttribute('class') || '')) { nx.classList.add('hit'); nx = nx.nextElementSibling; } }); }
    else { box.querySelectorAll('.cur').forEach(p => p.classList.remove('cur')); st.r.forEach(c => box.querySelectorAll(`path[data-c="${CSS.escape(c)}"], .mpulse circle[data-c="${CSS.escape(c)}"]`).forEach(p => p.classList.add('cur'))); box.classList.add('stepping'); }
    const names = G.type === 'scene' ? st.r.map(r => sceneName(G.scene, r)) : G.type === 'dg' || G.type === 'cm' ? [G.names[n]] : G.type === 'chess' ? [st.t || 'The moves'] : G.type === 'city' ? (st.t ? [st.t] : st.r) : st.r;
    cap.innerHTML = `<b>${esc(names.length > 1 ? names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1] : names[0])}</b>${G.type === 'chess' ? `<span class="muted"> · ${esc(st.line)}</span>` : st.t && !names.includes(st.t) ? `<span class="muted"> · ${esc(st.t)}</span>` : ''}`;
    document.querySelectorAll('#guide .gdots button').forEach((b, k) => b.classList.toggle('on', k === n));
    document.querySelectorAll('.gcur').forEach(e => e.classList.remove('gcur'));
    const el = document.querySelector(`[data-gp="${st.k}"]`); if (el) el.classList.add('gcur');
  }
  if (jump) { const el = document.querySelector(`[data-gp="${st.k}"]`); if (el) el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' }); }
};
SN.gfold = () => { const f = document.getElementById('guide'); if (!f) return; const on = f.classList.toggle('folded'); f.querySelector('.gfold').setAttribute('aria-expanded', String(!on)); };
function guideWatch() {   // the paragraph nearest the upper middle of the screen sets the step
  if (GOBS) GOBS.disconnect();
  const idx = new Map(G.steps.map((s, n) => [s.k, n]));
  GOBS = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting && idx.has(e.target.dataset.gp)) SN.gstep(idx.get(e.target.dataset.gp)); }, { rootMargin: '-55% 0px -30% 0px' });
  document.querySelectorAll('[data-gp]').forEach(el => GOBS.observe(el));
  SN.gstep(0);
}
if (typeof document !== 'undefined') document.addEventListener('sn:reading', e => { const gp = e.detail && e.detail.closest && e.detail.closest('[data-gp]'); if (!G || !gp) return; const n = G.steps.findIndex(s => s.k === gp.dataset.gp); if (n >= 0) SN.gstep(n); });

// ---------- Lesson quiz ----------
// A real assessment: the lesson's questions in a mixed order, one or two from earlier lessons, an explain-it-back
// question graded against key points, a confidence rating, then a score with a breakdown and targeted review.
const PASS = 0.7;   // pass mark for a lesson quiz
// which part of the lesson a question tests: the section sharing the most words with its answer and explanation
function secOf(lesson, q) {
  if ((q.from || {}).section) return q.from.section;
  if (q.type === 'explain') return 'Explaining it';
  const words = new Set(`${q.a || ''} ${(q.items || []).join(' ')} ${q.why || ''}`.toLowerCase().match(/[a-z0-9]{4,}/g) || []);
  let best = null, top = 0;
  lesson.sections.forEach(s => { const t = s.p.join(' ').toLowerCase(); let n = 0; words.forEach(w => { if (t.includes(w)) n++; }); if (n > top) { top = n; best = s.h; } });
  return best || 'The lesson';
}
function quizItems() {
  const qs = L.l.questions, own = qs.map((q, i) => ({ q, i, lesson: L.l, key: `${L.cid}/${L.lid}/${(q && q.k != null) ? q.k : i}`, section: secOf(L.l, q) }));
  const ex = isBasic(L.l) ? [] : own.filter(x => x.q.type === 'explain'), rest = shuffle(own.filter(x => x.q.type !== 'explain'));   // Basic: no essay
  // retrieval from earlier lessons in the course: keeps older material alive
  const earlier = L.c.lessons.filter(x => x.id !== L.lid && passed(L.cid, x.id));
  const extra = shuffle(earlier.flatMap(x => x.questions.map((q, i) => ({ q, i, lesson: x, key: `${L.cid}/${x.id}/${(q && q.k != null) ? q.k : i}`, extra: true, section: 'From ' + x.title })).filter(y => !['explain', 'gen'].includes(y.q.type)))).slice(0, earlier.length >= 3 ? 2 : earlier.length ? 1 : 0);
  return [...rest.slice(0, Math.ceil(rest.length / 2)), ...extra.slice(0, 1), ...rest.slice(Math.ceil(rest.length / 2)), ...extra.slice(1), ...ex];
}
function quizBrief() {
  const items = quizItems(), own = items, secs = [...new Set(own.map(x => x.section).filter(s => s !== 'Explaining it' && s !== 'The lesson'))];
  const mins = Math.max(2, Math.round(own.length * 0.6 + 1.5));
  return `<div class="quizbrief"><p class="eyebrow">Lesson quiz</p><h2>Show what you know</h2>
  <dl class="qfacts"><div><dt>${own.length}</dt><dd>questions</dd></div><div><dt>${mins} min</dt><dd>about</dd></div><div><dt>${Math.round(PASS * 100)}%</dt><dd>to pass</dd></div></dl>
  <p class="muted">${isBasic(L.l) ? 'Tap the answer you think is right; no typing needed. ' : 'Type each answer from memory. Close spellings and other wordings count, and if a right answer is marked wrong, tap "I was right". You finish by explaining the idea in your own words. '}The lesson is hidden while you answer. ${items.some(x => x.extra) ? 'A question from an earlier lesson is mixed in. ' : ''}Miss too many and you can retake just the ones you missed.</p>
  <button class="btn big" onclick="SN.begin()">Start the quiz</button></div>`;
}
function renderCheck() {
  const el = document.getElementById('check'); if (!el) return;
  if (L.step === 'read') { el.innerHTML = quizBrief(); return; }
  const art = el.closest('article') || document.querySelector('article'); if (art) art.classList.toggle('quizzing', L.step === 'q');
  if (L.step === 'q') {
    const it = L.items[L.order[L.pos]], n = L.order.length;
    el.innerHTML = `<p class="hidden-note">The lesson is hidden while you are quizzed, so every answer comes from memory. It comes back with your results.</p><div class="qprog"><span>${L.retry ? 'Retake' : 'Question'} ${L.pos + 1} of ${n}${it.extra ? ' · <b>from an earlier lesson</b>' : ''}</span><span class="bar"><span style="width:${Math.round(L.pos / n * 100)}%"></span></span></div>` + qView(it.q, L.cur, 'L');
    focusInput(); return;
  }
  if (L.step === 'result') return renderResult(el);
}
function quizScore() {
  const own = L.items.map((x, k) => [x, k]);
  const credit = own.reduce((s, [, k]) => s + (L.best[k] || 0), 0);
  const ek = own.find(([x]) => x.q.type === 'explain'), explainOk = !ek || (L.best[ek[1]] || 0) >= 0.6 - 1e-9;
  return { pct: own.length ? credit / own.length : 1, own, explainOk };
}
function renderResult(el) {
  const { pct, own } = quizScore(), passedNow = pct >= PASS - 1e-9, firstAll = own.every(([, k]) => L.first[k] === 1);
  const secs = {}; own.forEach(([x, k]) => { const s = secs[x.section] = secs[x.section] || { n: 0, got: 0 }; s.n++; s.got += L.best[k] || 0; });
  const missed = L.items.map((x, k) => [x, k]).filter(([, k]) => (L.best[k] || 0) < 1);
  const confWrong = L.items.filter((x, k) => L.conf[k] === 'sure' && !(L.first[k] > 0));
  const secs2 = Object.entries(secs), secIdx = name => L.l.sections.findIndex(s => s.h === name);
  const t = Math.round((Date.now() - L.t0) / 1000), tm = t < 60 ? `${t} s` : `${Math.floor(t / 60)} min ${t % 60} s`;
  let actions = '';
  if (passedNow) {
    const key = lessonKey(L.cid, L.lid), first = !passed(L.cid, L.lid);
    if (!L.saved) {
      L.saved = true;
      S.lessons[key] = { ...(S.lessons[key] || {}), passed: (S.lessons[key] || {}).passed || Date.now(), tries: ((S.lessons[key] || {}).tries || 0) + 1, best: Math.max(Math.round(pct * 100), (S.lessons[key] || {}).best || 0), mastered: (S.lessons[key] || {}).mastered || firstAll };
      // first-try results set the review schedule: confident mistakes come back soonest
      if (first) L.items.forEach((x, k) => { if (!x.extra) S.q[x.key] = schedule(null, L.first[k] === 1 ? (L.conf[k] === 'sure' ? 4 : 3) : L.first[k] > 0 ? 2 : 1); });
      if (first) cardMisses(L.cid, L.lid);
      if (first) { logToday('lessons'); addXP(50, 'Lesson passed'); }
      if (firstAll) addXP(25, 'Mastered');
      const inSess = S.sess && S.sess.date === today() && S.sess.cid === L.cid; if (inSess && first) S.sess.newDone = true;
      const inDay = S.day && S.day.date === today() && S.day.step === 'learn'; if (inDay && first) S.day.newDone = (S.day.newDone || 0) + 1;
      L.ctx = { first, inSess, inDay }; save(); checkAchievements();
    }
    const nx = courseStats(L.c).next, cx = L.ctx, car = careerNext(L.cid, L.lid, course);
    actions = `${cx.inDay && cx.first ? `<a class="btn big" href="#/day">Continue today’s session</a>` : cx.inSess && cx.first ? `<a class="btn" href="#/">Finish today’s session</a>` : car && car.x ? `<a class="btn" href="#/c/${car.x.cid}/${car.x.l.id}">Next lesson: ${esc(car.x.l.title)}</a>` : nx ? `<a class="btn" href="#/c/${L.cid}/${nx.id}">Next lesson: ${esc(nx.title)}</a>` : ''}${missed.length ? `<button class="btn ghost" onclick="SN.retry()">Practise the ${missed.length} I missed</button>` : ''}<a class="btn ghost" href="${car ? car.back : `#/c/${L.cid}`}">Back to ${car ? esc(car.title) : 'the course'}</a>`;
  } else {
    const key = lessonKey(L.cid, L.lid);
    if (!L.failCounted) { L.failCounted = true; S.lessons[key] = { ...(S.lessons[key] || {}), fails: ((S.lessons[key] || {}).fails || 0) + 1 }; save(); }
    const fails = (S.lessons[key] || {}).fails || 0;
    actions = `<button class="btn" onclick="SN.retry()">Retake the ${missed.length} I missed</button><button class="btn ghost" onclick="SN.begin()">Start over</button>${fails >= 2 ? `<button class="btn ghost" onclick="SN.moveOn()">Move on to the next lesson</button><p class="muted small">You have tried twice. You can move on; what you missed comes back in your reviews soon.</p>` : ''}`;
  }
  const band = firstAll ? 'Mastered' : passedNow ? 'Passed' : 'Not yet';
  // passed: the finish screen first (a star lights up, what went right, the way on), the details under it
  const rightN = own.filter(([, k]) => L.first[k] === 1).length;
  const fin = passedNow ? finishCard(`${esc(L.l.title)}: done`, `${firstAll ? 'Every question right first time. Mastered.' : `${rightN} of ${own.length} right first time.${missed.length ? ' The ones you missed come back in your reviews.' : ''}`}`,
    actions.replace(/class="btn big"/g, 'class="btn big light"').replace(/class="btn"/g, 'class="btn light"').replace(/class="btn ghost"/g, 'class="btn ghostl"')) : '';
  if (passedNow) actions = '';
  el.innerHTML = fin + `<div class="result ${passedNow ? 'ok' : 'bad'}">
    <div class="scorehead"><div class="ring" style="--p:${Math.round(pct * 100)}"><span>${Math.round(pct * 100)}%</span></div>
      <div><p class="eyebrow">Lesson quiz</p><h2>${band}</h2><p class="muted">${own.filter(([, k]) => L.first[k] === 1).length} of ${own.length} right first time · ${tm}${passedNow ? '' : ` · ${Math.round(PASS * 100)}% passes`}</p></div></div>
    <div class="rows bysec" hidden>${secs2.map(([name, s]) => { const i = secIdx(name); return `<div class="row"><span>${i >= 0 ? `<a href="javascript:void 0" onclick="document.getElementById('sec-${i}').scrollIntoView({behavior:'smooth'})">${esc(name)}</a>` : esc(name)}</span><span class="bar"><span style="width:${Math.round(s.got / s.n * 100)}%"></span></span><span class="muted">${Math.round(s.got / s.n * 100)}%</span></div>`; }).join('')}</div>
    ${confWrong.length ? `<p class="callout"><b>${confWrong.length === 1 ? 'One confident mistake' : `${confWrong.length} confident mistakes`}.</b> You were sure, but the answer was different. These are misconceptions, the most useful thing to fix, so they come back in your reviews soonest.</p>` : ''}
    ${missed.length ? `<h3>${passedNow ? 'Worth another look' : 'What to fix'}</h3><ol class="missed">${missed.map(([x, k]) => { const i = secIdx(x.section); if (x.q.type === 'explain') return `<li><p>${esc(x.q.q)}</p><p class="muted">Key points a full answer covers:</p><ul class="kp">${keyPoints(x.q.model).map(p => `<li>${esc(p)}</li>`).join('')}</ul></li>`;
      const ans = x.q.type === 'order' ? x.q.items.join(' → ') : x.q.a; return `<li><p>${esc(x.q.q)}</p><p class="muted">${L.typed[k] ? `You said: ${esc(L.typed[k])} · ` : ''}Answer: <b>${esc(ans)}</b>${(L.best[k] || 0) > 0 ? ` · half credit` : ''}</p>${i >= 0 ? `<button class="linkbtn" onclick="document.getElementById('sec-${i}').scrollIntoView({behavior:'smooth'})">Read that part again</button>` : ''}</li>`; }).join('')}</ol>` : `<p>Every answer right first time. These questions will still come back in your reviews over the next weeks: that's what makes them stick.</p>`}
    ${actions ? `<div class="actions">${actions}</div>` : ''}</div>`;
  if (passedNow && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
SN.begin = () => { L.items = quizItems(); L.order = L.items.map((_, k) => k); L.pos = 0; L.best = {}; L.first = {}; L.conf = {}; L.typed = {}; L.retry = false; L.saved = false; L.failCounted = false; L.t0 = Date.now(); L.step = 'q'; L.cur = freshFor(L.items[0].q, L.items[0].lesson, L.c); renderCheck(); document.getElementById('check').scrollIntoView({ behavior: 'smooth' }); };
// after two tries, the learner may move on: the lesson counts as done, and every question they missed is due again tomorrow
SN.moveOn = () => {
  const key = lessonKey(L.cid, L.lid);
  S.lessons[key] = { ...(S.lessons[key] || {}), passed: Date.now(), movedOn: true, best: Math.max(Math.round(quizScore().pct * 100), (S.lessons[key] || {}).best || 0) };
  L.items.forEach((x, k) => { if (!x.extra) S.q[x.key] = schedule(null, (L.best[k] || 0) >= 1 ? 3 : 1); });
  cardMisses(L.cid, L.lid); logToday('lessons'); save();
  const car = careerNext(L.cid, L.lid, course); if (car && car.x) { location.hash = `#/c/${car.x.cid}/${car.x.l.id}`; return; }
  const nx = courseStats(L.c).next; location.hash = nx ? `#/c/${L.cid}/${nx.id}` : `#/c/${L.cid}`;
};
SN.retry = () => { L.order = L.items.map((_, k) => k).filter(k => (L.best[k] || 0) < 1); if (!L.order.length) return; L.pos = 0; L.retry = true; L.failCounted = false; L.step = 'q'; L.cur = freshFor(L.items[L.order[0]].q, L.items[L.order[0]].lesson, L.c); renderCheck(); document.getElementById('check').scrollIntoView({ behavior: 'smooth' }); };
function lNext() { L.pos++; if (L.pos >= L.order.length) L.step = 'result'; else L.cur = freshFor(L.items[L.order[L.pos]].q, L.items[L.order[L.pos]].lesson, L.c); renderCheck(); document.getElementById('check').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
function lDone(ok) {
  const k = L.order[L.pos], it = L.items[k], st = L.cur;
  const credit = st.credit != null ? st.credit : ok ? (st.hinted ? 0.5 : 1) : 0;    // choices shown = half credit; explain = key points ticked
  L.best[k] = Math.max(L.best[k] || 0, credit); if (!L.retry) { L.first[k] = credit; L.conf[k] = st.conf; L.typed[k] = st.typed; }
  if (it.extra && !L.retry) { S.q[it.key] = schedule(S.q[it.key] || null, ok ? 3 : 1); save(); }
}
SN.conf = (who, v) => { CUR(who).conf = v; document.querySelectorAll('.conf button').forEach(b => b.classList.toggle('on', b.dataset.v === v)); };
// key points of a model answer: its sentences (up to four)
const STOP = new Set('the a an and or of to in on for with by at from as is are was were be been it its this that these those which who what how why their there they them than then into over under also more most such can could would will not but about after before during because while'.split(' '));
const cwords = t => new Set(String(t).toLowerCase().match(/[a-z0-9]{4,}/g)?.filter(w => !STOP.has(w)).map(w => w.slice(0, 6)) || []);
// a key point counts as covered when at least half of its content words appear in the answer
const covers = (typed, p) => { const k = [...cwords(p)], t = cwords(typed); return k.length && k.filter(w => t.has(w)).length / k.length >= 0.5; };
const keyPoints = m => (String(m).match(/[^.!?]+[.!?]+/g) || [String(m)]).map(s => s.trim()).filter(s => s.length > 12).slice(0, 4);
SN.rubric = who => {
  const st = CUR(who), pts = keyPoints(st.q.model), got = [...document.querySelectorAll('.rubric input:checked')].length;
  st.credit = pts.length ? got / pts.length : 0; finishQ(who, got >= Math.ceil(pts.length * 0.6));
};

// ---------- one question (shared by lessons and reviews) ----------
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// A flag image or a highlighted map shown with a question. The world map loads once, the first time it is needed.
function qVisual(q) {
  let out = q.flag ? flagImg(q.flag) : '';
  if (q.img) out += `<figure class="qimg"><img src="${esc(q.img)}" alt="A photo from the lesson" onerror="SN.unpack(this)"></figure>`;
  if (q.map) {
    const w = worldNow();
    if (w) out += worldMap(w, q.map, true);
    else { out += `<div class="qmap-wait muted">Loading the map…</div>`; getWorld().then(() => document.querySelectorAll('.qmap-wait').forEach(el => { el.outerHTML = worldMap(worldNow(), q.map, true); })).catch(() => {}); }
  }
  return out;
}
// ---------- Basic lessons are multiple choice: tap an answer, no typing ----------
const isBasic = l => !l || (l.level || 'basic') === 'basic';
const POOL = {};
// wrong options for a question: the ones written for it, topped up with answers to other questions in the course that look alike
function optionsFor(q, course) {
  if (!['short', 'recall'].includes(q.type) || !q.a) return null;
  const own = [...new Set((q.choices || []).filter(c => c && c !== q.a))];
  if (own.length < 3 && course) {
    // answers from nearby lessons in the same unit first, so the wrong options are on topic
    const pool = POOL[course.id] || (POOL[course.id] = course.lessons.flatMap((l, li) => l.questions.filter(x => ['short', 'recall'].includes(x.type) && x.a).map(x => ({ a: x.a, unit: l.unit, li, q: x }))));
    const home = pool.find(x => x.q === q) || {}, a = String(q.a), num = /\d/.test(a), wc = a.split(/\s+/).length, cap = /^[A-Z]/.test(a), low = a.toLowerCase();
    const score = x => { const b = x.a; return (/\d/.test(b) === num ? 0 : 3) + Math.abs(b.split(/\s+/).length - wc) * 0.7 + (/^[A-Z]/.test(b) === cap ? 0 : 1) + Math.abs(b.length - a.length) / 15
      + (x.unit === home.unit ? 0 : 2.5) + Math.min(3, Math.abs((x.li ?? 0) - (home.li ?? 0)) / 4); };
    const seen = new Set(own.map(o => o.toLowerCase()));
    const cands = pool.filter(x => x.li !== home.li && x.a !== q.a && !seen.has(x.a.toLowerCase()) && !x.a.toLowerCase().includes(low) && !low.includes(x.a.toLowerCase())).sort((x, y) => score(x) - score(y));
    for (const x of cands) { if (own.length >= 3) break; if (!seen.has(x.a.toLowerCase())) { seen.add(x.a.toLowerCase()); own.push(x.a); } }
  }
  return own.length ? shuffle([q.a, ...own.slice(0, 3)]) : null;
}
// a fresh question for a lesson quiz or a review; Basic ones come with their options laid out
function freshFor(q, lesson, course) { const st = fresh(q); if (isBasic(lesson)) { const o = optionsFor(q, course); if (o) { st.choices = o; st.mc = true; } } return st; }
function fresh(q) { return { t0: Date.now(), g: q.type === 'gen' && GEN[q.gen] ? GEN[q.gen]() : null, q, typed: '', state: 'ask', verdict: null, hinted: false, picked: [], sh: q.type === 'order' ? shuffle(q.items.map((_, i) => i)) : null, choices: null, fb: '' }; }
function focusInput() { setTimeout(() => { const i = document.querySelector('.qbox textarea, .qbox input'); if (i) i.focus(); }, 40); }
function explanation(q) {
  if (q.why) return `<p>${esc(q.why)}</p>`;
  if (q.from) return `<p class="from"><span class="muted">From the lesson, ${esc(q.from.section)}:</span> ${esc(plain(q.from.text))}</p>`;
  return '';
}
function genView(q, st, who) {
  const g = st.g, steps = `<ol class="steps">${g.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
  let fb = '';
  if (st.state === 'done') fb = `<div class="fb ${st.verdict ? 'ok' : 'bad'}"><p><b>${st.verdict ? 'Right.' : 'Not quite.'}</b> ${st.verdict ? '' : `The answer: <b>${esc(g.a)}</b>`}</p>${st.verdict ? `<details><summary>See the steps</summary>${steps}</details>` : `<p class="muted">How to get there:</p>${steps}`}<div class="actions"><button class="btn" onclick="SN.next('${who}')">Next</button></div></div>`;
  return `<div class="qbox gen"><p class="eyebrow">${esc(q.q)}</p><p class="q mathq">${esc(g.q)}</p><input autocomplete="off" inputmode="${/^-?[\d.,]+%?$/.test(String(g.a).trim()) ? 'decimal' : 'text'}" ${st.state !== 'ask' ? 'disabled' : ''} placeholder="Your answer" value="${esc(st.typed)}" onkeydown="if(event.key==='Enter')SN.submit('${who}')">
    ${st.state === 'ask' ? `<div class="actions"><button class="btn" onclick="SN.submit('${who}')">Check</button><button class="linkbtn" onclick="SN.dunno('${who}')">Show me how</button></div><p class="muted small">Fractions like 3/4, mixed numbers like 1 1/2, decimals and percents all work.</p>` : ''}${fb}</div>`;
}
// a typed answer that is just a number gets the number keypad on phones
const NUMA = /^[-−]?[$£€]?[\d][\d,.]*\s*(%|percent)?$/;
function qView(q, st, who) {
  if (q.type === 'gen' && st.g) return genView(q, st, who);
  const answer = q.type === 'explain' ? q.model : q.type === 'order' ? q.items.join(' → ') : q.a;
  let body = '';
  if (q.type === 'order') {
    body = `<div class="order">${st.sh.map(k => { const p = st.picked.indexOf(k); return `<button class="opt ${p >= 0 ? 'sel' : ''}" ${p >= 0 || st.state !== 'ask' ? 'disabled' : ''} onclick="SN.ord('${who}',${k})">${p >= 0 ? `<span class="n">${p + 1}</span>` : ''}${esc(q.items[k])}</button>`; }).join('')}</div>${st.state === 'ask' && st.picked.length ? `<button class="linkbtn" onclick="SN.ordReset('${who}')">Start over</button>` : ''}`;
  } else if (st.choices) {
    body = `<div class="opts">${st.choices.map(ch => `<button class="opt ${st.state !== 'ask' ? (ch === q.a ? 'right' : ch === st.typed ? 'wrong' : '') : ''}" ${st.state !== 'ask' ? 'disabled' : ''} onclick="SN.choose('${who}',this.textContent)">${esc(ch)}</button>`).join('')}</div>${st.state === 'ask' ? `<div class="actions"><button class="linkbtn" onclick="SN.dunno('${who}')">I don't know</button></div>` : ''}`;
  } else {
    const big = q.type === 'explain' || q.type === 'recall';
    body = big ? `<textarea rows="${q.type === 'explain' ? 5 : 3}" ${st.state !== 'ask' ? 'disabled' : ''} placeholder="${q.type === 'explain' ? 'Two to four sentences in your own words' : 'Your answer, from memory'}">${esc(st.typed)}</textarea>`
      : `<input autocomplete="off" ${NUMA.test(String(q.a || '').trim()) ? 'inputmode="decimal" ' : ''}${st.state !== 'ask' ? 'disabled' : ''} placeholder="Type your answer from memory" value="${esc(st.typed)}" onkeydown="if(event.key==='Enter')SN.submit('${who}')">`;
    if (st.state === 'ask') body += `<div class="actions"><button class="btn" onclick="SN.submit('${who}')">Check</button>${q.choices && q.choices.length && who !== 'L' ? `<button class="linkbtn" onclick="SN.hint('${who}')">Show choices instead</button>` : ''}<button class="linkbtn" onclick="SN.dunno('${who}')">I don't know</button></div>`;
  }
  let fb = '';
  if (st.state === 'judge' && q.type === 'explain' && keyPoints(q.model).length > 1) fb = `<div class="fb"><p><b>Mark your answer.</b> Points your answer appears to cover are ticked already. Untick any you did not really explain, and tick any you put in other words.</p><div class="rubric">${keyPoints(q.model).map((p, n) => `<label><input type="checkbox"${covers(st.typed, p) ? ' checked' : ''}> <span>${esc(p)}</span></label>`).join('')}</div>${st.fb ? `<p class="tutorfb">${esc(st.fb)}</p>` : ''}<div class="actions"><button class="btn" onclick="SN.rubric('${who}')">Done marking</button></div></div>`;
  else if (st.state === 'judge') fb = `<div class="fb"><p>The answer: <b>${esc(answer)}</b></p>${explanation(q)}${st.fb ? `<p class="tutorfb">${esc(st.fb)}</p>` : ''}<p>Did your answer get the main point?</p><div class="actions"><button class="btn" onclick="SN.self('${who}',true)">Yes</button><button class="btn ghost" onclick="SN.self('${who}',false)">No</button></div></div>`;
  const canOverride = st.state === 'done' && !st.verdict && st.typed && !st.choices && ['short', 'recall'].includes(q.type) && (who === 'L' || who === 'R');
  if (st.state === 'done') fb = `<div class="fb ${st.verdict ? 'ok' : 'bad'}"><p><b>${st.verdict ? (st.overridden ? 'Counted as right.' : 'Right.') : 'Not quite.'}</b> ${st.verdict && q.type !== 'explain' ? '' : `The answer: <b>${esc(answer)}</b>`}</p>${st.fb ? `<p class="tutorfb">${esc(st.fb)}</p>` : ''}${explanation(q)}<div class="actions"><button class="btn" onclick="SN.next('${who}')">Next</button>${canOverride ? `<button class="btn ghost" onclick="SN.wasRight('${who}')">I was right</button>` : ''}</div></div>`;
  if (st.state === 'wait') fb = `<div class="fb"><p class="muted">Checking with the tutor…</p></div>`;
  if (st.state === 'done' && q.acc && !q.flag) fb = fb.replace('<div class="fb ', `<div class="fb withflag "><img class="aflag" data-flag="${esc(q.acc)}" alt="Flag of ${esc(q.a)}" width="64" height="48"><div class="fb `) + '</div>';
  const conf = who === 'L' && st.state === 'ask' && q.type !== 'explain' ? `<div class="conf"><span class="muted">How sure are you?</span>${['sure', 'unsure', 'guessing'].map(v => `<button class="${st.conf === v ? 'on' : ''}" data-v="${v}" onclick="SN.conf('${who}','${v}')">${v[0].toUpperCase() + v.slice(1)}</button>`).join('')}</div>` : '';
  return `<div class="qbox"><p class="q">${esc(q.q)}</p>${qVisual(q)}${conf}${body}${fb}</div>`;
}
let PR = null;
SN.practice = () => { const gq = L.l.questions.filter(q => q.type === 'gen'); PR = PR && PR.lid === L.lid ? PR : { lid: L.lid, n: 0, right: 0 }; PR.cur = fresh(gq[PR.n % gq.length]); renderPractice(); };
function renderPractice() { const el = document.getElementById('practice'); if (!el) return; el.innerHTML = `<h2>Practice</h2><p class="muted">${PR.right} of ${PR.n} right so far</p>${qView(PR.cur.q, PR.cur, 'P')}`; focusInput(); }
const CUR = who => who === 'P' ? PR.cur : who === 'L' ? L.cur : who === 'T' ? TS.cur : RV.cur;
const rerenderQ = who => who === 'P' ? renderPractice() : who === 'L' ? renderCheck() : who === 'T' ? renderTest() : renderReview();
const lessonOf = who => who === 'L' ? (L.items ? L.items[L.order[L.pos]].lesson : L.l) : who === 'T' ? TS.items[TS.i].lesson : RV.list[RV.i].lesson;
SN.submit = async who => {
  const st = CUR(who), q = st.q, el = document.querySelector('.qbox textarea, .qbox input');
  st.typed = el ? el.value.trim() : '';
  if (q.type === 'gen' && st.g) { if (!st.typed) return say('Type an answer, or choose "Show me how".'); return finishQ(who, !!st.g.check(st.typed)); }
  if (q.type === 'explain' && st.typed.split(/\s+/).filter(Boolean).length < (who === 'L' ? 20 : 8)) return say(who === 'L' ? 'Write at least 20 words: two to four full sentences.' : 'Write at least a couple of sentences.');
  if (!st.typed) return say('Type an answer, or choose "I don\'t know".');
  if (q.type === 'short') { const m = match(st.typed, [q.a, ...(q.accept || [])]); if (m !== -1) return finishQ(who, m === 1); }
  if (q.type === 'recall' && match(st.typed, [q.a, ...(q.accept || [])]) === 1) return finishQ(who, true);
  if (await tutorReady()) { st.state = 'wait'; rerenderQ(who); try { const g = await grade(lessonOf(who), q.q, q.type === 'explain' ? q.model : q.a, st.typed); if (g && g.ok !== null) { st.fb = g.feedback; return finishQ(who, g.ok); } if (g) st.fb = g.feedback; } catch (e) { st.fb = e.message; } }
  st.state = 'judge'; rerenderQ(who);
};
// the learner says a typed answer marked wrong was right: it counts, and is logged so the accepted answers can be improved
SN.wasRight = who => {
  const st = CUR(who); if (st.verdict) return; st.verdict = true; st.overridden = true;
  S.overrides = (S.overrides || []).slice(-199); S.overrides.push({ q: st.q.q, a: st.q.a, typed: st.typed, t: Date.now() });
  if (who === 'L') { const k = L.order[L.pos]; L.best[k] = 1; if (!L.retry) L.first[k] = 1; }
  if (who === 'R') { const item = RV.list[RV.i]; S.q[item.key] = { ...schedule(RV.prev, 3), failedLast: false }; RV.right++; logToday('remembered'); }
  save(); rerenderQ(who);
};
SN.dunno = who => { const st = CUR(who); st.typed = ''; finishQ(who, false); };
SN.hint = who => { const st = CUR(who); st.hinted = true; st.choices = shuffle([st.q.a, ...st.q.choices]); rerenderQ(who); };
SN.choose = (who, t) => { const st = CUR(who); st.typed = t; finishQ(who, t === st.q.a); };
SN.self = (who, y) => finishQ(who, y);
SN.ord = (who, k) => { const st = CUR(who); st.picked.push(k); if (st.picked.length === st.q.items.length) finishQ(who, st.picked.every((v, i) => v === i)); else rerenderQ(who); };
SN.ordReset = who => { CUR(who).picked = []; rerenderQ(who); };
function finishQ(who, ok) { const st = CUR(who); st.state = 'done'; st.verdict = ok;
  if (who === 'P') { PR.n++; if (ok) PR.right++; return renderPractice(); }
  try { const l = lessonOf(who), it = who === 'R' ? RV.list[RV.i] : null, cid = who === 'L' ? L.cid : who === 'T' ? TS.c.id : it.cid, prev = it && S.q[it.key];
    const gap = prev && prev.last ? (Date.now() - prev.last) / 864e5 : 0;
    record({ cid, unit: l.unit, type: st.q.type, ok, ms: Date.now() - st.t0, gapDays: gap, lessonId: l.id });
    if (ok) addXP(gap >= 30 ? 25 : gap >= 7 ? 15 : 10, gap >= 30 ? 'Remembered after a month' : gap >= 7 ? 'Remembered after a week' : '');
    if (ok && st.q.flag) { S.flagsOk = S.flagsOk || {}; S.flagsOk[st.q.flag] = 1; }
    checkAchievements(); } catch (e) {} if (who === 'L') lDone(ok); else if (who === 'T') tsDone(ok); else rvDone(ok); rerenderQ(who); }
SN.next = who => who === 'P' ? SN.practice() : who === 'L' ? lNext() : who === 'T' ? tsNext() : rvNext();

// ---------- Review ----------
let RV = null;
async function reviewView(cid) {
  const c = await getCourse(cid), all = dueQuestions(c), conns = all.filter(x => x.conn).slice(0, 2), list = [...all.filter(x => !x.conn).slice(0, MAXREV - conns.length), ...conns];
  const inSess = S.sess && S.sess.date === today() && S.sess.cid === cid;
  list.forEach(x => { x.c = c; x.cid = cid; });
  RV = { c, cid, list, i: 0, right: 0, inSess, cur: list.length ? freshFor(list[0].q, list[0].lesson, c) : null };
  page('today', `<div class="review" id="rv"></div>`, 'narrow');
  renderReview();
}
function renderReview() {
  const el = document.getElementById('rv'); if (!el) return;
  if ((!RV.list.length || RV.i >= RV.list.length) && RV.onEnd) return RV.onEnd();
  if (!RV.list.length || RV.i >= RV.list.length) {
    const st = courseStats(RV.c), more = RV.inSess && st.next && !S.sess.newDone;
    el.innerHTML = `<p class="eyebrow">${esc(RV.c.title)} · Review</p><h1>${RV.list.length ? 'Reviews done' : 'Nothing to review'}</h1>${RV.list.length ? `<p>${RV.right} of ${RV.list.length} remembered.</p>` : '<p>Reviews appear here as lessons you passed come due.</p>'}
    <div class="actions">${more ? `<a class="btn big" href="#/c/${RV.cid}/${st.next.id}">Now today’s lesson: ${esc(st.next.title)}</a>` : `<a class="btn" href="#/">Back to Today</a>`}</div>`;
    return;
  }
  const item = RV.list[RV.i];
  el.innerHTML = `<p class="eyebrow">${esc(RV.label || item.c.title)} · ${esc(item.c.title)} · ${RV.i + 1} of ${RV.list.length}</p><div class="bar thin"><div style="width:${RV.i / RV.list.length * 100}%"></div></div>
  <p class="muted fromline">${thumb(item.lesson, item.cid, 'fthumb')}<span>${item.conn ? 'Connection question: ' : 'From: '}<a href="#/c/${item.cid}/${item.lesson.id}">${esc(item.lesson.title)}</a></span></p>${qView(item.q, RV.cur, 'R')}`;
  focusInput();
}
function rvDone(ok) {
  const item = RV.list[RV.i], prev = S.q[item.key]; RV.prev = prev;
  const g = ok ? (RV.cur.hinted ? 2 : 3) : 1;
  S.q[item.key] = { ...schedule(prev, g), failedLast: !ok };
  if (ok) RV.right++;
  logToday('reviews'); if (ok) logToday('remembered'); save();
}
function rvNext() { RV.i++; RV.cur = RV.i < RV.list.length ? freshFor(RV.list[RV.i].q, RV.list[RV.i].lesson, RV.list[RV.i].c || RV.c) : null; renderReview(); window.scrollTo(0, 0); }

// ---------- Settings ----------
// Every photo and cover with its author, licence and source page on Wikimedia Commons.
// The new look's parts, together on one page (tools/DESIGN.md): every redesigned screen is built from these
function styleView() {
  const STAR = '<svg class="ui-star lit" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l2.6 7.9 7.9 2.6-7.9 2.6L12 22.5l-2.6-7.9L1.5 12l7.9-2.6z"/></svg>';
  const DIM = STAR.replace(' lit', ''), ICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>', IDOT = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.5"/></svg>', IFLAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4m0 0h11l-2 4 2 4H6"/></svg>';
  const pick = ['hockey', 'history', 'world-geography', 'psychology'].map(course).filter(c => c && c.cover);
  const sw = [['Night', '#0F1B2D', 'Today, the finish screen, the sky'], ['Paper', '#F6F7F9', 'Page background'], ['Ink', '#1A2230', 'Text'], ['Slate', '#5B6576', 'Secondary text'], ['Starlight', '#F4B740', 'Lit stars and the streak only'], ['Action', '#2450A6', 'Buttons outside a course']];
  page('', `<div class="ui ui-sheet">
  <p class="ui-meta">The new look, part by part</p><h1 class="ui-h1">Supernova style</h1>
  <p class="ui-read" style="font-family:var(--ui-display);font-size:18px;color:var(--ui-slate)">Every redesigned screen is built only from what's on this page. Switch Settings to dark to see the dark version.</p>
  <h2 class="ui-h2">Colour</h2><div class="ui-swatches">${sw.map(([n, h, u]) => `<div class="ui-swatch"><div style="background:${h}"></div><p><b>${n}</b> ${h}<br><span class="ui-meta">${u}</span></p></div>`).join('')}</div>
  <h2 class="ui-h2">Today's start</h2>
  <div class="ui-night"><div class="ui-sky"></div><p class="ui-meta">Wednesday · <span class="ui-streak"><svg viewBox="0 0 24 24"><path d="M12 1.5l2.6 7.9 7.9 2.6-7.9 2.6L12 22.5l-2.6-7.9L1.5 12l7.9-2.6z"/></svg>12 days</span></p>
    <h2 class="ui-h1" style="max-width:15em">Hockey: offside, and 6 reviews</h2><p class="ui-meta" style="margin:0 0 20px">About 10 minutes</p><a class="ui-btn big" href="#/style">Start</a></div>
  <h2 class="ui-h2">Course covers</h2>
  <div class="ui-covers">${pick.map(c => `<a class="ui-cover" href="#/style" style="--a:${esc(c.accent || '#F4B740')}"><img src="${esc(c.cover.src)}" alt="" loading="lazy"><i></i><span><b>${esc(c.title)}</b><small>${c.lessons.length} lessons</small></span></a>`).join('')}</div>
  <h2 class="ui-h2">Buttons, chips, inputs</h2>
  <div class="ui-row"><a class="ui-btn" href="#/style">Continue</a><a class="ui-btn quiet" href="#/style">Review mistakes</a><a class="ui-btn plain" href="#/style">Read as one page</a><a class="ui-btn" style="--a:#2f6f4f" href="#/style">In a course's colour</a></div>
  <div class="ui-row" style="margin-top:16px"><button class="ui-chip on">All</button><button class="ui-chip">Sports</button><button class="ui-chip">History</button><button class="ui-chip">Science</button></div>
  <div style="max-width:420px;margin-top:16px"><input class="ui-input" placeholder="Search: Rome, hockey, inflation" aria-label="Search example"></div>
  <div class="ui-two" style="margin-top:8px">
   <div><h2 class="ui-h2">The path</h2><ol class="ui-path" style="--a:#2f6f4f">
    <li class="done"><span class="ui-stop">${ICK}</span><div><b>The aim, the clock and the rink</b><div class="ui-meta">Done</div></div></li>
    <li class="next"><span class="ui-stop">${IDOT}</span><div><b>Icing, faceoffs and penalties</b><div class="ui-meta">Next · 6 cards</div></div></li>
    <li class="later"><span class="ui-stop">${IDOT}</span><div><b>Offside and the blue line</b></div></li>
    <li class="later gate"><span class="ui-stop">${IFLAG}</span><div><b>Unit checkpoint</b></div></li></ol></div>
   <div><h2 class="ui-h2">A lesson card</h2><div class="ui-lcard" style="--ui-act:#2f6f4f">
    <div class="top"><button class="ui-btn plain" style="padding:0" aria-label="Close">Close</button><div class="ui-meter" style="--a:#2f6f4f"><div style="width:50%"></div></div><span class="ui-meta">3 of 6</span></div>
    <div class="body"><p class="ui-read" style="font-size:18px">Icing is called when a team shoots the puck from its own half all the way past the other team's goal line, and no one touches it. Play stops and the faceoff comes back to their end.</p>
     <p class="ui-h3">The Leafs, killing a penalty, fire it the length of the ice. Icing?</p>
     <button class="ui-opt right">No: a shorthanded team may ice the puck</button><p class="ui-why">Right. A team down a player is allowed to ice it, which is why penalty killers clear it so often.</p>
     <button class="ui-opt">Yes, faceoff in their end</button>
     <a class="ui-btn" style="--a:#2f6f4f;width:100%" href="#/style">Continue</a></div></div></div></div>
  <h2 class="ui-h2">Finish, stars and progress</h2>
  <div class="ui-two"><div class="ui-night" style="text-align:center"><div class="ui-sky"></div>${STAR.replace('class="ui-star lit"', 'class="ui-star lit" style="width:64px;height:64px"')}<h2 class="ui-h2" style="margin:10px 0 4px">Icing: done</h2><p class="ui-meta">5 of 6 right. The one you missed goes to your review pile.</p><a class="ui-btn" href="#/style">Next: Offside</a></div>
   <div class="ui-card"><p class="ui-h3">Hockey</p><div class="ui-row" style="gap:6px;margin:8px 0 14px">${STAR}${STAR}${STAR}${DIM}${DIM}${DIM}${DIM}</div><div class="ui-meter" style="--a:#2f6f4f"><div style="width:43%"></div></div><p class="ui-meta" style="margin-top:8px">3 of 7 lessons in unit 1</p></div></div>
  <h2 class="ui-h2">Loading and empty</h2>
  <div class="ui-two"><div class="ui-card"><div class="ui-skel" style="height:150px;border-radius:12px"></div><div class="ui-skel" style="height:18px;width:60%;margin-top:14px"></div><div class="ui-skel" style="height:14px;width:35%;margin-top:10px"></div></div>
   <div class="ui-card ui-empty"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0M9 12l2 2 4-4"/></svg><p class="ui-h3">No reviews due</p><p class="ui-meta">Everything you've learned is fresh. Your next review is tomorrow.</p><a class="ui-btn quiet" href="#/style">Learn something new</a></div></div>
  <h2 class="ui-h2">Reading</h2><div class="ui-read"><p>Hockey looks like chaos the first time you watch it. Twelve players, a puck you can barely see, and line changes on the fly. But underneath, three rules shape almost everything: offside, icing and the penalty.</p></div>
  </div>`, 'uiwide');
}
async function creditsView() {
  const [ph, cv] = await Promise.all([getJSON('img/photos.json').catch(() => ({})), getJSON('img/covers.json').catch(() => ({}))]);
  const rows = [...Object.entries(ph).map(([k, v]) => [course(k.split('/')[0]), v]), ...Object.entries(cv).filter(([, v]) => v.kind === 'photo').map(([k, v]) => [course(k), v])]
    .filter(([c]) => c).sort((x, y) => x[0].title.localeCompare(y[0].title));
  page('settings', `<p class="eyebrow">About</p><h1>Photo credits</h1><p class="lead">Every photo in Supernova is freely licensed, from Wikimedia Commons. ${rows.length} photos, with the author, the licence and a link to the original.</p>
  <table class="credits"><tbody>${rows.map(([c, v]) => `<tr><td>${esc(c.title)}</td><td>${esc(v.alt || '')}</td><td>${esc(v.credit || 'Wikimedia Commons')}</td><td><a href="${esc(v.link || '#')}" rel="noopener" target="_blank">Source</a></td></tr>`).join('')}</tbody></table>`);
}
function settings() {
  const lessonsDone = Object.values(S.lessons).filter(x => x.passed).length, revs = Object.values(S.log).reduce((a, d) => a + (d.reviews || 0), 0);
  page('settings', `<p class="eyebrow"><a href="#/progress">You</a></p><h1>Settings</h1>
  <section class="set"><h2>Your goal</h2>${goalForm()}</section>
  <section class="set"><h2>Your progress</h2><p>${lessonsDone} lessons passed, ${revs} reviews answered, ${Object.keys(S.log).length} days studied.</p>
   <p class="muted">Supernova also keeps an automatic backup of each of the last 7 days in this browser.${backups().length ? ` Restore one: ${backups().map(b => `<button class="linkbtn" onclick="SN.restoreAuto('${b.d}')">${b.d}</button>`).join('')}` : ''}</p>
   <div class="actions"><button class="btn ghost" onclick="SN.export()">Download a backup</button><label class="btn ghost">Restore a backup<input type="file" accept=".json" hidden onchange="SN.import(this.files[0])"></label></div></section>
  ${syncSection()}
  <section class="set"><h2>Courses</h2><p><a href="#/courses">Choose your courses</a> (up to three).</p></section>
  <section class="set"><h2>Lessons</h2><p class="muted">Cards show one idea at a time with a quick question between them. They're being tried in Hockey first.</p>
    <select aria-label="How lessons are shown" onchange="SN.cardsSet(this.value)">${[['trial', 'Cards in Hockey, one page elsewhere'], ['all', 'Cards in every course'], ['off', 'One page everywhere']].map(([v, t]) => `<option value="${v}" ${(S.settings.cards || 'trial') === v ? 'selected' : ''}>${t}</option>`).join('')}</select></section>
  <section class="set"><h2>AI tutor</h2><p class="muted">The tutor grades your written answers and explains sections differently. Inside Claude it needs nothing. Anywhere else, paste an Anthropic API key: it stays in this browser and is sent only to Anthropic.</p>
   <input id="tk" type="password" placeholder="${S.settings.tutorKey ? 'Key saved. Paste a new one to replace it.' : 'sk-ant-…'}"><select id="tm" aria-label="Tutor model"><option value="claude-haiku-5-5">Fast (Haiku)</option><option value="claude-sonnet-5-5" ${S.settings.tutorModel === 'claude-sonnet-5-5' ? 'selected' : ''}>Thorough (Sonnet)</option></select>
   <div class="actions"><button class="btn" onclick="SN.saveKey()">Save</button>${S.settings.tutorKey ? '<button class="btn ghost" onclick="SN.forgetKey()">Remove key</button>' : ''}</div></section>
  <section class="set"><h2>Pilot study</h2>${S.pilot ? `<p>You are participant <b>${esc(S.pilot.code)}</b> since ${esc(S.pilot.start)}. At the end, answer these three and download your results file. It contains counts and dates only, never your answers.</p>
   <input id="ps1" placeholder="What helped most?"><input id="ps2" placeholder="What was confusing?"><input id="ps3" placeholder="Rating from 1 to 10">
   <div class="actions"><button class="btn" onclick="SN.pilotExport()">Download results file</button><button class="btn ghost" onclick="SN.pilotLeave()">Leave the pilot</button></div>`
   : `<p class="muted">If you were given a participant code, enter it here.</p><input id="pc" placeholder="Participant code"><div class="actions"><button class="btn ghost" onclick="SN.pilotJoin()">Join</button></div>`}</section>
  ${REMOTE_OK ? '' : `<p class="note">Inside Claude, pictures from other websites are blocked, so team logos and player photos can't show here. They work on the live site: <a href="${LIVE}#/settings" target="_blank" rel="noopener">open Supernova</a>, load your roster file in Settings there, and they show in that browser.</p>`}<section class="set"><h2>Team logos</h2><p class="muted">Show NBA, NHL, MLB and NFL team logos in sports lessons, in this browser only. The logos load from ESPN and are never part of the public site.</p><label class="tog"><input type="checkbox" ${logosOn() ? 'checked' : ''} onchange="SN.logos(this.checked)"> Show team logos</label></section>
  <section class="set"><h2>Player photos</h2><p class="muted">Show players' headshots in sports lessons, in this browser only. Choose your roster file (JSON with player names and ESPN ids or headshot links). It stays on this device and is never uploaded; the photos load from ESPN.</p>
    ${heads() ? `<p>${Object.keys(heads()).length.toLocaleString()} players loaded. <button class="linkbtn" onclick="SN.headsClear()">Remove</button></p>` : ''}<label class="btn ghost filebtn">Choose roster file<input type="file" accept=".json,application/json" onchange="SN.headsLoad(this)" hidden></label><p class="muted" id="headsmsg" role="status"></p></section>
  <section class="set"><h2>Your interests</h2><p class="muted">What you like and want to get better at decides which courses are suggested.</p><a class="btn ghost" href="#/find">${S.profile ? 'Change my answers' : 'Find courses for me'}</a></section>
  <section class="set"><h2>Appearance</h2><select aria-label="Theme" onchange="SN.theme(this.value)">${['auto', 'light', 'dark'].map(t => `<option value="${t}" ${S.settings.theme === t ? 'selected' : ''}>${t === 'auto' ? 'Match my device' : t === 'light' ? 'Light' : 'Dark'}</option>`).join('')}</select></section>
  <section class="set"><h2>Start over</h2><p class="muted">Deletes all progress in this browser. Download a backup first if you might want it.</p><button class="btn ghost" onclick="SN.reset()">Delete all progress</button></section>`);
}
function syncSection() {
  const s = syncInfo(), when = s.last ? new Date(s.last).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : 'not yet';
  const err = s.error ? `<p class="muted">Last problem: ${esc(s.error)}</p>` : '';
  if (!s.configured) return `<section class="set" id="sync"><h2>Sync across devices</h2><p class="muted">Sync is coming soon: sign in on your phone and laptop and your progress will follow you. Until then, use Download a backup above to move progress between devices.</p><details class="adv"><summary>Advanced: connect your own sync server</summary><p class="muted">For the site owner. Sync uses a free Supabase project; the steps are in docs/SYNC.md. Paste its project URL and anon key here, or put them in js/config.js so every device has them.</p>
   <input id="su" placeholder="https://your-project.supabase.co"><input id="sk" placeholder="anon public key"><div class="actions"><button class="btn" onclick="SN.syncSetup()">Save</button></div></details>${err}</section>`;
  if (!s.signedIn) return `<section class="set" id="sync"><h2>Sync across devices</h2>${s.pending ? `<p>We sent a 6-digit code to <b>${esc(s.pending)}</b>.</p><input id="sc" inputmode="numeric" autocomplete="one-time-code" placeholder="6-digit code"><div class="actions"><button class="btn" onclick="SN.syncVerify()">Sign in</button><button class="btn ghost" onclick="SN.syncSend('${esc(s.pending)}')">Send a new code</button></div>`
   : `<p class="muted">Sign in with your email. You get a 6-digit code, no password. Your progress on this device is kept and combined with what is already saved.</p><input id="se" type="email" autocomplete="email" placeholder="you@example.com"><div class="actions"><button class="btn" onclick="SN.syncSend()">Email me a code</button></div>`}${err}</section>`;
  return `<section class="set" id="sync"><h2>Sync across devices</h2><p>Signed in as <b>${esc(s.email)}</b>. Last synced: ${esc(when)}.</p><p class="muted">Progress syncs a few seconds after each change. Your tutor key stays on this device.</p>${err}
   <div class="actions"><button class="btn ghost" onclick="SN.syncNow()">Sync now</button><button class="btn ghost" onclick="SN.syncOut()">Sign out</button></div></section>`;
}
const reSync = () => { const el = document.getElementById('sync'); if (el) el.outerHTML = syncSection(); };
SN.syncSetup = () => { const u = document.getElementById('su').value, k = document.getElementById('sk').value; if (!/^https:\/\//.test(u.trim()) || !k.trim()) return say('Paste the project URL (starting with https://) and the anon key.'); configure(u, k); reSync(); };
SN.syncSend = async email => { email = email || document.getElementById('se').value.trim(); if (!/.+@.+\..+/.test(email)) return say('Enter your email address.');
  try { await sendCode(email); } catch (e) { say('Could not send the code: ' + e.message); } reSync(); };
SN.syncVerify = async () => { const s = syncInfo(), code = document.getElementById('sc').value; try { await verifyCode(s.pending, code); } catch (e) { say('That code did not work: ' + e.message); } reSync(); };
SN.syncNow = async () => { await syncNow(); reSync(); };
SN.syncOut = async () => { if (await ask('Sign out on this device? Your progress stays here.', 'Sign out')) { signOut(); reSync(); } };
addEventListener('sn-synced', () => { if (!/^#\/(day|session|review|unit|final|place|lfinal|c\/[^/]+\/)/.test(location.hash)) route(); });
SN.export = () => { const b = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `supernova-backup-${today()}.json`; a.click(); };
SN.import = f => f && f.text().then(t => { try { const o = JSON.parse(t); if (o.v !== 2) throw 0; replaceState(o); say('Backup restored.'); location.hash = '#/'; } catch (e) { say('That file is not a Supernova backup.'); } });
SN.restoreAuto = async d => { if (await ask(`Go back to your progress as it was on ${d}? Anything since then is replaced.`, 'Restore') && restoreBackup(d)) { say('Restored.'); location.hash = '#/'; } };
SN.saveKey = () => { const k = document.getElementById('tk').value.trim(); setKey(k || S.settings.tutorKey, document.getElementById('tm').value); say('Saved.'); settings(); };
SN.forgetKey = () => { setKey(''); settings(); };
SN.theme = t => { S.settings.theme = t; save(); applyTheme(); };
SN.reset = async () => { if (await ask('Delete all progress in this browser? This cannot be undone.', 'Delete everything')) { resetAll(); location.hash = '#/welcome'; } };

// ---------- unit reviews and the final exam ----------
const unitDone = (c, uid) => c.lessons.filter(l => l.unit === uid).every(l => passed(c.id, l.id));
const allDone = c => c.units.every(u => unitDone(c, u.id));
let TS = null;
function pickItems(c, lessons, n, nConn) {
  const pool = shuffle(lessons.flatMap(l => l.questions.map((q, i) => ({ lesson: l, q, i, key: `${c.id}/${l.id}/${(q && q.k != null) ? q.k : i}` })).filter(x => x.q.type !== 'explain')));
  const ids = new Set(lessons.map(l => l.id));
  const conns = shuffle(connections(c).filter(x => ids.has(x.lesson.id) && ids.has(x.from.id))).slice(0, nConn).map(x => ({ lesson: x.lesson, q: x.q, key: x.key, conn: true }));
  const explain = shuffle(lessons.filter(l => l.questions.some(q => q.type === 'explain'))).slice(0, 1).map(l => { const i = l.questions.findIndex(q => q.type === 'explain'); const q = l.questions[i]; return { lesson: l, q, i, key: `${c.id}/${l.id}/${(q && q.k != null) ? q.k : i}` }; });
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
    if (TS.onDone) return TS.onDone(pct, el);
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
  const rows = c.lessons.map(l => ({ y: l.when.y, html: `<li class="lessonrow ${passed(cid, l.id) ? 'ok' : ''}">${thumb(l, cid, 'tthumb')}<span class="y">${esc(l.when.label)}</span><div><a href="#/c/${cid}/${l.id}"><b>${esc(l.title)}</b></a><span class="muted"> · ${esc(c.units.find(u => u.id === l.unit).title)}</span></div></li>` }));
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
SN.pilotJoin = () => { const v = (document.getElementById('pc').value || '').trim().toUpperCase(); if (!/^[A-Z0-9-]{3,20}$/.test(v)) return say('Enter the participant code you were given.'); S.pilot = { code: v, start: today() }; save(); settings(); };
SN.pilotLeave = async () => { if (await ask('Leave the pilot study?', 'Leave')) { S.pilot = null; save(); settings(); } };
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
setTimeout(() => { try { armNudge(); } catch (e) {} }, 1500);


// ================= Premium label =================
const premLocked = () => isAdmin() ? !!mode().premLock : PREMIUM.locked;   // admins see Premium open unless they choose to preview it locked
function isPremium(c) { return !!c && (PREMIUM.groups.includes(c.group) || PREMIUM.courses.includes(c.id)); }
const premTag = () => `<span class="prem" title="Premium. Free for now while Supernova is being built.">Premium</span>`;
function premiumView() {
  const cs = INDEX.filter(c => !c.merged && isPremium(c));
  page('', `<p class="eyebrow">Supernova</p><h1>Premium ${premTag()}</h1>
  <p class="lead">${premLocked() ? 'Premium unlocks the courses and tools below.' : 'Everything marked Premium is open to everyone for now. It will move behind a plan later; your progress in it is kept either way.'}</p>
  <h2 class="sub">Premium tools</h2><div class="rows extras"><a class="row" href="#/cards"><div><b>Your own flashcards</b><p class="muted">Write cards and review them on the same schedule as your lessons</p></div></a>
  <a class="row" href="#/weak"><div><b>Weak-spots drill</b><p class="muted">Find the units you get wrong most and drill just those</p></div></a>
  <div class="row"><div><b>Certificates</b><p class="muted">A printable certificate for every course final you pass at 80% or more</p></div></div></div>
  <h2 class="sub">Premium courses (${cs.length})</h2><div class="lgrid">${cs.map(c => libCard(c, 'browse')).join('')}</div>`);
}

// ================= Weak spots =================
function weakUnits() {
  return Object.entries((S.prof || {}).unit || {}).filter(([, v]) => v.n >= 4 && v.ok / v.n < 0.7)
    .map(([k, v]) => { const [cid, uid] = k.split('/'), c = course(cid), u = c && c.units.find(x => x.id === uid); return u ? { cid, uid, c, u, pct: Math.round(v.ok / v.n * 100), n: v.n } : null; })
    .filter(Boolean).sort((a, b) => a.pct - b.pct);
}
async function weakView(arg) {
  const ws = weakUnits(), all = Object.entries((S.prof || {}).unit || {}).filter(([, v]) => v.n >= 4);
  const hard = Object.entries(S.q).filter(([, v]) => (v.lapses || 0) >= 1 || v.failedLast).sort((a, b) => (b[1].lapses || 0) - (a[1].lapses || 0)).slice(0, 12);
  const fulls = await Promise.all([...new Set(hard.map(([k]) => k.split('/')[0]))].map(getCourse));
  const qOf = k => { const [cid, lid, i] = k.split('/'), f = fulls.find(x => x.id === cid), l = f && f.lessons.find(x => x.id === lid); const q = l && (l.questions.find(x => x.k === +i) || (l.questions.every(x => x.k == null) && l.questions[+i])); return q ? { l, q, cid } : null; };
  page('progress', `<p class="eyebrow">Your record ${premTag()}</p><h1>Weak spots</h1>
  <p class="lead">Units where you get fewer than 7 in 10 questions right, worst first. Drill one: ten questions from the lessons you have passed there.</p>
  ${ws.length ? `<div class="rows weak">${ws.map(w => `<div class="row"><div><b>${esc(w.u.title)}</b><p class="muted">${esc(w.c.title)} · ${w.n} answers</p><span class="lbar wk"><i style="width:${w.pct}%"></i></span></div><span class="wpct">${w.pct}%</span><button class="btn ghost" onclick="SN.drillUnit('${w.cid}','${esc(w.uid)}')">Drill</button></div>`).join('')}</div>`
    : `<p class="note">${all.length ? 'No weak spots: every unit you have answered at least four questions in is at 70% or better.' : 'Answer a few more questions first. A unit shows up here once you have answered four or more questions in it.'}</p>`}
  ${hard.length ? `<h2 class="sub">Questions that keep tripping you up</h2><ol class="missed">${hard.map(([k, v]) => { const x = qOf(k); return x ? `<li><p>${esc(x.q.q)}</p><p class="muted">Missed ${v.lapses || 1} time${(v.lapses || 1) > 1 ? 's' : ''} · <a href="#/c/${x.cid}/${x.l.id}">${esc(x.l.title)}</a></p></li>` : ''; }).join('')}</ol>` : ''}`);
}
SN.drillUnit = async (cid, uid) => {
  const c = await getCourse(cid), ls = c.lessons.filter(l => l.unit === uid && passed(cid, l.id));
  const items = shuffle(ls.flatMap(l => l.questions.map((q, i) => ({ lesson: l, q, i, key: `${cid}/${l.id}/${(q && q.k != null) ? q.k : i}`, c, cid })).filter(x => !['explain', 'gen'].includes(x.q.type)))).slice(0, 10);
  if (!items.length) return say('Pass a lesson in this unit first.');
  startTest(c, `Drill: ${c.units.find(u => u.id === uid).title}`, `${cid}/drill-${uid}`, items);
};

// ================= Your own flashcards =================
const cardsDue = () => (S.cards || []).filter(x => !x.st || x.st.due <= Date.now());
let CD = null;
function cardsView(mode) {
  S.cards = S.cards || [];
  if (mode === 'review') { CD = { list: shuffle(cardsDue()).slice(0, 30), i: 0, shown: false }; return renderCard(); }
  const due = cardsDue().length;
  page('', `<p class="eyebrow">Study ${premTag()}</p><h1>Your flashcards</h1>
  <p class="lead">Cards you write yourself, scheduled like your lessons: the ones you find hard come back sooner.</p>
  ${S.cards.length ? `<p>${due ? `<a class="btn big" href="#/cards/review">Review ${due} due card${due > 1 ? 's' : ''}</a>` : '<span class="muted">Nothing due. Cards come back when you are about to forget them.</span>'}</p>` : ''}
  <section class="cardform"><h2 class="sub">Add a card</h2>
  <label>Front (question)<textarea id="cq" rows="2" placeholder="What is the capital of Australia?"></textarea></label>
  <label>Back (answer)<textarea id="ca" rows="2" placeholder="Canberra"></textarea></label>
  <label>Topic (optional)<input id="ct" placeholder="Geography"></label>
  <button class="btn" onclick="SN.addCard()">Add card</button></section>
  ${S.cards.length ? `<h2 class="sub">All cards (${S.cards.length})</h2><div class="rows cards">${S.cards.map((x, i) => `<div class="row"><div><b>${esc(x.q)}</b><p class="muted">${esc(x.a)}${x.t ? ' · ' + esc(x.t) : ''}${x.st ? ' · next ' + new Date(x.st.due).toLocaleDateString() : ' · new'}</p></div><button class="linkbtn" onclick="SN.delCard(${i})">Delete</button></div>`).join('')}</div>` : ''}`);
}
SN.addCard = () => { const q = document.getElementById('cq').value.trim(), a = document.getElementById('ca').value.trim(), t = document.getElementById('ct').value.trim();
  if (!q || !a) return say('Write both a front and a back.'); S.cards = S.cards || []; S.cards.unshift({ id: Date.now().toString(36), q, a, t, st: null }); save(); cardsView(); };
SN.delCard = async i => { if (!(await ask('Delete this card?', 'Delete'))) return; S.cards.splice(i, 1); save(); cardsView(); };
function renderCard() {
  const x = CD.list[CD.i];
  if (!x) { page('', `<h1>Cards done</h1><p class="lead">You reviewed ${CD.list.length} card${CD.list.length === 1 ? '' : 's'}.</p><a class="btn" href="#/cards">Back to your cards</a>`); return; }
  page('', `<p class="eyebrow">Your flashcards · ${CD.i + 1} of ${CD.list.length}</p><div class="flash"><p class="q">${esc(x.q)}</p>
  ${CD.shown ? `<p class="fa">${esc(x.a)}</p><div class="actions grades">${[[1, 'Forgot'], [2, 'Hard'], [3, 'Good'], [4, 'Easy']].map(([g, n]) => `<button class="btn ${g === 3 ? '' : 'ghost'}" onclick="SN.gradeCard(${g})">${n}</button>`).join('')}</div>`
    : `<button class="btn" onclick="SN.showCard()">Show the answer</button>`}</div>`, 'narrow');
}
SN.showCard = () => { CD.shown = true; renderCard(); };
SN.gradeCard = g => { const x = CD.list[CD.i]; x.st = schedule(x.st, g); if (g > 1) addXP(5, 'flashcard'); save(); CD.i++; CD.shown = false; renderCard(); };

// ================= Certificates =================
function certView(cid) {
  const c = course(cid), r = S.units[cid + '/final'];
  if (!c || !r || r.best < 80) { page('', `<h1>No certificate yet</h1><p class="lead">Pass ${c ? esc(c.title) + "'s" : 'a course'} final exam with 80% or more and your certificate appears here.</p>${c ? `<a class="btn" href="#/c/${cid}">Back to the course</a>` : ''}`); return; }
  const nm = S.certName || '';
  page('', `<div class="noprint"><p class="eyebrow">Certificate ${premTag()}</p><label>Name on the certificate <input id="certn" value="${esc(nm)}" oninput="SN.certName(this.value)" placeholder="Your name"></label> <button class="btn ghost" onclick="print()">Print or save as PDF</button></div>
  <div class="cert" style="--accent:${acc(c.accent)}"><p class="eyebrow">Supernova · Certificate of completion</p><p class="cn" id="certshow">${esc(nm || 'Your name')}</p><p>has completed every lesson of</p><h1>${esc(c.title)}</h1>
  <p>${c.lessons.length} lessons across ${c.units.length} units, and passed the final exam with <b>${r.best}%</b>.</p><p class="muted">${new Date(r.date + 'T12:00').toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>${nova ? `<div class="cmark">${nova(48)}</div>` : ''}</div>`, 'narrow');
}
SN.certName = v => { S.certName = v; save(); const el = document.getElementById('certshow'); if (el) el.textContent = v || 'Your name'; };


// ---------- guest or admin ----------
function modeBar() {
  if (isAdmin()) return `<div class="modebar"><div class="wrap"><span><b>Admin</b> · every lesson, level and Premium course open</span><span class="mb-acts"><a href="#/admin">Dashboard</a><button class="linkbtn" onclick="SN.previewStart()">Preview as a new visitor</button><button class="linkbtn" onclick="SN.modeOut()">Sign out</button></span></div></div>`;
  if (isPreview()) return `<div class="modebar preview"><div class="wrap"><span><b>Preview</b> · you are seeing Supernova as a brand-new visitor. Nothing here touches your real progress.</span><span class="mb-acts"><button class="linkbtn" onclick="SN.previewStart()">Start over</button><button class="linkbtn" onclick="SN.previewEnd()">Back to admin</button></span></div></div>`;
  return '';
}
function signinView() { startView(true); }
let tries = 0, waitUntil = 0;
SN.asGuest = () => { setMode({ who: 'guest' }); location.hash = '#/'; location.reload(); };
const sha = async t => { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); };
SN.asAdmin = async e => {
  e.preventDefault(); const err = document.getElementById('aerr'), em = document.getElementById('aem').value.trim().toLowerCase(), v = document.getElementById('apc').value;
  if (Date.now() < waitUntil) { err.textContent = 'Too many tries. Wait a minute and try again.'; return; }
  const fail = m => { tries++; if (tries >= 5) { waitUntil = Date.now() + 60e3; tries = 0; } err.textContent = m; };
  let eh = '', ph = '';
  try { eh = await sha('supernova-admin-email:' + em); ph = await sha('supernova-admin:' + v); }
  catch (x) { err.textContent = 'This browser cannot check the sign-in here. Open the site over https.'; return; }
  if (eh !== ADMIN.emailHash) return fail('That email is not the registered admin.');
  const si = syncInfo(), synced = si.signedIn && si.email && (await sha('supernova-admin-email:' + si.email.trim().toLowerCase())) === ADMIN.emailHash;   // signed in to sync with the admin email
  if (ph !== ADMIN.hash && !synced) return fail('That passcode is not right.');
  setMode({ who: 'admin' }); location.hash = '#/admin'; location.reload();
};
SN.modeOut = () => { setMode(null); location.hash = '#/signin'; location.reload(); };
SN.previewStart = () => { try { localStorage.removeItem('supernova-preview'); localStorage.removeItem('supernova-preview-backups'); } catch (e) {} setMode({ who: 'preview' }); location.hash = '#/'; location.reload(); };
SN.previewEnd = () => { setMode({ who: 'admin' }); location.hash = '#/admin'; location.reload(); };
SN.premLock = on => { setMode({ ...mode(), premLock: !!on }); adminView(); };

function adminView() {
  const vis = INDEX.filter(c => !c.merged), all = vis.flatMap(c => c.lessons), deep = vis.filter(c => !c.imported), starter = vis.filter(c => c.imported);
  const share = (ls, k) => ls.length ? Math.round(100 * ls.filter(l => k.includes(l.vk)).length / ls.length) : 0, real = ls => share(ls, ['p', 'm', 'd']);
  const groups = [...new Set(vis.map(c => c.group))].map(g => { const ls = vis.filter(c => c.group === g).flatMap(c => c.lessons); return { g, n: ls.length, r: real(ls) }; }).sort((a, b) => a.r - b.r);
  const fb = (S.feedback || []).slice(-30).reverse(), ml = mode();
  const pages = [['#/', 'Home'], ['#/welcome', 'Welcome'], ['#/setup', 'Setup'], ['#/path', 'Path'], ['#/library', 'Library'], ['#/courses', 'My courses'], ['#/progress', 'Progress'], ['#/settings', 'Settings'], ['#/quick', 'Daily quiz'], ['#/mistakes', 'Mistakes review'], ['#/weak', 'Weak spots'], ['#/cards', 'Flashcards'], ['#/premium', 'Premium'], ['#/credits', 'Photo credits'], ['#/signin', 'Sign-in screen']];
  ADM.rows = vis.map(c => ({ id: c.id, t: c.title, k: c.imported ? 'Starter' : 'Deep', g: c.group, n: c.lessons.length, r: real(c.lessons), p: share(c.lessons, ['p']), cm: c.lessons.filter(l => l.vk === 'c' || l.vk === 'n').length }));
  page('', `<section class="adhead"><div><h1>Admin</h1><p>Every lesson, level and Premium course is open. Your real progress is kept; previews use a separate profile.</p></div>
  <div class="adacts"><button class="btn" onclick="SN.previewStart()">Preview as a new visitor</button><a class="btn ghost" href="#/signin">Sign-in screen</a></div>
  <dl class="adkpi"><div><dt>${vis.length}</dt><dd>courses live</dd></div><div><dt>${deep.length}</dt><dd>hand-written</dd></div><div><dt>${starter.length}</dt><dd>still converted</dd></div><div><dt>${all.length.toLocaleString()}</dt><dd>lessons</dd></div><div><dt>${real(all)}%</dt><dd>with a real visual</dd></div></dl></section>
  <div class="adgrid">
  <section class="adpanel"><h2>Visual coverage by shelf</h2><p class="muted">Lessons with a real photo, map or diagram, not only a concept map.</p>
    <div class="hbars">${groups.map(x => `<div class="hb"><span class="hbl">${esc(x.g)}</span><span class="hbt"><i style="width:${x.r}%"></i></span><span class="hbv">${x.r}%</span></div>`).join('')}</div></section>
  <section class="adpanel"><h2>Find any lesson</h2><input class="search" id="adls" placeholder="Type a lesson or course name" oninput="SN.adFind(this.value)"><ol class="adfound" id="adfound"></ol>
    <h2>Open any page</h2><div class="chips">${pages.map(([h, t]) => `<a class="chip" href="${h}">${t}</a>`).join('')}</div>
    <h2>Premium</h2><label class="adtoggle"><input type="checkbox" ${ml.premLock ? 'checked' : ''} onchange="SN.premLock(this.checked)"> Show Premium courses locked, as visitors will see them once Premium launches</label></section>
  </div>
  <section class="adpanel wide"><div class="adtabhead"><h2>Courses</h2><div class="adfilters">${['All', 'Deep', 'Starter'].map(k => `<button class="chip${(ADM.kind || 'All') === k ? ' on' : ''}" onclick="SN.adKind('${k}')">${k}</button>`).join('')}<input class="search" id="adq" placeholder="Filter by name" oninput="SN.adTable()"></div></div>
    <div class="scrollx"><table class="admint" id="adt"><thead><tr>${[['t', 'Course'], ['k', 'Kind'], ['n', 'Lessons'], ['r', 'Real visuals'], ['p', 'Photos'], ['cm', 'Concept map only']].map(([k, t]) => `<th><button onclick="SN.adSort('${k}')">${t}${ADM.sort === k ? (ADM.dir > 0 ? ' ▲' : ' ▼') : ''}</button></th>`).join('')}</tr></thead><tbody></tbody></table></div></section>
  <section class="adpanel wide"><h2>Lesson feedback on this device</h2>${fb.length ? `<ul class="fblist">${fb.map(f => { const c = course(f.course), l = c && c.lessons.find(x => x.id === f.lesson); return `<li><b class="fk fk-${esc(f.kind)}">${esc(f.kind)}</b><a href="#/c/${esc(f.course)}/${esc(f.lesson)}">${esc((l && l.title) || f.lesson)}</a><span class="muted">${esc(f.section || '')} · ${new Date(f.at).toLocaleDateString()}</span></li>`; }).join('')}</ul>` : '<p class="muted">No reports yet. When someone marks part of a lesson confusing, wrong or dull on this device, it appears here. Reports from everyone will arrive once sync is set up.</p>'}</section>`, 'adminpage');
  SN.adTable();
}
const ADM = { sort: 'r', dir: 1, kind: 'All', rows: [] };
SN.adSort = k => { ADM.dir = ADM.sort === k ? -ADM.dir : 1; ADM.sort = k; adminView(); };
SN.adKind = k => { ADM.kind = k; adminView(); };
SN.adTable = () => {
  const q = ((document.getElementById('adq') || {}).value || '').toLowerCase(), k = ADM.sort, d = ADM.dir;
  const rows = ADM.rows.filter(x => (ADM.kind === 'All' || x.k === ADM.kind) && x.t.toLowerCase().includes(q)).sort((a, b) => (typeof a[k] === 'string' ? a[k].localeCompare(b[k]) : a[k] - b[k]) * d);
  const tb = document.querySelector('#adt tbody'); if (!tb) return;
  tb.innerHTML = rows.map(x => `<tr><td><a href="#/c/${x.id}">${esc(x.t)}</a><small>${esc(x.g)}</small></td><td><span class="kind k${x.k}">${x.k}</span></td><td>${x.n}</td><td><span class="bar"><i style="width:${x.r}%"></i></span>${x.r}%</td><td>${x.p}%</td><td>${x.cm}</td></tr>`).join('') || '<tr><td colspan="6" class="muted">No courses match.</td></tr>';
};
SN.adFind = q => {
  q = q.trim().toLowerCase(); const out = document.getElementById('adfound'); if (!out) return;
  if (q.length < 2) { out.innerHTML = ''; return; }
  const hits = []; for (const c of INDEX) { if (c.merged) continue; if (c.title.toLowerCase().includes(q)) hits.push(`<li><a href="#/c/${c.id}">${esc(c.title)}</a><small>course</small></li>`); for (const l of c.lessons) if (l.title.toLowerCase().includes(q)) hits.push(`<li><a href="#/c/${c.id}/${l.id}">${esc(l.title)}</a><small>${esc(c.title)}</small></li>`); if (hits.length > 12) break; }
  out.innerHTML = hits.slice(0, 12).join('') || '<li class="muted">Nothing found.</li>';
};

// ---------- the sky: each course is a cluster of stars, one per lesson; passed lessons light up ----------
function seeded(str) { let h = 2166136261; for (const ch of String(str)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; }; }
function skySVG(ids, { W = 1000, H = 300, label = true, seed = 'sky', lit = null, cols = 0, cls = '' } = {}) {
  const r = seeded(seed), cs = ids.map(course).filter(Boolean), k = Math.max(1, Math.min(cols || cs.length, cs.length)), rows = Math.ceil(Math.max(1, cs.length) / k), CH = H; H = CH * rows;
  let bg = ''; for (let i = 0; i < 140; i++) bg += `<circle cx="${(r() * W).toFixed(1)}" cy="${(r() * H).toFixed(1)}" r="${(r() * 0.9 + 0.3).toFixed(2)}" class="bgs" opacity="${(r() * 0.5 + 0.15).toFixed(2)}"/>`;
  const groups = cs.map((c, ci) => {
    const n = c.lessons.length, row = Math.floor(ci / k), cx = (ci % k + 0.5) * W / k, cy = row * CH + CH / 2 - (label ? 16 : 0), R = Math.min(CH / 2 - (label ? 42 : 18), W / k / 2 - 24), rr = seeded(c.id), rot = rr() * 6.28;
    const pts = c.lessons.map((l, i) => { const a = i * 2.39996 + rot, d = R * Math.sqrt((i + 0.6) / n) * (0.86 + rr() * 0.28); return { l, x: cx + d * Math.cos(a), y: cy + d * Math.sin(a) * 0.82, on: lit ? lit(c, l, i) : passed(c.id, l.id) }; });
    const next = lit ? null : (courseStats(c).next || {}).id;
    // constellation lines: a minimum spanning tree over the lit stars, so lines join near neighbours and never tangle
    const on = pts.filter(p => p.on), path = [];
    if (on.length > 1) { const inT = [on[0]], out = on.slice(1), best = out.map(p => ({ d: Math.hypot(p.x - on[0].x, p.y - on[0].y), from: on[0] }));
      while (out.length) { let bi = 0; best.forEach((b, i) => { if (b.d < best[bi].d) bi = i; }); const p = out.splice(bi, 1)[0], b = best.splice(bi, 1)[0];
        if (b.d < R * 0.55) path.push(`M${b.from.x.toFixed(1)} ${b.from.y.toFixed(1)}L${p.x.toFixed(1)} ${p.y.toFixed(1)}`); inT.push(p);
        out.forEach((q, i) => { const d = Math.hypot(q.x - p.x, q.y - p.y); if (d < best[i].d) best[i] = { d, from: p }; }); } }
    // lit stars and the next one are links to their own lesson (a wide invisible circle makes them easy to tap); unlit stars are just dots
    const X = p => p.x.toFixed(1), Y = p => p.y.toFixed(1), tap = !lit;
    const stars = pts.map(p => p.l.id === next ? `${tap ? `<a class="star" href="#/c/${c.id}/${p.l.id}" aria-label="Next lesson: ${esc(p.l.title)}"><circle cx="${X(p)}" cy="${Y(p)}" r="13" class="hit"/>` : ''}<g class="nx"><circle cx="${X(p)}" cy="${Y(p)}" r="9" class="halo"/><circle cx="${X(p)}" cy="${Y(p)}" r="4.2" class="gold"/></g>${tap ? '</a>' : ''}`
      : p.on && tap ? `<a class="star" href="#/c/${c.id}/${p.l.id}" aria-label="${esc(p.l.title)}, passed"><circle cx="${X(p)}" cy="${Y(p)}" r="11" class="hit"/><circle cx="${X(p)}" cy="${Y(p)}" r="2.8" class="lit"/><title>${esc(p.l.title)}</title></a>`
      : `<circle cx="${X(p)}" cy="${Y(p)}" r="${p.on ? 2.8 : 1.5}" class="${p.on ? 'lit' : 'dim'}"><title>${esc(p.l.title)}</title></circle>`).join('');
    const done = pts.filter(p => p.on).length;
    return `<g class="cluster"><a href="#/c/${c.id}" aria-label="${esc(c.title)}: ${done} of ${n} lessons"><path d="${path.join('')}" class="cl"/>${label ? `<text x="${cx.toFixed(1)}" y="${(row + 1) * CH - 24}" text-anchor="middle" class="sl">${esc(c.title.length > 34 ? c.title.slice(0, 32) + '…' : c.title)}</text><text x="${cx.toFixed(1)}" y="${(row + 1) * CH - 6}" text-anchor="middle" class="sn">${done} of ${n} stars lit</text>` : ''}</a>${stars}</g>`;
  }).join('');
  return `<svg class="skysvg ${cls}" viewBox="0 0 ${W} ${H}" role="group" aria-label="Your courses as star clusters: each star is a lesson, lit once you pass it">${bg}${groups}</svg>`;
}

// a unit with no photos shows its lessons as a small star cluster: lit for passed lessons, gold for the next one
function unitSky(c, ls, k) {
  const r = seeded(c.id + ':' + k), W = 300, H = 132, n = ls.length, rot = r() * 6.28, R = Math.min(52, 16 + n * 6);
  let bg = ''; for (let i = 0; i < 40; i++) bg += `<circle cx="${(r() * W).toFixed(1)}" cy="${(r() * H).toFixed(1)}" r="${(r() * 0.8 + 0.3).toFixed(2)}" class="bgs" opacity="${(r() * 0.5 + 0.15).toFixed(2)}"/>`;
  const nx = (courseStats(c).next || {}).id;
  const pts = ls.map((l, i) => { const a = i * 2.39996 + rot, d = R * Math.sqrt((i + 0.6) / n); return { l, x: W / 2 + d * Math.cos(a) * 1.5, y: H / 2 + d * Math.sin(a) * 0.9, on: passed(c.id, l.id) }; });
  const lines = pts.slice(1).map((p, i) => `<path d="M${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}L${p.x.toFixed(1)} ${p.y.toFixed(1)}" class="${p.on && pts[i].on ? 'cl on' : 'cl'}"/>`).join('');
  const stars = pts.map(p => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.l.id === nx ? 4.5 : p.on ? 3.2 : 2.4}" class="${p.l.id === nx ? 'gold' : p.on ? 'lit' : 'dim'}"/>`).join('');
  return `<span class="mimg usky"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${bg}${lines}${stars}</svg><span class="tn">${k + 1}</span></span>`;
}

// ---------- diagrams draw themselves in when they come into view (once; never with reduced motion) ----------
// A drawn diagram or chart carries its own plan (data-a and --dd on each shape, set by diagrams.js / visuals.js A()):
// timelines draw left to right, flows box by box, bars grow with their values counting up, shifted curves slide.
// Pictures without a plan fall back to drawing in document order. Maps light their places one after another.
// When the entrance is over the classes are removed, leaving exactly the static drawing.
const DRAWQ = 'figure.econ:not(.guide), figure.cmap, figure.wmap:not(.quiz), figure.dg:not(.guide), figure.diagram:not(.tree), figure.gdg';
const drawIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { drawIO.unobserve(e.target); playDraw(e.target); } }), { threshold: 0.3 }) : null;
const secs = (el, k, d = 0) => { const v = parseFloat(el.style.getPropertyValue(k)); return isNaN(v) ? d : v; };
function countUp(el) {
  const fin = el.textContent, v = +el.dataset.count, m = fin.match(/^(\D*?)-?([\d,]*\d(?:\.\d+)?)(.*)$/); if (!m || !isFinite(v)) return;
  const dec = (m[2].split('.')[1] || '').length, fmt = x => m[1] + (x < 0 ? '-' : '') + Math.abs(x).toLocaleString('en-CA', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + m[3];
  const t0 = performance.now() + secs(el, '--dd') * 1000, du = secs(el, '--du', 0.8) * 1000;
  el.textContent = fmt(0);
  const tick = now => { const p = Math.min(1, Math.max(0, (now - t0) / du)); if (p >= 1 || !el.isConnected) { el.textContent = fin; return; } el.textContent = fmt(v * (1 - Math.pow(1 - p, 4))); requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
function playDraw(fig) {
  fig.classList.add('drawn');
  fig.querySelectorAll('[data-count]').forEach(countUp);
  setTimeout(() => {   // done: back to the plain drawing (same look), so later highlights are not slowed by entrance timings
    fig.querySelectorAll('[class*="dr-"]').forEach(el => [...el.classList].forEach(c => { if (c.startsWith('dr-')) el.classList.remove(c); }));
    fig.classList.remove('drawable');
  }, (+fig.dataset.drawEnd || 2) * 1000 + 200);
}
function readyDraw(fig) {
  if (!drawIO || fig.dataset.draw || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const svg = fig.querySelector('svg'); if (!svg) return;
  fig.dataset.draw = 1;
  const len = el => { try { const L = Math.ceil(el.getTotalLength()); return L > 4 && L < 6000 ? L : 0; } catch (e) { return 0; } };
  let end = 0; const plan = [];
  if (fig.classList.contains('wmap')) {
    svg.querySelectorAll('[data-i]').forEach(el => { const d = 0.3 + (+el.dataset.i) * 0.22; plan.push([el, null, d]); end = Math.max(end, d + 1.2); });
  } else {
    const planned = [...svg.querySelectorAll('[data-a]')];
    if (planned.length) {
      // read everything first, then write, so the browser works out styles once
      planned.forEach(el => { let a = el.dataset.a, L = 0;
        if (a === 'line') { const cs = getComputedStyle(el); L = cs.strokeDasharray === 'none' && cs.stroke !== 'none' ? len(el) : 0; a = !L ? 'fade' : el.getAttribute('marker-end') ? 'arrow' : 'line'; }
        plan.push([el, a, null, L]); end = Math.max(end, secs(el, '--dd') + secs(el, '--du', 0.8)); });
    } else {
      const parts = [...svg.querySelectorAll('path, line, polyline, rect, circle, ellipse, text, polygon')].filter(el => !el.closest('defs'));
      if (!parts.length || parts.length > 600) return;
      parts.forEach((el, k) => {
        const d = Math.min(1.4, k * (parts.length > 120 ? 0.006 : 0.025)), tag = el.tagName.toLowerCase(), cs = getComputedStyle(el);
        let a = el.hasAttribute('transform') ? 'fade' : tag === 'text' ? 'text' : 'pop', L = 0, o = '';
        if (a !== 'fade' && (tag === 'path' || tag === 'line' || tag === 'polyline') && cs.stroke !== 'none' && (cs.fill === 'none' || tag !== 'path') && cs.strokeDasharray === 'none') { L = len(el); if (L) a = 'line'; }
        if (a === 'pop' && tag === 'rect') { const w = +el.getAttribute('width') || 0, h = +el.getAttribute('height') || 0; a = w > h * 1.6 ? 'gx' : 'gy'; o = w > h * 1.6 ? '0 50%' : '50% 100%'; }
        plan.push([el, a, d, L, o]); end = Math.max(end, d + 0.9);
      });
    }
  }
  if (!plan.length) return;
  plan.forEach(([el, a, d, L, o]) => { if (d != null) el.style.setProperty('--dd', d.toFixed(3) + 's'); if (L) el.style.setProperty('--len', L); if (o) el.style.setProperty('--o', o); if (a) el.classList.add('dr-' + a); });
  fig.dataset.drawEnd = end.toFixed(2);
  fig.classList.add('drawable'); drawIO.observe(fig);
}
new MutationObserver(() => document.querySelectorAll(DRAWQ).forEach(f => { if (!f.dataset.draw) readyDraw(f); })).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
