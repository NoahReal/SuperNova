// Supernova's game layer: XP, levels, achievements and the small pop-ups that celebrate them.
// Rewards follow real learning: correct answers, lessons passed, and above all remembering things after a long gap.
import { S, save, today, streak, bestStreak } from './core.js';
import { bicon } from './courseicons.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const RANKS = ['Curious', 'Learner', 'Explorer', 'Reader', 'Scholar', 'Thinker', 'Expert', 'Sage', 'Polymath', 'Luminary'];
const X = () => (S.xp = S.xp || { total: 0, days: {} });

// Level n needs 100 XP, each next level 25% more.
export function xpLevel(total = X().total) {
  let lv = 1, need = 100, acc = 0;
  while (total >= acc + need) { acc += need; lv++; need = Math.round(need * 1.25); }
  return { lv, into: total - acc, need, rank: RANKS[Math.min(RANKS.length - 1, Math.floor((lv - 1) / 3))] };
}
export const xpToday = () => X().days[today()] || 0;

let pending = 0, timer = null;
export function addXP(n, why) {
  const x = X(), before = xpLevel(x.total).lv;
  x.total += n; x.days[today()] = (x.days[today()] || 0) + n;
  pending += n; clearTimeout(timer); timer = setTimeout(() => { toast(`+${pending} XP`, why, 'xp'); pending = 0; }, 350);
  const after = xpLevel(x.total);
  if (after.lv > before) setTimeout(() => toast(`Level ${after.lv}`, `You are now a${/^[AEIOU]/.test(after.rank) ? 'n' : ''} ${after.rank}.`, 'big'), 900);
}

// ---------- achievements ----------
const lessonsPassed = () => Object.values(S.lessons || {}).filter(x => x.passed).length;
const correct = () => Object.values((S.prof || {}).course || {}).reduce((n, v) => n + (v.ok || 0), 0);
const flags = () => Object.keys(S.flagsOk || {}).length;
const finals = () => Object.entries(S.units || {}).filter(([k, v]) => /\/final/.test(k) && v && (v.best || 0) >= 70).length;
export const ACHIEVEMENTS = [
  { id: 'first', name: 'First step', desc: 'Pass your first lesson', test: () => lessonsPassed() >= 1 },
  { id: 'ten', name: 'Ten down', desc: 'Pass 10 lessons', test: () => lessonsPassed() >= 10 },
  { id: 'fifty', name: 'Well read', desc: 'Pass 50 lessons', test: () => lessonsPassed() >= 50 },
  { id: 'hundred', name: 'Century', desc: 'Pass 100 lessons', test: () => lessonsPassed() >= 100 },
  { id: 'streak7', name: 'One good week', desc: 'Reach a 7-day streak', test: () => Math.max(streak(), bestStreak()) >= 7 },
  { id: 'streak30', name: 'Habit formed', desc: 'Reach a 30-day streak', test: () => Math.max(streak(), bestStreak()) >= 30 },
  { id: 'streak100', name: 'Unstoppable', desc: 'Reach a 100-day streak', test: () => Math.max(streak(), bestStreak()) >= 100 },
  { id: 'right100', name: 'Sharp', desc: 'Answer 100 questions correctly', test: () => correct() >= 100 },
  { id: 'right1000', name: 'Encyclopedic', desc: 'Answer 1,000 questions correctly', test: () => correct() >= 1000 },
  { id: 'kept10', name: 'It stuck', desc: 'Remember 10 things after a month or more', test: () => ((S.prof || {}).r30 || {}).ok >= 10 },
  { id: 'kept100', name: 'Long memory', desc: 'Remember 100 things after a month or more', test: () => ((S.prof || {}).r30 || {}).ok >= 100 },
  { id: 'explain10', name: 'In your own words', desc: 'Explain 10 ideas well', test: () => (((S.prof || {}).type || {}).explain || {}).ok >= 10 },
  { id: 'flags25', name: 'Flag spotter', desc: 'Recognise 25 flags', test: () => flags() >= 25 },
  { id: 'flags100', name: 'Vexillologist', desc: 'Recognise 100 flags', test: () => flags() >= 100 },
  { id: 'flagsall', name: 'Every flag', desc: 'Recognise all 197 flags', test: () => flags() >= 197 },
  { id: 'final', name: 'Boss beaten', desc: 'Pass a level final', test: () => finals() >= 1 },
  { id: 'quiz7', name: 'Quick on the draw', desc: 'Finish the daily quiz 7 times', test: () => Object.keys(S.quick || {}).length >= 7 },
  { id: 'mistakes', name: 'Fixed it', desc: 'Clear a mistakes review', test: () => (S.fixed || 0) >= 1 },
  { id: 'xp1000', name: 'Rising star', desc: 'Earn 1,000 XP', test: () => X().total >= 1000 },
  { id: 'xp10000', name: 'Supernova', desc: 'Earn 10,000 XP', test: () => X().total >= 10000 },
];
export function checkAchievements() {
  S.ach = S.ach || {};
  const fresh = ACHIEVEMENTS.filter(a => !S.ach[a.id] && a.test());
  fresh.forEach((a, i) => { S.ach[a.id] = today(); setTimeout(() => toast('Achievement unlocked', `${a.name}: ${a.desc.toLowerCase()}.`, 'big'), 1300 + i * 1600); });
  if (fresh.length) save();
  return fresh;
}
export function achievementsHTML() {
  S.ach = S.ach || {};
  const got = ACHIEVEMENTS.filter(a => S.ach[a.id]).length;
  return `<p class="muted">${got} of ${ACHIEVEMENTS.length} earned</p><div class="achs">${ACHIEVEMENTS.map(a => `<div class="ach ${S.ach[a.id] ? 'got' : ''}"><span class="medal" aria-hidden="true">${bicon(a.id)}</span><div><b>${esc(a.name)}</b><span class="muted">${esc(a.desc)}${S.ach[a.id] ? ` · ${new Date(S.ach[a.id] + 'T12:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}` : ''}</span></div></div>`).join('')}</div>`;
}
export function levelHTML() {
  const L = xpLevel();
  return `<div class="xpline"><span><b>Level ${L.lv}</b> · ${L.rank}</span><span class="muted">${X().total.toLocaleString()} XP · ${xpToday()} today</span></div><div class="bar xp"><div style="width:${Math.round(L.into / L.need * 100)}%"></div></div>`;
}

// ---------- pop-ups ----------
export function toast(title, body, kind = '') {
  let box = document.getElementById('toasts');
  if (!box) { box = document.createElement('div'); box.id = 'toasts'; box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
  const el = document.createElement('div'); el.className = `toast ${kind}`;
  el.innerHTML = `<b>${esc(title)}</b>${body ? `<span>${esc(body)}</span>` : ''}`;
  box.appendChild(el); requestAnimationFrame(() => el.classList.add('in'));
  setTimeout(() => { el.classList.remove('in'); setTimeout(() => el.remove(), 400); }, kind === 'big' ? 4200 : kind === 'note' ? 3800 : 1800);
}
// In-page replacements for alert() and confirm(), which Claude's viewer blocks: a short note, and a yes/no box that returns a promise.
export const say = msg => toast(msg, '', 'note');
export function ask(msg, yes = 'Yes', no = 'Cancel') {
  return new Promise(done => {
    const back = document.createElement('div'); back.className = 'askback';
    back.innerHTML = `<div class="askbox" role="alertdialog" aria-modal="true" aria-labelledby="askmsg"><p id="askmsg">${esc(msg)}</p><div class="askbtns"><button class="btn ghost" data-v="0">${esc(no)}</button><button class="btn" data-v="1">${esc(yes)}</button></div></div>`;
    const prev = document.activeElement, end = v => { back.remove(); document.removeEventListener('keydown', key); if (prev && prev.focus) prev.focus(); done(v); };
    const key = e => { if (e.key === 'Escape') end(false); };
    back.addEventListener('click', e => { if (e.target === back) end(false); const b = e.target.closest('button[data-v]'); if (b) end(b.dataset.v === '1'); });
    document.addEventListener('keydown', key); document.body.appendChild(back); back.querySelector('button[data-v="1"]').focus();
  });
}
if (typeof window !== 'undefined') { window.say = say; window.ask = ask; }
