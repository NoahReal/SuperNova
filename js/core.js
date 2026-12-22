// Core logic: saved progress, the FSRS review scheduler, answer matching, and data loading.

// ---------- saved progress (one object in localStorage) ----------
// Who is using this copy: 'guest' (the normal site), 'admin' (everything unlocked, admin tools) or
// 'preview' (an admin trying the site as a brand-new visitor, in a separate throwaway profile).
const MKEY = 'supernova-mode';
export function mode() { try { return JSON.parse(localStorage.getItem(MKEY) || 'null') || {}; } catch (e) { return {}; } }
export function setMode(m) { try { if (m) localStorage.setItem(MKEY, JSON.stringify(m)); else localStorage.removeItem(MKEY); } catch (e) {} }
export const isAdmin = () => mode().who === 'admin';
export const isPreview = () => mode().who === 'preview';
const KEY = isPreview() ? 'supernova-preview' : 'supernova-v2';
const blank = () => ({ v: 2, enrolled: [], paused: [], active: null, lessons: {}, q: {}, drills: {}, log: {}, units: {}, feedback: [], pilot: null, settings: { theme: 'auto', rate: 1, voice: '' },
  goal: { min: 30, days: [0, 1, 2, 3, 4, 5, 6], at: '19:00' }, setup: false, time: {}, journal: {}, levels: {}, day: null,
  prof: { course: {}, type: {}, hour: {}, unit: {}, r30: { n: 0, ok: 0 }, ms: { n: 0, sum: 0 }, miss: {} } });
export let S = load();
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 2) return { ...blank(), ...s }; } catch (e) {}
  return blank();
}
export function save(touch = true) { try { if (touch) S.mod = Date.now(); const j = JSON.stringify(S); localStorage.setItem(KEY, j); autoBackup(j); } catch (e) {} try { dispatchEvent(new Event('sn-saved')); } catch (e) {} }
// Automatic backups: one snapshot per day, the last 7 days kept, so a bad day can always be undone.
const BKEY = isPreview() ? 'supernova-preview-backups' : 'supernova-backups';
function autoBackup(j) {
  try { const b = JSON.parse(localStorage.getItem(BKEY) || '{}'), d = new Date().toLocaleDateString('en-CA');
    if (b[d] && Date.now() - (b[d].t || 0) < 10 * 60e3) return;             // at most every 10 minutes
    b[d] = { t: Date.now(), s: j }; Object.keys(b).sort().slice(0, -7).forEach(k => delete b[k]);
    localStorage.setItem(BKEY, JSON.stringify(b)); } catch (e) {}
}
export function backups() { try { const b = JSON.parse(localStorage.getItem(BKEY) || '{}'); return Object.keys(b).sort().reverse().map(d => ({ d, t: b[d].t })); } catch (e) { return []; } }
export function restoreBackup(d) { const b = JSON.parse(localStorage.getItem(BKEY) || '{}'); if (!b[d]) return false; replaceState(JSON.parse(b[d].s)); return true; }
export function resetAll() { S = blank(); save(); }
export function replaceState(obj) { S = { ...blank(), ...obj }; save(false); }
export const today = () => new Date().toLocaleDateString('en-CA');
export function logToday(k, n = 1) { const d = today(); S.log[d] = S.log[d] || {}; S.log[d][k] = (S.log[d][k] || 0) + n; }

// ---------- FSRS-4.5 (default weights, 90% target recall) ----------
const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
const DECAY = -0.5, FACTOR = 19 / 81, RET = 0.9, DAY = 864e5;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const interval = s => Math.max(1, Math.round((s / FACTOR) * (Math.pow(RET, 1 / DECAY) - 1)));
// grade: 1 = forgot, 3 = remembered. Returns the new state with its due time.
export function schedule(st, grade, now = Date.now()) {
  let s, d;
  if (!st || !st.s) {
    s = W[grade - 1]; d = clamp(W[4] - (grade - 3) * W[5], 1, 10);
  } else {
    const t = Math.max(0, (now - st.last) / DAY), r = Math.pow(1 + FACTOR * t / st.s, DECAY);
    d = clamp(W[7] * W[4] + (1 - W[7]) * (st.d - W[6] * (grade - 3)), 1, 10);
    s = grade === 1
      ? W[11] * Math.pow(d, -W[12]) * (Math.pow(st.s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r))
      : st.s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(st.s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1));
  }
  const due = grade === 1 ? now + 10 * 60e3 : now + interval(s) * DAY;
  return { s, d, last: now, due, reps: ((st && st.reps) || 0) + 1, lapses: ((st && st.lapses) || 0) + (grade === 1 ? 1 : 0) };
}

// ---------- typed-answer matching ----------
// Returns 1 (clearly right), 0 (clearly wrong) or -1 (unsure: the learner or the tutor decides).
// common short forms and number words, so "USA", "the US" and "United States" all count as the same answer
const SAME = [[/\b(usa|us|u s|america)\b/g, 'united states'], [/\b(uk|u k|britain|great britain)\b/g, 'united kingdom'], [/\b(ussr)\b/g, 'soviet union'],
  [/\b(ww ?ii|ww ?2|wwii|world war two|world war 2|second world war)\b/g, 'world war ii'], [/\b(ww ?i|ww ?1|world war one|world war 1|first world war|great war)\b/g, 'world war i'],
  [/\bst\b/g, 'saint'], [/\bmt\b/g, 'mount'], [/\bdr\b/g, 'doctor'], [/\bpercent\b/g, 'per cent']];
const NUMW = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
const sing = w => w.length > 4 && /ies$/.test(w) ? w.slice(0, -3) + 'y' : w.length > 4 && /(ses|xes|ches|shes)$/.test(w) ? w.slice(0, -2) : w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w;   // plurals count
const norm = x => SAME.reduce((t, [a, b]) => t.replace(a, b), String(x).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\(.*?\)/g, ' ')
  .replace(/&/g, ' and ').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim())
  .replace(/\b(the|a|an|of|and|to|in)\b/g, ' ').split(/\s+/).filter(Boolean).map(w => { const n = NUMW.indexOf(w); return n >= 0 ? String(n) : sing(w); }).join(' ');
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
export function match(typed, answers) {
  const x = norm(typed); if (!x) return 0;
  let best = 0;
  for (const ans of answers) {
    const y = norm(ans); if (!y) continue;
    if (x === y) return 1;
    if (y.length <= 40 && lev(x, y) <= Math.max(1, Math.floor(y.length * 0.2))) return 1;
    if (y.length >= 4 && y.length <= 30 && (' ' + x + ' ').includes(' ' + y + ' ')) return 1;   // the answer, inside a longer sentence
    const yt = y.split(' ').filter(w => w.length > 2), xt = x.split(' ');
    if (!yt.length) continue;
    const hit = yt.filter(w => xt.some(v => v === w || (v.length > 3 && lev(v, w) <= 1))).length / yt.length;
    if (hit >= 0.75) return 1;
    if (hit >= 0.3 || x.length >= 12) best = -1;
  }
  return best;
}

// ---------- content loading ----------
const cache = {};
export async function getJSON(path) {
  if (!cache[path]) cache[path] = fetch(path).then(r => { if (!r.ok) throw new Error(path + ' ' + r.status); return r.json(); });
  return cache[path];
}
export const getIndex = () => getJSON('data/index.json');
export const getCourse = id => getJSON(`data/${id}.json`);
export const getRef = () => getJSON('data/religions-ref.json');

// ---------- progress helpers ----------
export const lessonKey = (c, l) => `${c}/${l}`;
export const passed = (c, l) => !!(S.lessons[lessonKey(c, l)] || {}).passed;
export function courseStats(course) {
  const ls = course.lessons, done = ls.filter(l => passed(course.id, l.id)).length;
  // with a placement, start from the highest level you tested into
  const floor = Math.max(0, ...LEVELS.map((x, i) => placed(course, x) ? i : 0));
  const next = ls.find(l => !passed(course.id, l.id) && LEVELS.indexOf(lv(l)) >= floor && levelOpen(course, lv(l)))
    || ls.find(l => !passed(course.id, l.id) && levelOpen(course, lv(l))) || null;
  return { done, total: ls.length, next };
}
// ---------- levels: Basic, then Moderate, then Advanced ----------
export const LEVELS = ['basic', 'moderate', 'advanced'];
export const LEVEL_NAME = { basic: 'Basic', moderate: 'Moderate', advanced: 'Advanced' };
const lv = l => l.level || 'basic';
export const levelLessons = (course, level) => course.lessons.filter(l => lv(l) === level);
export const levelDone = (course, level) => { const ls = levelLessons(course, level); return ls.length > 0 && ls.every(l => passed(course.id, l.id)); };
export const placed = (course, level) => !!S.levels[`${course.id}/${level}`];
// A level is open when every lesson in the level below is passed, or you tested out of the level below.
export function levelOpen(course, level) {
  if (isAdmin()) return true;                                                  // admins can open everything
  const i = LEVELS.indexOf(level); if (i <= 0) return true;
  const below = LEVELS[i - 1];
  return placed(course, level) || ((levelDone(course, below) || !levelLessons(course, below).length) && levelOpen(course, below));
}
export function isOpen(course, idx) {
  if (isAdmin()) return true;
  const l = course.lessons[idx]; if (!levelOpen(course, lv(l))) return false;
  if (idx === 0) return true;
  const prev = course.lessons[idx - 1];
  return passed(course.id, prev.id) || lv(prev) !== lv(l);
}
// Connection questions: once you have passed a lesson and one it builds on (at least a day ago), you are asked how they connect.
export function connections(course) {
  const by = id => course.lessons.find(l => l.id === id), out = [];
  course.lessons.forEach(l => {
    if (!passed(course.id, l.id)) return;
    l.pre.forEach(pid => { const p = by(pid); if (!p || !passed(course.id, pid)) return;
      out.push({ lesson: l, from: p, key: `${course.id}/conn/${pid}>${l.id}`, q: { type: 'explain', q: `How does "${p.title}" connect to "${l.title}"? Explain the link in two or three sentences.`, model: `${l.title} builds on ${p.title}. ${l.sections[0].p[0]} ${(p.sections[1] || p.sections[0]).p[0]}`, why: '' } }); });
  });
  return out;
}
export function dueQuestions(course, now = Date.now()) {
  const out = [];
  connections(course).forEach(c => { const st = S.q[c.key], lp = (S.lessons[lessonKey(course.id, c.lesson.id)] || {}).passed || 0;
    if (st ? st.due <= now : lp && now - lp > 20 * 36e5) out.push({ lesson: c.lesson, q: c.q, i: -1, key: c.key, due: st ? st.due : lp, conn: true }); });
  course.lessons.forEach(l => {
    if (!passed(course.id, l.id)) return;
    l.questions.forEach((q, i) => { const st = S.q[`${course.id}/${l.id}/${(q && q.k != null) ? q.k : i}`]; if (st && st.due <= now) out.push({ lesson: l, q, i, key: `${course.id}/${l.id}/${(q && q.k != null) ? q.k : i}`, due: st.due }); });
  });
  return out.sort((a, b) => a.due - b.due);
}
// An idea "you can still explain" = its explain question was last answered correctly and is not overdue by more than a week.
export function retained(course) {
  let n = 0, t = 0;
  course.lessons.forEach(l => { if (!passed(course.id, l.id)) return; const i = l.questions.findIndex(q => q.type === 'explain'), q = l.questions[i]; if (!q) return; t++; const st = S.q[`${course.id}/${l.id}/${(q && q.k != null) ? q.k : i}`]; if (st && st.due > Date.now() - 7 * 864e5 && !st.failedLast) n++; });
  return { n, t };
}

// ---------- daily goal, time studied and streaks ----------
export const minutesOn = d => Math.round((S.time[d] || 0) / 60);
export function addTime(sec) { const d = today(); S.time[d] = (S.time[d] || 0) + sec; }
const dstr = t => new Date(t).toLocaleDateString('en-CA');
// met: goal reached; part: at least half; rest: not a study day; miss: a study day with less than half
export function dayStatus(d) {
  const m = minutesOn(d), g = S.goal.min, wd = new Date(d + 'T12:00').getDay();
  if (m >= g) return 'met'; if (m * 2 >= g) return 'part';
  if (!S.goal.days.includes(wd)) return 'rest'; if (d === today()) return 'open';
  return Object.keys(S.log).length || Object.keys(S.time).length ? 'miss' : 'none';
}
// The streak counts days met or partly met. Rest days and one missed day per week are forgiven.
export function streak() {
  let n = 0, free = 1, week = null, spare = S.freezes || 0;   // freezes: earned one per 7 days of streak, at most 2
  for (let i = 0; i < 3650; i++) {
    const t = Date.now() - i * 864e5, d = dstr(t), st = dayStatus(d), wk = Math.floor((t / 864e5 + 4) / 7);
    if (wk !== week) { week = wk; free = 1; }
    if (st === 'met' || st === 'part') n++;
    else if (st === 'open' || st === 'rest') continue;
    else if (st === 'miss' && free && n) { free = 0; continue; }
    else if (st === 'miss' && spare && n) { spare--; continue; }
    else break;
  }
  return n;
}
export function bestStreak() { return Math.max(streak(), S.bestStreak || 0); }

// ---------- learning profile: built from every answer ----------
export function record({ cid, unit, type, ok, ms, gapDays, lessonId }) {
  const P = S.prof, bump = (o, k) => { o[k] = o[k] || { n: 0, ok: 0 }; o[k].n++; if (ok) o[k].ok++; };
  bump(P.course, cid); if (unit) bump(P.unit, cid + '/' + unit); bump(P.type, type || 'short'); bump(P.hour, String(new Date().getHours()));
  if (ms > 0 && ms < 5 * 60e3) { P.ms.n++; P.ms.sum += ms; }
  if (gapDays >= 30) { P.r30.n++; if (ok) P.r30.ok++; }
  if (!ok && lessonId) P.miss[cid + '/' + lessonId] = (P.miss[cid + '/' + lessonId] || 0) + 1;
}
export const rate = o => o && o.n ? Math.round(o.ok / o.n * 100) : null;
