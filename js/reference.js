import { say } from './play.js';
// World Religions reference: religions in depth, scripture lists drilled until complete, trees, timeline, figures, texts.
import { S, save, getRef, logToday } from './core.js';
import { esc, tree } from './visuals.js';

const back = '<p class="eyebrow"><a href="#/c/religions">World Religions</a> · <a href="#/ref">Reference</a></p>';
const tabs = act => `<nav class="tabs">${[['religions', 'Religions'], ['scripture', 'Scriptures in order'], ['trees', 'Denominations'], ['timeline', 'Timeline'], ['figures', 'Figures'], ['texts', 'Texts in context']].map(([k, l]) => `<a class="${k === act ? 'on' : ''}" href="#/ref/${k}">${l}</a>`).join('')}</nav>`;
const textCard = t => `<details class="card"><summary><b>${esc(t.n)}</b> <span class="muted">${esc(t.g)} · ${esc(t.d)}</span></summary><dl><dt>Written by</dt><dd>${esc(t.a)}</dd><dt>First audience and context</dt><dd>${esc(t.au)}</dd><dt>How it was meant to be read</dt><dd>${esc(t.r)}</dd><dt>What it contains</dt><dd>${esc(t.s)}</dd></dl></details>`;
const figList = fs => { const eras = {}; fs.forEach(f => (eras[f.era] = eras[f.era] || []).push(f)); return Object.entries(eras).map(([e, xs]) => `<h3>${esc(e)}</h3><div class="figs">${xs.map(f => `<div><b>${esc(f.n)}</b><span class="muted">${esc(f.d)} · ${esc(f.role)}</span><span>${esc(f.w)}</span></div>`).join('')}</div>`).join(''); };
const evList = evs => `<ol class="tl">${evs.slice().sort((a, b) => a.y - b.y).map(e => `<li><span class="y">${esc(e.l)}</span><div><b>${esc(e.n)}</b> <span class="muted">${esc(e.rel)}</span>${e.w ? `<p>${esc(e.w)}</p>` : ''}</div></li>`).join('')}</ol>`;
const relName = r => r.name.replace(/ \(.*\)/, '').replace(' Faith', '');

export async function refHub(page) { location.hash = '#/ref/religions'; }

export async function refPage(kind, arg, page) {
  const R = await getRef();
  if (kind === 'religions' && arg) return religion(R, arg, page);
  let body = '';
  if (kind === 'religions') body = `<div class="cards small">${R.religions.map(r => `<a class="ccard" href="#/ref/religions/${r.id}"><div class="cbody"><span class="muted">${esc(r.fam)}</span><h2>${esc(r.name)}</h2><p>${esc(r.summary)}</p><span class="muted">${esc(r.adherents)}</span></div></a>`).join('')}</div>`;
  if (kind === 'scripture') { const groups = {}; R.canons.forEach(c => (groups[c.rel] = groups[c.rel] || []).push(c));
    body = `<p class="lead">Learn each list in order. The drill keeps asking until every item is learned (two right answers in a row; a miss sends it back), then you recite the whole list.</p>` + Object.entries(groups).map(([g, cs]) => `<h2 class="sub">${esc(g)}</h2><div class="rows">${cs.map(c => { const p = prog(c); return `<div class="row"><div><b>${esc(c.name)}</b><span class="muted">${p.total} items · ${p.complete ? 'Completed' : p.done + ' learned'}</span><div class="bar thin"><div style="width:${p.done / p.total * 100}%"></div></div></div><a class="btn ghost" href="#/drill/${c.id}">${p.complete ? 'Practise' : p.done ? 'Continue' : 'Start'}</a></div>`; }).join('')}</div>`).join(''); }
  if (kind === 'trees') body = Object.keys(R.denoms).map(k => `<h2 class="sub">${esc(k)}</h2>${tree(R, k)}`).join('');
  if (kind === 'timeline') { const eras = [[-9999, 0, 'Before 1 CE'], [0, 600, '1 to 600'], [600, 1500, '600 to 1500'], [1500, 1800, '1500 to 1800'], [1800, 9999, '1800 to today']];
    body = eras.map(([a, b, l]) => { const xs = R.events.filter(e => e.y >= a && e.y < b); return xs.length ? `<h2 class="sub">${l}</h2>${evList(xs)}` : ''; }).join(''); }
  if (kind === 'figures') { const q = (arg || '').toLowerCase(); const fs = R.figures.filter(f => !q || (f.n + ' ' + f.rel + ' ' + f.role + ' ' + f.w).toLowerCase().includes(q));
    body = `<input class="search" placeholder="Search figures: a name, a religion, an event" value="${esc(arg || '')}" onkeydown="if(event.key==='Enter')location.hash='#/ref/figures/'+encodeURIComponent(this.value)"><p class="muted">${fs.length} figures</p>` + [...new Set(fs.map(f => f.rel))].map(r => `<h2 class="sub">${esc(r)}</h2>${figList(fs.filter(f => f.rel === r))}`).join(''); }
  if (kind === 'texts') { const B = R.bible; const bk = b => ({ n: b.n, g: `${b.sec} · ${b.g}`, d: b.d, a: b.a, au: b.au, r: b.r, s: b.s });
    body = `<p class="lead">Every text with its genre, author, first audience and how it was meant to be read. Context changes meaning: poetry is not history, an apocalypse is coded hope for a persecuted community, a letter answers one church's problems.</p>${R.texts.map(textCard).join('')}<h2 class="sub">Every book of the Bible</h2><h3>Old Testament</h3>${B.OT.map(b => textCard(bk(b))).join('')}<h3>New Testament</h3>${B.NT.map(b => textCard(bk(b))).join('')}<h3>Deuterocanonical books</h3>${B.DEUT.map(b => textCard(bk(b))).join('')}`; }
  page('courses', `${back}<h1>World Religions reference</h1>${tabs(kind)}${body}`);
}

function religion(R, id, page) {
  const r = R.religions.find(x => x.id === id); if (!r) { location.hash = '#/ref/religions'; return; }
  const nm = relName(r), canons = R.canons.filter(c => c.rel.includes(nm)), texts = R.texts.filter(t => t.rel.includes(nm)), figs = R.figures.filter(f => f.rel === nm), evs = R.events.filter(e => e.rel.includes(nm));
  const list = arr => `<div class="pairs">${arr.map(([t, x]) => `<div><b>${esc(t)}</b>${x ? `<span>${esc(x)}</span>` : ''}</div>`).join('')}</div>`;
  page('courses', `${back}<p class="muted">${esc(r.fam)}</p><h1>${esc(r.name)}</h1><p class="lead">${esc(r.summary)}</p>
  <div class="facts"><div><span>Founded</span>${esc(r.founded)}</div><div><span>Founder</span>${esc(r.founder)}</div><div><span>Where</span>${esc(r.place)}</div><div><span>Followers</span>${esc(r.adherents)}</div></div>
  <article class="reading">${r.sections.map(([t, x]) => `<h2>${esc(t)}</h2><p>${esc(x)}</p>`).join('')}
  <h2>Core beliefs</h2>${list(r.tenets)}<h2>Practice</h2>${list(r.practices)}<h2>Holy days</h2>${list(r.holidays)}<h2>Holy sites</h2>${list(r.sites)}</article>
  ${R.denoms[nm] ? `<h2 class="sub">Branches and how they split</h2>${tree(R, nm)}` : ''}
  ${canons.length ? `<h2 class="sub">Scripture lists to learn</h2><div class="rows">${canons.map(c => `<div class="row"><b>${esc(c.name)}</b><a class="btn ghost" href="#/drill/${c.id}">Drill</a></div>`).join('')}</div>` : ''}
  ${texts.length ? `<h2 class="sub">Texts</h2>${texts.map(textCard).join('')}` : ''}
  ${figs.length ? `<h2 class="sub">Key figures (${figs.length})</h2>${figList(figs)}` : ''}
  ${evs.length ? `<h2 class="sub">Timeline</h2>${evList(evs)}` : ''}`);
}

// ---------- drills: learn a list in order until complete ----------
const D = id => { S.drills[id] = S.drills[id] || { m: {} }; return S.drills[id]; };
function prog(c) { const p = D(c.id); const done = c.items.filter((_, i) => (p.m[i] || 0) >= 2).length; return { done, total: c.items.length, complete: !!p.done }; }
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let DQ = null, PAGE = null;
export async function drillPage(id, page) {
  PAGE = page; const R = await getRef(), c = R.canons.find(x => x.id === id); if (!c) { location.hash = '#/ref/scripture'; return; }
  DQ = { c, q: null, res: null, mode: 'drill', rc: null };
  renderDrill();
}
function target(c) {
  const p = D(c.id), N = c.items.length, un = [];
  for (let i = 0; i < N; i++) if ((p.m[i] || 0) < 2) un.push(i);
  if (!un.length) return null;
  const win = un.slice(0, 6); let i = win[Math.floor(Math.random() * win.length)];
  if (DQ.last === i && win.length > 1) i = win.find(x => x !== i);
  return i;
}
function makeQ(c, i) {
  const N = c.items.length, nm = k => c.items[k][0];
  const near = [i - 2, i - 1, i + 1, i + 2, i + 3, i - 3].filter(x => x >= 0 && x < N && x !== i);
  const opts = pool => { const o = [i]; shuffle(pool).forEach(x => { if (o.length < 4 && !o.includes(x)) o.push(x); }); while (o.length < Math.min(4, N)) { const r = Math.floor(Math.random() * N); if (!o.includes(r)) o.push(r); } return shuffle(o); };
  const kinds = i === 0 ? ['first'] : ['after', 'after', 'type']; if (i < N - 1) kinds.push('before'); if (N <= 40) kinds.push('num');
  const k = kinds[Math.floor(Math.random() * kinds.length)];
  if (k === 'first') return { k, i, p: 'What comes first?', o: opts([1, 2, 3, 4].filter(x => x < N)) };
  if (k === 'after') return { k, i, p: `What comes right after ${nm(i - 1)}?`, o: opts(near) };
  if (k === 'type') return { k, i, p: `Type what comes right after ${nm(i - 1)}.`, typed: true };
  if (k === 'before') return { k, i, p: `What comes right before ${nm(i + 1)}?`, o: opts(near.filter(x => x !== i + 1)) };
  return { k, i, p: `What number is ${nm(i)} in the list?`, o: shuffle([i, ...shuffle([i - 1, i + 1, i + 2, i - 2].filter(x => x >= 0 && x < N)).slice(0, 3)]), num: true };
}
function renderDrill() {
  const c = DQ.c, p = D(c.id), pr = prog(c), nm = k => c.items[k][0];
  const head = `<p class="eyebrow"><a href="#/c/religions">World Religions</a> · <a href="#/ref/scripture">Scriptures in order</a></p><h1>${esc(c.name)}</h1>${c.intro ? `<p class="muted">${esc(c.intro)}</p>` : ''}
  <div class="bar"><div style="width:${pr.done / pr.total * 100}%"></div></div><p class="muted">${pr.done} of ${pr.total} learned</p>
  <nav class="tabs"><a class="${DQ.mode === 'study' ? 'on' : ''}" href="javascript:SN.dmode('study')">Study the list</a><a class="${DQ.mode === 'drill' ? 'on' : ''}" href="javascript:SN.dmode('drill')">Drill until complete</a><a class="${DQ.mode === 'recite' ? 'on' : ''}" href="javascript:SN.dmode('recite')">Recite the whole list</a></nav>`;
  let body = '';
  if (DQ.mode === 'study') body = `<ol class="biglist">${c.items.map(([n, x], i) => `<li class="${(p.m[i] || 0) >= 2 ? 'ok' : ''}"><b>${esc(n)}</b>${x ? `<span class="muted">${esc(x)}</span>` : ''}</li>`).join('')}</ol>`;
  else if (DQ.mode === 'recite') {
    const R = DQ.rc, N = c.items.length;
    if (R.pos >= N) { p.rec = Date.now(); if (!R.err) { p.done = p.done || Date.now(); for (let i = 0; i < N; i++) p.m[i] = Math.max(p.m[i] || 0, 2); } save();
      body = `<div class="pass"><h2>${R.err ? `Recited, with ${R.err} slip${R.err > 1 ? 's' : ''}` : 'Perfect recital'}</h2><p>${R.err ? 'Drill the items you slipped on, then try again.' : `You can recite all ${N} in order.`}</p><button class="btn" onclick="SN.dmode('recite')">Recite again</button></div>`; }
    else { if (!R.chunk || R.chunk.end <= R.pos) { const end = Math.min(N, R.pos + 8), ids = []; for (let i = R.pos; i < Math.min(N, end + 2); i++) ids.push(i); R.chunk = { end, sh: shuffle(ids) }; }
      body = `<div class="qbox"><p class="muted">${R.pos} of ${N} recited</p><p class="q">${R.pos ? `After ${esc(nm(R.pos - 1))}, what comes next?` : 'What comes first?'}</p><div class="opts">${R.chunk.sh.filter(i => i >= R.pos).map(i => `<button class="opt" onclick="SN.rtap(${i})">${esc(nm(i))}</button>`).join('')}</div></div>`; }
  } else {
    if (!DQ.q) { const i = target(c); if (i == null) { p.done = p.done || Date.now(); save(); body = `<div class="pass"><h2>List complete</h2><p>Every item is learned. Lock it in by reciting the whole list.</p><button class="btn" onclick="SN.dmode('recite')">Recite the whole list</button></div>`; PAGE('courses', head + body); return; } DQ.q = makeQ(c, i); DQ.res = null; }
    const q = DQ.q, ctx = () => { let s = ''; for (let i = Math.max(0, q.i - 2); i <= Math.min(c.items.length - 1, q.i + 2); i++) s += `<span class="${i === q.i ? 'on' : ''}">${i + 1}. ${esc(nm(i))}</span>`; return `<div class="ctx">${s}</div>`; };
    body = `<div class="qbox"><p class="q">${esc(q.p)}</p>${q.typed ? `<input autocomplete="off" ${DQ.res ? 'disabled' : ''} placeholder="Type it" onkeydown="if(event.key==='Enter')SN.dtype(this.value)">` : `<div class="opts">${q.o.map(j => `<button class="opt ${DQ.res ? (j === q.i ? 'right' : DQ.pick === j ? 'wrong' : '') : ''}" ${DQ.res ? 'disabled' : ''} onclick="SN.dpick(${j})">${q.num ? 'Number ' + (j + 1) : esc(nm(j))}</button>`).join('')}</div>`}
    ${DQ.res ? `<div class="fb ${DQ.res.ok ? 'ok' : 'bad'}"><p><b>${DQ.res.ok ? 'Right.' : 'Not quite.'}</b> ${DQ.res.ok ? '' : 'Here is that stretch of the list:'}</p>${ctx()}${c.items[q.i][1] ? `<p class="muted">${esc(nm(q.i))}: ${esc(c.items[q.i][1])}</p>` : ''}<button class="btn" onclick="SN.dnext()">Next</button></div>` : ''}</div>`;
  }
  PAGE('courses', head + body);
  setTimeout(() => { const i = document.querySelector('.qbox input'); if (i) i.focus(); }, 40);
}
function danswer(ok) { const p = D(DQ.c.id), i = DQ.q.i; DQ.res = { ok }; if (ok) p.m[i] = (p.m[i] || 0) + 1; else { p.m[i] = 0; delete p.done; } logToday('drill'); save(); renderDrill(); }
export function drillAPI(SN) {
  SN.dmode = m => { DQ.mode = m; DQ.q = null; DQ.res = null; if (m === 'recite') DQ.rc = { pos: 0, err: 0, chunk: null }; renderDrill(); };
  SN.dpick = j => { if (DQ.res) return; DQ.pick = j; danswer(j === DQ.q.i); };
  SN.dtype = v => { if (DQ.res) return; const a = DQ.c.items[DQ.q.i][0].toLowerCase().replace(/[^a-z0-9]/g, ''), b = v.toLowerCase().replace(/[^a-z0-9]/g, ''); danswer(!!b && (a === b || a.replace(/\(.*?\)/g, '').startsWith(b) && b.length >= Math.min(5, a.length))); };
  SN.dnext = () => { DQ.last = DQ.q.i; DQ.q = null; DQ.res = null; renderDrill(); };
  SN.rtap = i => { const R = DQ.rc, p = D(DQ.c.id); if (i !== R.pos) { R.err++; p.m[R.pos] = 0; save(); say('Next is ' + DQ.c.items[R.pos][0]); } R.pos++; renderDrill(); };
}
