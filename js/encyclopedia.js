// The Encyclopedia: decks of players, positions, champions, leaders and more, learned by playing.
// Every entry has a level from 0 to 5. A right answer raises it, but past level 2 only when some days have gone by, so a full card means it stuck.
import { S, save, today, getJSON } from './core.js';
import { addXP, toast, say, checkAchievements } from './play.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => String(s).toLowerCase().replace(/ø/g, 'o').replace(/ł/g, 'l').replace(/đ/g, 'd').replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, ' and ').replace(/['’.]/g, '').replace(/[^a-z0-9]+/g, ' ').replace(/^the /, '').trim();
const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const dayNo = (d = today()) => Math.round(new Date(d + 'T12:00').getTime() / 864e5);
const GAP = [0, 1, 1, 4, 14, 45];
export const RANK = [[0, 'Rookie'], [8, 'Starter'], [22, 'Regular'], [42, 'All-Star'], [68, 'Hall of Famer'], [93, 'Encyclopedia']];

export const getDecks = () => getJSON('data/decks.json').catch(() => []);
const getDeck = async id => { const d = await getJSON(`data/deck-${id}.json`); if (!d._e) { d._e = entries(d); d._by = Object.fromEntries(d._e.map(e => [e.key, e])); } return d; };
// one flat list of things to know: every card, and every line of every list
const entries = d => [
  ...d.cards.map(c => ({ key: 'c|' + c.k + '|' + c.n, card: c, kind: c.k, t: c.t, ans: c.n, also: c.a || [] })),
  ...d.lists.flatMap(l => l.items.map(([k, v, al]) => ({ key: l.id + '|' + k, list: l, k, ans: v, also: al || [], t: 2 })))];
const K = did => { S.know = S.know || {}; return (S.know[did] = S.know[did] || {}); };
const lvl = (did, key) => (K(did)[key] || [0])[0];
const due = (did, key) => { const s = K(did)[key]; return !!s && s[0] > 0 && s[1] <= dayNo(); };
function mark(d, key, ok, pts = 1) {
  const k = K(d.id), s = k[key] || [0, 0], n = dayNo();
  if (ok) { if (s[0] < 2 || s[1] <= n) s[0] = Math.min(5, s[0] + 1); s[1] = n + GAP[s[0]]; } else { s[0] = Math.max(s[0] ? 1 : 0, s[0] - 2); s[1] = n; }
  k[key] = s;
  if (ok && pts) addXP(pts, d.title);
}
const pct = (d, es = d._e) => es.length ? 100 * es.reduce((t, e) => t + Math.min(4, lvl(d.id, e.key)), 0) / (4 * es.length) : 0;
const rankOf = p => RANK.reduce((r, x) => p >= x[0] ? x : r)[1];
const nextRank = p => RANK.find(x => x[0] > p);
const known = (d, es = d._e) => es.filter(e => lvl(d.id, e.key) >= 2).length;
const finish = () => { save(); checkAchievements(); };
// what to ask next: things due for review first, then new ones from famous to obscure, then anything
function pick(d, pool, n) {
  const dueE = shuffle(pool.filter(e => due(d.id, e.key))), fresh = shuffle(pool.filter(e => !lvl(d.id, e.key))).sort((a, b) => a.t - b.t), rest = shuffle(pool.filter(e => lvl(d.id, e.key) && !due(d.id, e.key)));
  const out = [...dueE.slice(0, Math.ceil(n * 0.6))]; for (const e of [...fresh, ...dueE, ...rest]) { if (out.length >= n) break; if (!out.includes(e)) out.push(e); }
  return shuffle(out);
}
function lev(a, b) { if (Math.abs(a.length - b.length) > 2) return 9; let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; }
const isRight = (typed, e) => { const t = norm(typed); return !!t && [e.ans, ...e.also].some(a => { const n = norm(a); return n === t || (n.length > 5 && t.length > 4 && lev(n, t) <= (n.length > 10 ? 2 : 1)); }); };

// ---------- pictures ----------
// each card has its own small constellation; its stars light up as the level rises
function stars(name, lv, cls = '') {
  let h = hash(name); const r = () => (h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) / 4294967296, pts = [0, 1, 2, 3, 4].map(i => [12 + i * 19 + r() * 8 - 4, 14 + r() * 26]);
  return `<svg class="estars ${cls}" viewBox="0 0 100 54" aria-hidden="true"><polyline points="${pts.map(p => p.map(x => x.toFixed(1)).join(',')).join(' ')}"/>${pts.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${i < lv ? 4 : 2.7}" class="${i < lv ? 'on' : ''}"/>`).join('')}</svg>`;
}
const FIELD = {
  hockey: ['0 0 60 100', '<rect x="1" y="1" width="58" height="98" rx="14"/><path d="M1 50H59" class="r"/><path d="M1 35H59M1 65H59" class="b"/><path d="M5 10H55M5 90H55" class="r"/><circle cx="30" cy="50" r="8" class="b"/><circle cx="16" cy="22" r="7" class="r"/><circle cx="44" cy="22" r="7" class="r"/><circle cx="16" cy="78" r="7" class="r"/><circle cx="44" cy="78" r="7" class="r"/>'],
  basketball: ['0 0 60 100', '<rect x="1" y="1" width="58" height="98"/><path d="M1 50H59"/><circle cx="30" cy="50" r="7"/><rect x="20" y="1" width="20" height="20"/><rect x="20" y="79" width="20" height="20"/><path d="M5 1V13A26 26 0 0 0 55 13V1M5 99V87A26 26 0 0 1 55 87V99"/>'],
  soccer: ['0 0 66 100', '<rect x="1" y="1" width="64" height="98"/><path d="M1 50H65"/><circle cx="33" cy="50" r="9"/><rect x="14" y="1" width="38" height="16"/><rect x="14" y="83" width="38" height="16"/><rect x="24" y="1" width="18" height="6"/><rect x="24" y="93" width="18" height="6"/>'],
  baseball: ['0 0 100 100', '<path d="M50 94L4 48A66 66 0 0 1 96 48Z"/><path d="M50 94L28 72L50 50L72 72Z"/><circle cx="50" cy="71" r="3"/><path d="M18 62A45 45 0 0 1 82 62"/>'],
  'american-football': ['0 0 100 100', '<rect x="1" y="1" width="98" height="98"/><path d="M1 20H99M1 35H99M1 65H99M1 80H99"/><path d="M1 50H99" class="b"/>'] };

// ---------- the hub ----------
const bar = (p, cls = '') => `<div class="ebar ${cls}" role="progressbar" aria-label="Known so far" aria-valuenow="${Math.round(p)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${Math.max(p > 0 ? 2 : 0, p).toFixed(1)}%"></i></div>`;
const deckPct = x => { const k = (S.know || {})[x.id] || {}; return x.n ? 100 * Object.values(k).reduce((t, s) => t + Math.min(4, s[0]), 0) / (4 * x.n) : 0; };
const deckDue = x => Object.values((S.know || {})[x.id] || {}).filter(s => s[0] > 0 && s[1] <= dayNo()).length;
async function hub(page) {
  const ds = await getDecks(), groups = [...new Set(ds.map(d => d.group))].sort((a, b) => (b === 'Sports') - (a === 'Sports')), total = ds.reduce((n, d) => n + d.n, 0);
  const lit = ds.reduce((n, d) => n + Object.values((S.know || {})[d.id] || {}).filter(s => s[0] >= 2).length, 0), M = (S.mystery || {})[today()];
  page('play', `<section class="ehero"><h1>Encyclopedia</h1><p>Play until you know it all: every player, position, champion and leader. ${total.toLocaleString()} things to know, and you know <b>${lit.toLocaleString()}</b>.</p>
    <a class="btn big light" href="#/know/mystery">${M ? 'See today\'s mystery' : 'Play today\'s mystery'}</a></section>
  ${groups.map(g => `<h2 class="sub">${esc(g)}</h2><div class="edecks">${ds.filter(d => d.group === g).map(d => { const p = deckPct(d), du = deckDue(d); return `<a class="edeck" style="--dk:${esc(d.accent)}" href="#/know/${esc(d.id)}">${stars(d.title, Math.round(p / 20), 'big')}<b>${esc(d.title)}</b><span>${d.kinds.slice(0, 2).map(k => `${k[2]} ${esc(k[1].toLowerCase())}`).join(', ')}, ${d.lists} lists</span>${bar(p)}<small>${rankOf(p)}${du ? ` · ${du} to refresh` : ''}</small></a>`; }).join('')}</div>`).join('')}`, 'wide');
}
const GAMES = [
  ['learn', 'Learn five', 'Meet five new names, then get tested on them.'],
  ['who', 'Who am I?', 'Five clues, hard to easy. The fewer you need, the more you score.'],
  ['blitz', 'Blitz', 'Sixty seconds. Streaks multiply your score.'],
  ['odd', 'Odd one out', 'Three have something in common. Find the one that does not.'],
  ['order', 'Put in order', 'Five events, earliest first.'],
  ['board', 'Position board', 'Tap where each position lines up.']];
const orderLists = d => d.lists.filter(l => l.ordered && uniq(l).length >= 8);
const uniq = l => l.items.filter(i => l.items.filter(j => j[1] === i[1]).length === 1 && !/^No /.test(i[1]));
const can = (d, g) => g === 'board' ? d.cards.filter(c => c.xy).length >= 4 : g === 'order' ? orderLists(d).length > 0 : g === 'odd' ? oddPool(d).length > 0 : true;
async function deckPage(d, page) {
  const p = pct(d), nx = nextRank(p), du = d._e.filter(e => due(d.id, e.key)).length, best = (S.kbest || {})[d.id] || {};
  const kinds = Object.entries(d.kinds).map(([k, l]) => [k, l, d._e.filter(e => e.kind === k)]).filter(x => x[2].length);
  page('play', `<div style="--dk:${esc(d.accent)}"><p class="eyebrow"><a href="#/know">Encyclopedia</a></p>
  <section class="ehead">${stars(d.title, Math.round(p / 20), 'big')}<div><h1>${esc(d.title)}</h1><p>${esc(d.blurb)}</p></div></section>
  <div class="erank"><b>${rankOf(p)}</b><span>${known(d)} of ${d._e.length} known</span></div>${bar(p, 'thick')}<p class="muted">${nx ? `About ${Math.max(1, Math.ceil((nx[0] - p) / 100 * d._e.length * 2))} more to learn before you reach ${nx[1]}.` : 'You know this whole subject.'}${d.course ? ` <a href="#/c/${esc(d.course)}">Open the course</a>` : ''}</p>
  ${du ? `<a class="btn big" href="#/know/${d.id}/refresh">Refresh ${Math.min(20, du)} before they fade</a>` : ''}
  <div class="egames">${GAMES.filter(g => can(d, g[0])).map(([g, n, w]) => `<a href="#/know/${d.id}/${g}"><b>${n}</b><span>${w}</span>${best[g] ? `<small>Best: ${best[g]}</small>` : ''}</a>`).join('')}</div>
  <h2 class="sub">Name them all</h2><p class="muted">Type a whole list against the clock. One answer can fill several gaps.</p>
  <div class="elists">${d.lists.map(l => { const es = d._e.filter(e => e.list === l), kn = known(d, es); return `<a href="#/know/${d.id}/list/${esc(l.id)}"><b>${esc(l.title)}</b>${bar(100 * kn / es.length)}<small>${kn} of ${es.length} known${best['list-' + l.id] ? ` · best ${best['list-' + l.id]}` : ''}</small></a>`; }).join('')}</div>
  <h2 class="sub">Your collection</h2><p class="muted">A card lights up star by star as you keep getting it right over days and weeks.</p>
  <div class="ekinds">${kinds.map(([k, l, es]) => `<a href="#/know/${d.id}/cards/${esc(k)}"><b>${esc(l)}</b>${bar(pct(d, es))}<small>${known(d, es)} of ${es.length} known</small></a>`).join('')}</div>
  <details class="esrc"><summary>Where the facts come from</summary><ul>${d.sources.map(s => `<li><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.t)}</a></li>`).join('')}</ul></details></div>`, 'wide');
}
// ---------- the collection ----------
const cardHTML = (d, c, open) => { const lv = lvl(d.id, 'c|' + c.k + '|' + c.n), f = Object.entries(c.f || {});
  return `<article class="ecard ${open ? 'open' : ''} t${c.t}">${stars(c.n, lv)}<h3>${esc(c.n)}</h3>${f.length ? `<dl>${f.map(([k, v]) => `<div><dt>${esc(d.fields[k] || k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}<p class="ewhy">${esc(c.w)}</p>${open ? `<ul>${[...c.c].reverse().map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</article>`; };
function cardsPage(d, kind, page) {
  const cs = d.cards.filter(c => c.k === kind); let q = '', f = 'all';
  page('play', `<div style="--dk:${esc(d.accent)}"><p class="eyebrow"><a href="#/know">Encyclopedia</a> · <a href="#/know/${d.id}">${esc(d.title)}</a></p><h1>${esc(d.kinds[kind] || 'Cards')}</h1>
  <input class="search" id="eq" placeholder="Search by name, team, place or fact" aria-label="Search"><div class="chips" id="ef">${[['all', 'All'], ['known', 'Known'], ['new', 'Not yet']].map(([v, l]) => `<button class="chip ${v === 'all' ? 'on' : ''}" data-v="${v}">${l}</button>`).join('')}</div><p class="muted" id="en"></p><div class="ealbum" id="ea"></div></div>`, 'wide');
  const draw = () => { const n = norm(q), xs = cs.filter(c => (!n || norm([c.n, ...(c.a || []), ...Object.values(c.f || {}), c.w, ...c.c].join(' ')).includes(n)) && (f === 'all' || (lvl(d.id, 'c|' + c.k + '|' + c.n) >= 2) === (f === 'known')));
    document.getElementById('en').textContent = `${xs.length} of ${cs.length}`;
    document.getElementById('ea').innerHTML = xs.map(c => { const lv = lvl(d.id, 'c|' + c.k + '|' + c.n); return `<button class="emini ${lv >= 2 ? 'lit' : ''}" data-n="${esc(c.n)}">${stars(c.n, lv)}<b>${esc(c.n)}</b><span>${esc(Object.values(c.f || {}).slice(0, 2).join(' · '))}</span></button>`; }).join('') || '<p class="muted">Nothing matches that search.</p>'; };
  document.getElementById('eq').oninput = e => { q = e.target.value; draw(); };
  document.getElementById('ef').onclick = e => { const b = e.target.closest('button'); if (!b) return; f = b.dataset.v; document.querySelectorAll('#ef .chip').forEach(x => x.classList.toggle('on', x === b)); draw(); };
  document.getElementById('ea').onclick = e => { const b = e.target.closest('.emini'); if (b) sheet(cardHTML(d, cs.find(c => c.n === b.dataset.n), true), b); };
  draw();
}
function sheet(html, from) {
  const w = document.createElement('div'); w.className = 'esheet'; w.innerHTML = `<div role="dialog" aria-modal="true" aria-label="Card">${html}<button class="btn">Close</button></div>`;
  const end = () => { w.remove(); removeEventListener('keydown', key); if (from) from.focus(); }, key = e => { if (e.key === 'Escape') end(); };
  w.onclick = e => { if (e.target === w || e.target.closest('.btn')) end(); }; addEventListener('keydown', key); document.body.appendChild(w); w.querySelector('.btn').focus();
}

// ---------- games ----------
addEventListener('keydown', ev => { if (/^[1-9]$/.test(ev.key) && !/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName)) { const b = document.querySelectorAll('.egame .eopts button')[+ev.key - 1]; if (b && !b.disabled) b.click(); } });
let LIVE = 0;                                                     // leaving the page stops timers of the old game
const frame = (d, title, page, inner = '') => { page('play', `<div class="egame" style="--dk:${esc(d.accent)}"><div class="etop"><a href="#/know/${d.id}" aria-label="Leave the game">${esc(d.title)}</a><b>${title}</b><span id="es"></span></div><div id="eg" aria-live="polite">${inner}</div></div>`); return document.getElementById('eg'); };
const status = t => { const e = document.getElementById('es'); if (e) e.textContent = t; };
function saveBest(d, g, n) { S.kbest = S.kbest || {}; const b = S.kbest[d.id] = S.kbest[d.id] || {}; const rec = n > (b[g] || 0); if (rec) b[g] = n; finish(); return rec; }
function over(el, d, g, title, line, seen, again) {
  const rows = seen.filter((x, i) => seen.findIndex(y => y.e.key === x.e.key) === i);
  el.innerHTML = `<section class="eover"><h2>${title}</h2><p class="lead">${line}</p><div class="actions"><button class="btn big" id="eagain">Play again</button><a class="btn big ghost" href="#/know/${d.id}">Done</a></div>
  ${rows.length ? `<ul class="erecap">${rows.map(x => `<li class="${x.ok ? 'ok' : 'no'}"><span>${x.e.card ? esc(x.e.card.w) : esc(x.e.list.q.replace('{k}', x.e.k))}</span><b>${esc(x.e.ans)}</b></li>`).join('')}</ul>` : ''}</section>`;
  document.getElementById('eagain').onclick = again; document.getElementById('eagain').focus();
}
const optsHTML = os => `<div class="eopts">${os.map((o, i) => `<button data-i="${i}"><kbd>${i + 1}</kbd>${esc(o)}</button>`).join('')}</div>`;
const reveal = (el, os, right, chose) => el.querySelectorAll('.eopts button').forEach((b, i) => { b.disabled = true; if (os[i] === right) b.classList.add('good'); else if (i === chose) b.classList.add('bad'); });

// Who am I? Suggestions appear while typing, so spelling is never the hard part.
function whoRound(d, el, e, done) {
  let n = 1, over_ = false; const c = e.card, names = d.cards.filter(x => x.k === c.k).map(x => x.n);
  const draw = msg => {
    el.innerHTML = `<p class="epts">${over_ ? '' : `Worth <b>${Math.max(1, 6 - n)}</b> point${n >= 5 ? '' : 's'}`}</p><h2 class="eask">${{ team: 'Which team?', term: 'What is it?', position: 'Which position?', place: 'Which place?', event: 'Which event?', element: 'Which element?', invention: 'What was invented?', idea: 'Which idea?', work: 'Which work?' }[c.k] || 'Who am I?'}</h2><ol class="eclues">${c.c.slice(0, n).map((x, i) => `<li class="${i === n - 1 ? 'new' : ''}">${esc(x)}</li>`).join('')}</ol>
    ${over_ ? '' : `<form class="eform"><input id="ei" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Type a name" aria-label="Your answer"><button class="btn">Guess</button><div class="esug" id="esug"></div></form><p class="emsg" role="status">${msg || ''}</p><button class="linkbtn" id="enext">${n < c.c.length ? 'Another clue' : 'I give up'}</button>`}`;
    if (over_) return; const inp = document.getElementById('ei'), sug = document.getElementById('esug'); if (matchMedia('(hover:hover)').matches) inp.focus();
    inp.oninput = () => { const t = norm(inp.value); sug.innerHTML = t.length < 2 ? '' : names.filter(x => norm(x).split(' ').some(w => w.startsWith(t)) || norm(x).startsWith(t)).slice(0, 6).map(x => `<button type="button">${esc(x)}</button>`).join(''); };
    sug.onclick = ev => { const b = ev.target.closest('button'); if (b) guess(b.textContent); };
    el.querySelector('form').onsubmit = ev => { ev.preventDefault(); if (inp.value.trim()) guess(inp.value); };
    document.getElementById('enext').onclick = () => n < c.c.length ? (n++, draw()) : end(false);
  };
  const guess = v => { if (isRight(v, e)) return end(true); if (n < c.c.length) { n++; draw(`Not ${esc(v)}. Here is another clue.`); } else end(false); };
  const end = ok => { over_ = true; const pts = ok ? Math.max(1, 6 - n) : 0; mark(d, e.key, ok && n >= 1, pts); save(); draw();
    el.insertAdjacentHTML('beforeend', `<p class="everdict ${ok ? 'ok' : 'no'}">${ok ? (n === 1 ? 'On the first clue! 5 points.' : `Got it. ${pts} point${pts > 1 ? 's' : ''}.`) : 'This one got away.'}</p>${cardHTML(d, c, false)}<button class="btn big" id="ego">Next</button>`); const b = document.getElementById('ego'); b.onclick = () => done(ok, pts, n); b.focus(); };
  draw();
}
const people = d => { const f = Object.keys(d.kinds)[0]; return d._e.filter(e => e.card && (e.kind === f || e.card.c.length === 5)); };
function who(d, page) { const el = frame(d, 'Who am I?', page), qs = pick(d, people(d), 5), seen = []; let i = 0, sc = 0;
  const step = () => { status(`${sc} points · ${Math.min(i + 1, 5)} of ${qs.length}`); if (i >= qs.length) { const r = saveBest(d, 'who', sc); return over(el, d, 'who', `${sc} of ${qs.length * 5} points`, r ? 'A new personal best.' : 'Fewer clues next time.', seen, () => who(d, page)); }
    whoRound(d, el, qs[i], (ok, p) => { seen.push({ e: qs[i], ok }); sc += p; i++; step(); }); }; step(); }

// a four-choice question about an entry
function question(d, e) {
  const bad = v => norm(v) === norm(e.ans) || e.also.some(a => norm(a) === norm(v));
  const make = (q, right, pool) => { const w = [], seen = new Set([norm(right)]); for (const v of pool) { if (w.length > 2) break; if (v && !seen.has(norm(v))) { seen.add(norm(v)); w.push(v); } } return w.length >= 2 ? { q, right, os: shuffle([right, ...w]) } : null; };
  if (e.list) { const it = e.list.items, i = it.findIndex(x => x[0] === e.k), near = shuffle(it.map((x, j) => [Math.abs(j - i), x[1]]).filter(x => x[0] && x[0] < 14)).map(x => x[1]); return make(e.list.q.replace('{k}', e.k), e.ans, [...near, ...shuffle(it.map(x => x[1]))].filter(v => !bad(v) && !/^No /.test(v))); }
  const c = e.card, same = d.cards.filter(x => x.k === c.k && x !== c), fs = shuffle(Object.keys(d.ask).filter(k => (c.f || {})[k]));
  if (fs.length && Math.random() < 0.55) { const k = fs[0], q = make(d.ask[k].replace('{n}', c.n), c.f[k], shuffle([...new Set(same.map(x => (x.f || {})[k]))])); if (q) return q; }
  const alike = shuffle(same).sort((a, b) => sim(b, c) - sim(a, c)), i = Math.random() < 0.5 ? c.c.length - 1 : c.c.length - 2;
  return make(c.c[i], c.n, alike.slice(0, 8).map(x => x.n));
}
const sim = (a, b) => Object.keys(b.f || {}).filter(k => (a.f || {})[k] === b.f[k]).length + (a.t === b.t ? 0.5 : 0);
function askRun(d, page, title, g, qs, { secs = 0, after, intro } = {}) {
  const me = ++LIVE, el = frame(d, title, page), seen = []; let i = 0, sc = 0, run = 0, top = 0, left = secs, busy = false, over_ = false;
  const end = () => { if (over_) return; over_ = true; clearInterval(tick); if (LIVE !== me) return; const right = seen.filter(x => x.ok).length;
    if (after) return after(el, right, seen); const r = saveBest(d, g, secs ? sc : right); over(el, d, g, secs ? `${sc} points` : `${right} of ${seen.length} right`, secs ? `${right} right, best streak ${top}.${r ? ' A new personal best.' : ''}` : right === seen.length ? 'Every one of them.' : 'The ones you missed will come back soon.', seen, () => route([d.id, g], page)); };
  const step = () => { if (LIVE !== me || over_) return; busy = false; let q = null; while (i < qs.length && !(q = question(d, qs[i]))) i++; if (!q) return end(); const e = qs[i];
    status(secs ? `${left}s · ${sc}` : `${i + 1} of ${qs.length}`);
    el.innerHTML = `${secs ? `<div class="etime"><i style="width:${left / secs * 100}%"></i></div><p class="epts">${run > 2 ? `<b>${run} in a row</b>, points ×${Math.min(4, 1 + Math.floor(run / 3))}` : '&nbsp;'}</p>` : ''}<h2 class="eask lng">${esc(q.q)}</h2>${optsHTML(q.os)}`;
    choose = n => { if (busy || n >= q.os.length) return; busy = true; const ok = q.os[n] === q.right; reveal(el, q.os, q.right, n); mark(d, e.key, ok, 1); seen.push({ e, ok }); run = ok ? run + 1 : 0; top = Math.max(top, run); if (ok) sc += 10 * Math.min(4, 1 + Math.floor(run / 3)); i++;
      if (!ok && !secs) { el.insertAdjacentHTML('beforeend', `${e.card ? cardHTML(d, e.card, false) : ''}<button class="btn big" id="ego">Next</button>`); const b = document.getElementById('ego'); b.onclick = step; b.focus(); } else setTimeout(step, ok ? (secs ? 260 : 600) : 1100); }; };
  let choose = () => {};
  el.onclick = ev => { const b = ev.target.closest('.eopts button'); if (b) choose(+b.dataset.i); };
  const tick = secs ? setInterval(() => { if (LIVE !== me) { clearInterval(tick); return; } left--; const t = el.querySelector('.etime i'); if (t) t.style.width = left / secs * 100 + '%'; status(`${left}s · ${sc}`); if (left <= 0) end(); }, 1000) : 0;
  step();
}
function learn(d, page) {
  const me = ++LIVE, fresh = shuffle(d._e.filter(e => e.card && !lvl(d.id, e.key))).sort((a, b) => a.t - b.t).slice(0, 5), es = fresh.length ? fresh : pick(d, d._e.filter(e => e.card), 5), el = frame(d, 'Learn five', page); let i = 0;
  const step = () => { if (LIVE !== me) return; if (i >= es.length) return askRun(d, page, 'Now, do you know them?', 'learn', shuffle([...es, ...es])); status(`${i + 1} of ${es.length}`); el.innerHTML = `${cardHTML(d, es[i].card, true)}<button class="btn big" id="ego">${i < es.length - 1 ? 'Next card' : 'Test me'}</button>`; const b = document.getElementById('ego'); b.onclick = () => { i++; step(); }; b.focus(); scrollTo(0, 0); };
  step();
}
// Odd one out: three cards share a field value and one does not
function oddPool(d) { const out = []; for (const k of Object.keys(d.fields)) { const g = {}; d.cards.forEach(c => { const v = (c.f || {})[k]; if (v && c.t < 3) (g[c.k + '|' + v] = g[c.k + '|' + v] || []).push(c); }); Object.entries(g).forEach(([v, cs]) => { if (cs.length >= 3 && d.cards.filter(c => c.k === cs[0].k && (c.f || {})[k] && c.f[k] !== cs[0].f[k]).length >= 5) out.push({ k, v: cs[0].f[k], cs }); }); } return out; }
function odd(d, page) {
  const me = ++LIVE, el = frame(d, 'Odd one out', page), pool = oddPool(d), seen = []; let i = 0, sc = 0;
  const step = () => { if (LIVE !== me) return; status(`${sc} right · ${Math.min(8, i + 1)} of 8`); if (i >= 8) { const r = saveBest(d, 'odd', sc); return over(el, d, 'odd', `${sc} of 8`, r ? 'A new personal best.' : 'Watch the details.', seen, () => odd(d, page)); }
    const g = pool[Math.floor(Math.random() * pool.length)], three = shuffle(g.cs).slice(0, 3), others = d.cards.filter(c => c.k === three[0].k && c.t < 3 && (c.f || {})[g.k] && c.f[g.k] !== g.v), x = shuffle(others).sort((a, b) => sim(b, three[0]) - sim(a, three[0]))[Math.floor(Math.random() * Math.min(5, others.length))]; if (!x) { i++; return step(); }
    const cs = shuffle([...three, x]), os = cs.map(c => c.n); el.innerHTML = `<h2 class="eask">Which one does not belong?</h2>${optsHTML(os)}`;
    el.onclick = ev => { const b = ev.target.closest('.eopts button'); if (!b || b.disabled) return; const n = +b.dataset.i, ok = os[n] === x.n; el.onclick = null; reveal(el, os, x.n, n); if (ok) sc++; const e = d._by['c|' + x.k + '|' + x.n]; mark(d, e.key, ok, 2); seen.push({ e, ok }); save(); i++;
      el.insertAdjacentHTML('beforeend', `<p class="everdict ${ok ? 'ok' : 'no'}">${esc(d.fields[g.k])}: the other three are ${esc(g.v)}. ${esc(x.n)}: ${esc(x.f[g.k])}.</p><button class="btn big" id="ego">Next</button>`); const go = document.getElementById('ego'); go.onclick = step; go.focus(); }; }; step();
}
const sortKey = (l, k) => { const m = String(k).match(/-?\d{1,4}/); return m ? +m[0] : l.items.findIndex(i => i[0] === k); };
function order(d, page) {
  const me = ++LIVE, el = frame(d, 'Put in order', page); let r = 0, sc = 0; const seen = [];
  const step = () => { if (LIVE !== me) return; status(`${sc} points · ${Math.min(4, r + 1)} of 4`); if (r >= 4) { const b = saveBest(d, 'order', sc); return over(el, d, 'order', `${sc} of 20`, b ? 'A new personal best.' : 'Getting closer.', seen, () => order(d, page)); }
    const ls = orderLists(d), l = ls[Math.floor(Math.random() * ls.length)], xs = shuffle(uniq(l)).slice(0, 5), right = [...xs].sort((a, b) => sortKey(l, a[0]) - sortKey(l, b[0])); let got = [];
    const draw = done => { el.innerHTML = `<h2 class="eask">${esc(l.title)}: tap them in order, ${/^(19|20|1[0-8])\d\d/.test(xs[0][0]) ? 'earliest first' : 'first to last'}</h2><ol class="eslots">${[0, 1, 2, 3, 4].map(i => { const g = got[i], ok = done && g === right[i]; return `<li class="${g ? 'full' : ''} ${done ? (ok ? 'ok' : 'no') : ''}">${done ? `<b>${esc(right[i][0])}</b> ${esc(right[i][1])}${ok ? '' : ` <s>${esc(g[1])}</s>`}` : g ? esc(g[1]) : ''}</li>`; }).join('')}</ol>${done ? '<button class="btn big" id="ego">Next</button>' : `<div class="eopts">${xs.map((x, i) => `<button data-i="${i}" ${got.includes(x) ? 'disabled' : ''}>${esc(x[1])}</button>`).join('')}</div>${got.length ? '<button class="linkbtn" id="eundo">Undo</button>' : ''}`}`;
      if (done) { const b = document.getElementById('ego'); b.onclick = () => { r++; step(); }; b.focus(); return; }
      const u = document.getElementById('eundo'); if (u) u.onclick = () => { got.pop(); draw(); };
      el.onclick = ev => { const b = ev.target.closest('.eopts button'); if (!b) return; got.push(xs[+b.dataset.i]); if (got.length === 5) { el.onclick = null; got.forEach((g, i) => { const ok = g === right[i], e = d._by[l.id + '|' + right[i][0]]; if (ok) sc++; mark(d, e.key, ok, 1); seen.push({ e, ok }); }); save(); draw(true); status(`${sc} points · ${r + 1} of 4`); } else draw(); }; };
    draw(); }; step();
}
function board(d, page) {
  const me = ++LIVE, el = frame(d, 'Position board', page), [vb, art] = FIELD[d.id] || ['0 0 100 100', '<rect x="1" y="1" width="98" height="98"/>'], [, , W, H] = vb.split(' ').map(Number), cs = d.cards.filter(c => c.xy), qs = shuffle(cs), found = new Set(), seen = []; let i = 0, sc = 0, miss = 0;
  const draw = msg => { status(`${sc} of ${qs.length}`); const c = qs[i]; el.innerHTML = `<h2 class="eask">${c ? `Where does the ${esc(c.n.toLowerCase())} line up?` : ''}</h2><p class="emsg" role="status">${msg || '&nbsp;'}</p><svg class="eboard" viewBox="${vb}" role="group" aria-label="Playing area">${art}${cs.map((x, j) => { const px = x.xy[0] / 100 * W, py = (100 - x.xy[1]) / 100 * H, f = found.has(x); return `<g class="spot ${f ? 'found' : ''}" data-j="${j}" tabindex="${f ? -1 : 0}" role="button" aria-label="${f ? esc(x.n) : 'Spot ' + (j + 1)}"><circle cx="${px}" cy="${py}" r="7" class="hit"/><circle cx="${px}" cy="${py}" r="3.4"/>${f ? `<text x="${Math.min(W - 9, Math.max(9, px))}" y="${py + 7.4}">${esc(x.n)}</text>` : ''}</g>`; }).join('')}</svg>`; };
  const tap = t => { const g = t.closest && t.closest('.spot'); if (!g || LIVE !== me) return; const c = qs[i], x = cs[+g.dataset.j]; if (found.has(x)) return; const e = d._by['c|' + c.k + '|' + c.n];
    if (x === c) { found.add(c); if (!miss) sc++; mark(d, e.key, !miss, 2); seen.push({ e, ok: !miss }); miss = 0; i++; if (i >= qs.length) { const r = saveBest(d, 'board', sc); draw('That is everyone in place.'); return setTimeout(() => LIVE === me && over(el, d, 'board', `${sc} of ${qs.length} first try`, r ? 'A new personal best.' : 'Everyone is in position.', seen, () => board(d, page)), 1400); } draw(esc(c.w)); }
    else { miss++; draw(miss > 1 ? `Not there. Clue: ${esc(c.c[c.c.length - 1])}` : 'Not there. Try again.'); } };
  el.onclick = ev => tap(ev.target); el.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); tap(ev.target); } }; draw();
}
// Name them all: one typed answer fills every gap it fits
function listGame(d, id, page) {
  const l = d.lists.find(x => x.id === id); if (!l) return deckPage(d, page);
  const me = ++LIVE, es = d._e.filter(e => e.list === l && !/^No /.test(e.ans)), secs = Math.min(1200, Math.max(120, new Set(es.map(e => e.ans)).size * 9)), got = new Set(); let left = secs, on = false, done = false;
  const el = frame(d, esc(l.title), page, `<p class="lead">${esc(l.q.replace(' in {k}', '').replace('{k}', 'each one'))} Fill all ${es.length}. You have ${Math.round(secs / 60)} minutes, starting with your first answer.</p><form class="eform sticky"><input id="ei" autocomplete="off" spellcheck="false" placeholder="Type an answer" aria-label="Type an answer"><button type="button" class="btn ghost" id="egive">Finish</button></form><p class="emsg" id="em" role="status">&nbsp;</p><ol class="egrid">${l.items.map(([k, v]) => /^No /.test(v) ? `<li class="none"><b>${esc(k)}</b><span>${esc(v)}</span></li>` : `<li data-k="${esc(k)}"><b>${esc(k)}</b><span></span></li>`).join('')}</ol>`);
  const cell = k => el.querySelector(`li[data-k="${CSS.escape(k)}"]`), inp = document.getElementById('ei'), st = () => status(`${got.size} of ${es.length} · ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`);
  const end = () => { if (done) return; done = true; clearInterval(tick); es.forEach(e => { const ok = got.has(e.key); mark(d, e.key, ok, ok ? 1 : 0); if (!ok) { const c = cell(e.k); c.classList.add('no'); c.lastElementChild.textContent = e.ans; } }); const r = saveBest(d, 'list-' + l.id, got.size);
    el.querySelector('form').outerHTML = `<div class="actions"><button class="btn big" id="eagain">Play again</button><a class="btn big ghost" href="#/know/${d.id}">Done</a></div>`; el.querySelector('.lead').textContent = got.size === es.length ? 'All of them. That is encyclopedic.' : `You named ${got.size} of ${es.length}.${r ? ' A new personal best.' : ''} The rest are filled in below.`; document.getElementById('em').textContent = ''; document.getElementById('eagain').onclick = () => listGame(d, id, page); if (got.size === es.length) toast('Complete', `${l.title}: every one.`, 'big'); };
  const tick = setInterval(() => { if (LIVE !== me) return clearInterval(tick); if (on && !done) { left--; st(); if (left <= 0) end(); } }, 1000);
  const tryIt = fuzzy => { const t = norm(inp.value); if (t.length < 2) return; const hit = es.filter(e => !got.has(e.key) && (fuzzy ? isRight(inp.value, e) : [e.ans, ...e.also].some(a => norm(a) === t))); if (!hit.length) { if (fuzzy) document.getElementById('em').textContent = es.some(e => got.has(e.key) && isRight(inp.value, e)) ? 'Already filled in.' : `${inp.value} is not one of the gaps left.`; return; }
    on = true; hit.forEach(e => { got.add(e.key); const c = cell(e.k); c.classList.add('ok'); c.lastElementChild.textContent = e.ans; }); document.getElementById('em').textContent = `${hit[0].ans}${hit.length > 1 ? `, ${hit.length} times` : ''}.`; inp.value = ''; st(); if (got.size === es.length) end(); };
  inp.oninput = () => tryIt(false); el.querySelector('form').onsubmit = ev => { ev.preventDefault(); tryIt(true); }; document.getElementById('egive').onclick = end; st(); inp.focus({ preventScroll: true });
}
// ---------- the daily mystery: the same card for everyone, one try a day ----------
async function mysteryOf(day) { const ds = await getDecks(); if (!ds.length) return null; const sp = ds.filter(d => d.group === 'Sports'), n = dayNo(day), pool = n % 2 && sp.length ? sp : ds, d = await getDeck(pool[hash('d' + day) % pool.length].id), f = Object.keys(d.kinds)[0], cs = d._e.filter(e => e.card && e.kind === f && e.t < 3); return { d, e: cs[hash('c' + day) % cs.length] }; }
async function mystery(page) {
  const m = await mysteryOf(today()); if (!m) return hub(page); const { d, e } = m, M = S.mystery = S.mystery || {}, was = M[today()];
  const share = r => { const t = `Supernova mystery, ${today()}: ${r.ok ? `got it on clue ${r.n} of 5` : 'it beat me today'} (${d.title})`; return `<button class="btn ghost" id="eshare" data-t="${esc(t)}">Copy my result</button>`; };
  const last = [0, 1, 2, 3, 4, 5, 6].map(i => { const x = new Date(Date.now() - i * 864e5).toLocaleDateString('en-CA'); return M[x]; }), run = last.findIndex(x => !(x && x.ok));
  const doneView = r => { const el = document.getElementById('eg'); el.innerHTML = `<section class="eover"><h2>${r.ok ? `Solved on clue ${r.n}` : 'Not today'}</h2><p class="lead">${run > 1 ? `${run === -1 ? '7 or more' : run} days in a row. ` : ''}A new mystery comes tomorrow.</p>${cardHTML(d, e.card, true)}<div class="actions"><a class="btn big" href="#/know/${d.id}">Play ${esc(d.title)}</a>${share(r)}</div></section>`; document.getElementById('eshare').onclick = ev => { const t = ev.target.dataset.t; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => say('Copied.'), () => say(t)); }; };
  const el = frame(d, 'Today\'s mystery', page); if (was) return doneView(was);
  whoRound(d, el, e, (ok, p, n) => { M[today()] = { ok, n }; Object.keys(M).sort().slice(0, -60).forEach(k => delete M[k]); finish(); doneView(M[today()]); });
}
export async function mysteryCard() { const ds = await getDecks(); if (!ds.length) return ''; const m = (S.mystery || {})[today()], du = ds.reduce((n, d) => n + deckDue(d), 0);
  return `<a class="ecta" href="#/know${m ? '' : '/mystery'}">${stars(today(), m ? (m.ok ? 6 - m.n : 0) : 0, 'big')}<span><b>${m ? 'Play in the Encyclopedia' : 'Today\'s mystery'}</b><small>${m ? `${du ? `${du} names to refresh. ` : ''}${ds.length} decks, ${ds.reduce((n, d) => n + d.n, 0).toLocaleString()} things to know.` : 'Five clues. How few do you need?'}</small></span></a>`; }
export async function deckFor(cid) { return (await getDecks()).find(d => d.course === cid); }

async function route(p, page) {
  LIVE++;
  if (!p[0]) return hub(page);
  if (p[0] === 'mystery') return mystery(page);
  const d = await getDeck(p[0]); scrollTo(0, 0);
  if (p[1] === 'cards') return cardsPage(d, p[2], page);
  if (p[1] === 'list') return listGame(d, p[2], page);
  if (p[1] === 'learn') return learn(d, page);
  if (p[1] === 'who') return who(d, page);
  if (p[1] === 'blitz') return askRun(d, page, 'Blitz', 'blitz', pick(d, d._e.filter(e => !/^No /.test(e.ans)), 90), { secs: 60 });
  if (p[1] === 'refresh') return askRun(d, page, 'Refresh', 'refresh', shuffle(d._e.filter(e => due(d.id, e.key))).slice(0, 20));
  if (p[1] === 'odd') return odd(d, page);
  if (p[1] === 'order') return order(d, page);
  if (p[1] === 'board') return board(d, page);
  return deckPage(d, page);
}
export const encyclopedia = route;
export const stopGames = () => { LIVE++; document.querySelectorAll('.esheet').forEach(x => x.remove()); };
