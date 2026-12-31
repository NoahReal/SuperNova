// Visuals: photos, the "how this connects" diagram, denomination trees and the course map. All SVG, drawn from data.
import { passed } from './core.js';
export const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Entrance plan for drawn pictures: A(html, start, type, style) marks every shape in html with how it should
// appear (data-a: line, pop, fade, text, type, gx, gy, slide, drop, rise, ring) and when (--dd, seconds). app.js
// readyDraw plays it once when the picture scrolls into view; nothing changes the finished drawing, and with reduced
// motion nothing plays at all. type may be one name or a map by tag ({ rect: 'gy', text: 'text' }); style adds custom
// properties such as --o (transform origin), --tx/--ty (start offset), --du (duration) or --ez (easing).
const ATYPE = { text: 'text', rect: 'pop', circle: 'pop', ellipse: 'pop', path: 'line', line: 'line', polygon: 'fade' };
export const A = (h, dd, t = {}, st = '') => String(h).replace(/<(rect|circle|ellipse|path|line|text|polygon)\b([^>]*?)(\/?)>/g, (m, tag, at, sl) => {
  let ty = typeof t === 'string' ? t : (t[tag] || t['*'] || ATYPE[tag]);
  if (/\stransform="/.test(at)) ty = 'fade';   // a CSS transform would replace the element's own (rotated text)
  const sty = `--dd:${Math.max(0, +dd).toFixed(2)}s${st ? ';' + st : ''}`;
  at = /\sstyle="/.test(at) ? at.replace(/\sstyle="/, ` style="${sty};`) : `${at} style="${sty}"`;
  return `<${tag} data-a="${ty}"${at}${sl}>`;
});

export function photo(v) {
  return `<figure class="photo"><img src="${esc(v.src)}" onerror="SN.unpack(this)" alt="${esc(v.alt)}" loading="lazy" width="${v.w || ''}" height="${v.h || ''}">
  <figcaption>${esc(v.alt)} <span class="credit">Photo: ${esc(v.credit)} · <a href="${esc(v.link)}" target="_blank" rel="noopener">source</a></span></figcaption></figure>`;
}

// wrap a title into lines of at most n characters
function wrap(t, n) { const w = String(t).split(' '), out = ['']; w.forEach(x => { if ((out[out.length - 1] + ' ' + x).trim().length > n) out.push(x); else out[out.length - 1] = (out[out.length - 1] + ' ' + x).trim(); }); return out.slice(0, 3); }

// Builds on -> this lesson -> leads to
export function links(course, lesson) {
  const byId = id => course.lessons.find(l => l.id === id);
  const L = lesson.pre.map(byId).filter(Boolean), R = lesson.leads.map(byId).filter(Boolean);
  const rows = Math.max(L.length, R.length, 1), H = Math.max(150, rows * 64 + 56), cy = H / 2 + 12;
  const box = (x, y, w, t, cls, href) => {
    const lines = wrap(t, Math.floor((w - 20) / 7.2)), h = 18 + lines.length * 17;
    return `<a href="${href || '#'}" class="lk ${cls}"><rect x="${x}" y="${y - h / 2}" width="${w}" height="${h}" rx="8"/>${lines.map((ln, i) => `<text x="${x + w / 2}" y="${y - h / 2 + 22 + i * 17}" text-anchor="middle">${esc(ln)}</text>`).join('')}</a>`;
  };
  const col = (arr, x, side) => arr.map((l, i) => { const y = 56 + (i + 0.5) * ((H - 56) / arr.length); return { l, y, x, side }; });
  const left = col(L, 16, 'l'), right = col(R, 484, 'r');
  const href = l => `#/c/${course.id}/${l.id}`;
  const lines = [...left.map(p => `<path d="M${196} ${p.y} C 220 ${p.y}, 226 ${cy}, 250 ${cy}"/>`), ...right.map(p => `<path d="M${430} ${cy} C 454 ${cy}, 460 ${p.y}, 484 ${p.y}"/>`)].join('');
  return `<figure class="diagram"><svg viewBox="0 0 680 ${H}" role="group" aria-label="How ${esc(lesson.title)} connects to other lessons">
  <text class="dhead" x="106" y="28" text-anchor="middle">${L.length ? 'Builds on' : 'Starting point'}</text><text class="dhead" x="340" y="28" text-anchor="middle">This lesson</text><text class="dhead" x="574" y="28" text-anchor="middle">${R.length ? 'Leads to' : 'End of this thread'}</text>
  <g class="lkl">${lines}</g>
  ${left.map(p => box(16, p.y, 180, p.l.title, passed(course.id, p.l.id) ? 'done' : '', href(p.l))).join('')}
  ${box(250, cy, 180, lesson.title, 'me', href(lesson))}
  ${right.map(p => box(484, p.y, 180, p.l.title, passed(course.id, p.l.id) ? 'done' : '', href(p.l))).join('')}
  </svg><figcaption>How this lesson connects. Earlier lessons it needs are on the left; what it sets up is on the right.</figcaption></figure>`;
}

// Denomination tree: when and why each branch split
export function tree(ref, rel) {
  const ns = ref.denoms[rel]; if (!ns) return '';
  const kids = {}; ns.forEach(n => { if (n.parent) (kids[n.parent] = kids[n.parent] || []).push(n); });
  const root = ns.find(n => !n.parent), pos = {}; let leaf = 0, maxd = 0;
  (function lay(n, d) { maxd = Math.max(maxd, d); const ch = kids[n.id] || []; if (!ch.length) { pos[n.id] = { x: d, y: leaf++ }; return; } ch.forEach(c => lay(c, d + 1)); const ys = ch.map(c => pos[c.id].y); pos[n.id] = { x: d, y: (Math.min(...ys) + Math.max(...ys)) / 2 }; })(root, 0);
  const W = 172, HH = 42, GX = 196, GY = 50, w = (maxd + 1) * GX + 8, h = leaf * GY + 8;
  const lines = ns.filter(n => n.parent).map(n => { const a = pos[n.parent], b = pos[n.id], x1 = a.x * GX + W + 4, y1 = a.y * GY + HH / 2 + 4, x2 = b.x * GX + 4, y2 = b.y * GY + HH / 2 + 4; return `<path d="M${x1},${y1} C${x1 + 12},${y1} ${x2 - 12},${y2} ${x2},${y2}"/>`; }).join('');
  const boxes = ns.map(n => { const p = pos[n.id], nm = n.name.length > 25 ? n.name.slice(0, 24) + '…' : n.name; return `<g class="tn" data-rel="${esc(rel)}" data-id="${esc(n.id)}" transform="translate(${p.x * GX + 4},${p.y * GY + 4})" tabindex="0"><rect width="${W}" height="${HH}" rx="7"/><text x="9" y="17" class="tn1">${esc(nm)}</text><text x="9" y="33" class="tn2">${esc(n.year)}</text></g>`; }).join('');
  return `<figure class="diagram tree"><div class="scrollx"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="group" aria-label="${esc(rel)} branches and when they split"><g class="lkl">${lines}</g>${boxes}</svg></div>
  <figcaption>${esc(rel)}: how the branches split. Tap a branch for when and why.</figcaption><div class="treedetail" aria-live="polite"></div></figure>`;
}
export function treeDetail(ref, rel, id) {
  const n = ref.denoms[rel].find(x => x.id === id), par = n.parent && ref.denoms[rel].find(x => x.id === n.parent);
  return `<b>${esc(n.name)}</b> <span class="muted">${esc(n.year)}${par ? ' · branched from ' + esc(par.name) : ''}</span><p><b>Why it split:</b> ${esc(n.why)}</p><p><b>What makes it distinct:</b> ${esc(n.distinct)}</p>${n.size ? `<p class="muted">Size today: ${esc(n.size)}</p>` : ''}`;
}

// Course map: one column per unit, one dot per lesson; passed lessons are filled
export function courseMap(course) {
  const units = course.units, colW = Math.max(120, Math.floor(660 / units.length));
  const maxN = Math.max(...units.map(u => course.lessons.filter(l => l.unit === u.id).length));
  const H = 70 + maxN * 34, pos = {};
  units.forEach((u, ui) => course.lessons.filter(l => l.unit === u.id).forEach((l, li) => { pos[l.id] = { x: 10 + ui * colW + colW / 2, y: 70 + li * 34 }; }));
  const W = 20 + units.length * colW;
  const edges = course.lessons.flatMap(l => l.pre.filter(p => pos[p]).map(p => { const a = pos[p], b = pos[l.id]; return `<path class="${passed(course.id, p) && passed(course.id, l.id) ? 'on' : ''}" d="M${a.x},${a.y} C${(a.x + b.x) / 2},${a.y} ${(a.x + b.x) / 2},${b.y} ${b.x},${b.y}"/>`; })).join('');
  const heads = units.map((u, ui) => wrap(u.title, Math.floor(colW / 7.5)).map((ln, i) => `<text class="mh" x="${10 + ui * colW + colW / 2}" y="${20 + i * 15}" text-anchor="middle">${esc(ln)}</text>`).join('')).join('');
  const dots = course.lessons.map(l => { const p = pos[l.id], d = passed(course.id, l.id); return `<a href="#/c/${course.id}/${l.id}"><circle class="${d ? 'done' : ''}" cx="${p.x}" cy="${p.y}" r="9"><title>${esc(l.title)}${d ? ' (understood)' : ''}</title></circle></a>`; }).join('');
  return `<figure class="diagram"><div class="scrollx"><svg viewBox="0 0 ${W} ${H}" width="${W}" role="group" aria-label="Course map">${heads}<g class="mapl">${edges}</g>${dots}</svg></div><figcaption>Each dot is a lesson; filled dots are lessons you have passed. Lines show which lessons build on which.</figcaption></figure>`;
}

// Concept map: the lesson in the middle, the ideas it covers around it
export function cmap(arg, title) {
  const ts = String(arg || '').split(';').map(s => s.trim()).filter(Boolean).slice(0, 8);
  if (!ts.length) return '';
  const W = 680, H = ts.length > 4 ? 340 : 260, cx = W / 2, cy = H / 2, rx = 250, ry = H / 2 - 44;
  const node = (x, y, t, cls, w = 150, dd = 0) => {
    const lines = wrap(t, Math.floor((w - 16) / 7.2)), h = 14 + lines.length * 17;
    const r = c => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="8"${c}/>`;
    return `<g class="${cls}">${A(r(' class="pulse"'), dd + 0.15, 'ring')}${A(r(''), dd)}${A(lines.map((ln, i) => `<text x="${x}" y="${y - h / 2 + 19 + i * 17}" text-anchor="middle">${esc(ln)}</text>`).join(''), dd + 0.06)}</g>`;
  };
  const pts = ts.map((t, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / ts.length; return { t, x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a) }; });
  return `<figure class="diagram cmap"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="What this lesson covers: ${esc(ts.join(', '))}">
  <g class="lkl">${pts.map((p, i) => A(`<path d="M${cx} ${cy} L${p.x} ${p.y}"/>`, 0.25 + i * 0.12, 'line', '--du:.45s')).join('')}</g>
  ${pts.map((p, i) => node(p.x, p.y, p.t, 'lk', 150, 0.5 + i * 0.12)).join('')}${node(cx, cy, title, 'lk me', 180)}
  </svg><ul class="cmlist"><li class="me">${esc(title)}</li>${ts.map(t => `<li>${esc(t)}</li>`).join('')}</ul><figcaption>What this lesson covers. Each idea around the edge has its own paragraph below and its own question in the check.</figcaption></figure>`;
}

// World map: the countries a lesson names, shaded, framed to fit them
let WORLD = null;
export const worldNow = () => WORLD;
export async function getWorld() { if (!WORLD) WORLD = await fetch('data/world.json').then(r => r.json()); return WORLD; }
export function worldMap(world, arg, quiz = false) {
  const names = String(arg || '').split(';').map(s => s.trim()).filter(n => world[n]);
  if (!names.length) return '';
  let [x0, y0, x1, y1] = [180, 90, -180, -90];
  const box = v => v.m; // the country's main landmass, in map units (x = longitude, y = -latitude)
  names.forEach(n => { const b = box(world[n]); x0 = Math.min(x0, b[0]); y0 = Math.min(y0, b[1]); x1 = Math.max(x1, b[2]); y1 = Math.max(y1, b[3]); });
  let w = Math.max(x1 - x0, 24), h = Math.max(y1 - y0, 14);
  const pad = Math.max(w, h) * 0.25; x0 -= pad; y0 -= pad; w += pad * 2; h += pad * 2;
  if (w / h < 1.6) { const nw = h * 1.6; x0 -= (nw - w) / 2; w = nw; } else { const nh = w / 1.6; y0 -= (nh - h) / 2; h = nh; }
  const on = new Set(names), sw = w / 600;
  const shapes = Object.entries(world).filter(([, v]) => { const b = box(v); return b[2] >= x0 && b[0] <= x0 + w && b[3] >= y0 && b[1] <= y0 + h; })
    .map(([k, v]) => `<path class="${on.has(k) ? 'on' : ''}" data-c="${esc(k)}"${on.has(k) ? ` data-i="${names.indexOf(k)}"` : ''} d="${v.p}"><title>${esc(k)}</title></path>`).join('');
  const labels = (quiz || names.length > 5 ? [] : names).map((n, i) => { const c = world[n].k; return `<text x="${c[0]}" y="${c[1]}" font-size="${sw * 12}" text-anchor="middle" stroke-width="${sw * 3}" data-i="${i}">${esc(n)}</text>`; }).join('');
  // a soft ring that pulses out once from each place as it appears (invisible when still); the width is inline because .diagram circle sets one
  const pulses = quiz ? '' : names.map((n, i) => { const b = box(world[n]), c = world[n].k || [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; return `<circle cx="${c[0]}" cy="${c[1]}" r="${Math.max(w / 22, Math.min(Math.max(b[2] - b[0], b[3] - b[1]) / 2, w / 8))}" style="stroke-width:${(sw * 2).toFixed(4)}" data-c="${esc(n)}" data-i="${i}"/>`; }).join('');
  // small countries get a ring so they can be found
  const rings = names.map(n => { const b = box(world[n]); const s = Math.max(b[2] - b[0], b[3] - b[1]); return s < w / 30 ? `<circle cx="${(b[0] + b[2]) / 2}" cy="${(b[1] + b[3]) / 2}" r="${w / 40}" stroke-width="${sw * 2}"/>` : ''; }).join('');
  if (quiz) return `<figure class="diagram wmap quiz"><svg viewBox="${x0} ${y0} ${w} ${h}" role="img" aria-label="Map with one country highlighted"><g class="land" stroke-width="${sw * 0.8}">${shapes.replace(/<title>.*?<\/title>/g, '')}</g><g class="ring">${rings}</g></svg></figure>`;
  return `<figure class="diagram wmap"><svg viewBox="${x0} ${y0} ${w} ${h}" role="img" aria-label="Map showing ${esc(names.join(', '))}">
  <g class="land" stroke-width="${sw * 0.8}">${shapes}</g><g class="ring">${rings}</g><g class="mpulse">${pulses}</g><g class="lab">${labels}</g></svg><figcaption>On the map: ${esc(names.join(', '))}.</figcaption></figure>`;
}

// Cover art for a course: a pattern drawn from the course id, so every course has its own picture
const hash = s => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
function rng(seed) { let x = seed || 1; return () => ((x = Math.imul(x ^ (x >>> 15), 2246822507) ^ Math.imul(x ^ (x >>> 13), 3266489909), (x >>>= 0) % 10000) / 10000); }
export function coverArt(c, label = '') {
  const h = hash(c.id), r = rng(h), kind = h % 5, W = 400, H = 200, id = 'g' + (h % 100000);
  let shapes = '';
  if (kind === 0) for (let i = 0; i < 7; i++) shapes += `<circle cx="${280 + r() * 60}" cy="${60 + r() * 60}" r="${30 + i * 26}" fill="none" stroke="#fff" stroke-opacity="${0.14 + r() * 0.2}" stroke-width="${1 + r() * 2}"/>`;
  if (kind === 1) for (let i = 0; i < 9; i++) { const y = 20 + i * 22; shapes += `<path d="M0 ${y} C 100 ${y - 30 * r()}, 220 ${y + 30 * r()}, 400 ${y - 10}" fill="none" stroke="#fff" stroke-opacity="${0.16 + r() * 0.2}" stroke-width="1.5"/>`; }
  if (kind === 2) for (let x = 0; x < 14; x++) for (let y = 0; y < 7; y++) if (r() > 0.35) shapes += `<circle cx="${20 + x * 28}" cy="${16 + y * 28}" r="${1.5 + r() * 4}" fill="#fff" fill-opacity="${0.08 + r() * 0.2}"/>`;
  if (kind === 3) for (let i = 0; i < 6; i++) { const cx = 300 + r() * 40, cy = 90; shapes += `<ellipse cx="${cx}" cy="${cy}" rx="${40 + i * 24}" ry="${14 + i * 9}" transform="rotate(${-20 + r() * 40} ${cx} ${cy})" fill="none" stroke="#fff" stroke-opacity="${0.16 + r() * 0.2}" stroke-width="1.4"/>`; } 
  if (kind === 4) for (let i = 0; i < 10; i++) { const x = r() * W, w = 30 + r() * 90; shapes += `<rect x="${x}" y="${r() * H}" width="${w}" height="${w}" rx="${w / 5}" transform="rotate(${r() * 90} ${x} ${H / 2})" fill="#fff" fill-opacity="${0.04 + r() * 0.08}"/>`; }
  return `<svg class="cover" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.accent}"/><stop offset="1" stop-color="${c.accent}" stop-opacity=".55"/></linearGradient></defs><rect width="${W}" height="${H}" fill="#111"/><rect width="${W}" height="${H}" fill="url(#${id})"/>${shapes}${label ? `<text x="16" y="${H - 18}" fill="#fff" font-size="15" font-family="var(--sans)" letter-spacing="1.5" opacity=".9">${esc(label.toUpperCase())}</text>` : ''}</svg>`;
}

// The Supernova mark: a star with expanding rings, animated with CSS
export function nova(size = 220) {
  const r = rng(7); let stars = '';
  for (let i = 0; i < 40; i++) stars += `<circle class="tw" style="animation-delay:${(r() * 4).toFixed(2)}s" cx="${(r() * 300).toFixed(0)}" cy="${(r() * 300).toFixed(0)}" r="${(0.6 + r() * 1.4).toFixed(1)}"/>`;
  return `<svg class="nova" width="${size}" height="${size}" viewBox="0 0 300 300" aria-hidden="true"><g class="stars">${stars}</g>
  <circle class="ring r1" cx="150" cy="150" r="40"/><circle class="ring r2" cx="150" cy="150" r="40"/><circle class="ring r3" cx="150" cy="150" r="40"/>
  <circle class="core" cx="150" cy="150" r="22"/><path class="rays" d="M150 92 L156 144 L208 150 L156 156 L150 208 L144 156 L92 150 L144 144 Z"/></svg>`;
}

// A row of real flag images, each with the country's name: flags:ca=Canada;us=United States
export function flagsGrid(arg) {
  const items = String(arg || '').split(';').map(s => s.split('=')).filter(x => /^[a-z]{2}$/.test((x[0] || '').trim()));
  if (!items.length) return '';
  return `<figure class="flags">${items.map(([cc, n]) => `<div class="flag"><img data-flag="${cc.trim()}" alt="Flag of ${esc(n || cc)}" loading="lazy" width="120" height="90"><span>${esc(n || cc)}</span></div>`).join('')}<figcaption>Flags: ${items.length === 1 ? '' : 'each with its country'}</figcaption></figure>`;
}
export const flagImg = cc => `<img class="qflag" data-flag="${esc(cc)}" alt="A national flag" width="240" height="180">`;
// All flags live in one file (data/flags.json), loaded the first time a flag is on screen.
let FLAGS = null;
const fillFlags = () => { const imgs = document.querySelectorAll('img[data-flag]:not([src])'); if (!imgs.length) return;
  (FLAGS = FLAGS || fetch('data/flags.json').then(r => r.json())).then(f => imgs.forEach(i => { const s = f[i.dataset.flag]; if (s) i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); })).catch(() => {}); };
if (typeof document !== 'undefined') new MutationObserver(fillFlags).observe(document.documentElement, { childList: true, subtree: true });

// Where images are bundled (data/pack-<folder>.json), load a missing image from its bundle instead.
const PACKS = {};
(window.SN = window.SN || {}).unpack = img => {
  const src = img.getAttribute('src') || '', m = src.match(/^img\/([^/]+)\//); if (!m || img.dataset.unpacked) return;
  img.dataset.unpacked = '1';
  const where = PACKS._map = PACKS._map || fetch('data/packs.json').then(r => r.ok ? r.json() : {}).catch(() => ({}));
  where.then(map => { const name = map[m[1]] || m[1];
    return (PACKS[name] = PACKS[name] || fetch(`data/pack-${name}.json`).then(r => r.ok ? r.json() : {}).catch(() => ({}))); }).then(p => { if (p[src]) img.src = p[src]; });
};

// ---------- economics diagrams: drawn, labelled, one idea per chart ----------
const ECON = {
  sd: ['Supply and demand', 'Where the curves cross is the equilibrium: the price at which buyers want exactly what sellers offer.'],
  shiftD: ['Demand shifts right', 'More buyers at every price: the demand curve moves right, and both price and quantity rise.'],
  shiftS: ['Supply shifts left', 'Higher costs or a bad harvest move supply left: price rises and quantity falls.'],
  ceiling: ['A price ceiling below equilibrium', 'The legal maximum is below the market price, so buyers want more than sellers offer: a shortage.'],
  floor: ['A price floor above equilibrium', 'The legal minimum is above the market price, so sellers offer more than buyers want: a surplus.'],
  tax: ['A tax drives a wedge', 'Buyers pay more, sellers keep less, fewer trades happen; the lost trades are the deadweight loss (shaded).'],
  surplus: ['Consumer and producer surplus', 'Consumer surplus (top) is what buyers gain; producer surplus (bottom) is what sellers gain.'],
  elastic: ['Elastic and inelastic demand', 'A flat curve (elastic) means quantity reacts strongly to price; a steep one (inelastic) barely moves.'],
  ppf: ['The production possibilities frontier', 'Points on the curve use all resources; moving along it means giving up some of one good to get more of the other.'],
  cost: ['Cost curves', 'Marginal cost rises and cuts average total cost at its lowest point.'],
  rink: ['The rink', 'An NHL rink is 200 by 85 feet. The blue lines split it into three zones; the red centre line matters for icing, which is called when a puck is shot from behind it all the way past the far goal line.'],
  court: ['The court', 'An NBA court is 94 by 50 feet. Shots from beyond the arc score three points; the painted lane, or key, is where attackers may stand for only three seconds at a time.'],
  diamond: ['The diamond', 'The bases are 90 feet apart and the pitcher throws from 60 feet 6 inches. Balls landing outside the foul lines are foul; anything over the outfield fence in fair territory is a home run.'],
  gridiron: ['The gridiron', 'A field is 100 yards between the goal lines, with a 10-yard end zone at each end. An offence has four downs to gain 10 yards; reaching the end zone scores a touchdown.'],
  pitch: ['The pitch', 'About 105 by 68 metres. Fouls by defenders inside their own penalty area give a penalty kick from the spot, 11 metres out.'],
  f433: ['A 4-3-3 formation', 'Four defenders, three midfielders and three forwards, with the team attacking to the right. Numbers are counted from the back, never including the goalkeeper.'],
  offside: ['Offside', 'The attacker (blue) is offside: when the ball is played, he is in the opponents\' half and closer to their goal line than both the ball and the second-last defender (red).'],
  cycle: ['The business cycle', 'Economies grow along a rising trend but move through expansions, peaks, recessions and troughs.'],
  adas: ['Aggregate demand and supply', 'When total demand rises, output and the price level rise together, at least in the short run.'],
  phillips: ['The Phillips curve', 'In the short run, lower unemployment has tended to come with higher inflation.'],
  flow: ['The circular flow', 'Households sell work to firms for wages; firms sell goods to households for spending. Money flows one way, goods and labour the other.'],
  fx: ['A weaker currency', 'When the home currency falls, exports get cheaper abroad and imports get dearer at home.'],
  breakeven: ['Break-even point', 'Fixed costs are paid whatever you sell. Each unit adds revenue and variable cost; where the revenue line crosses total cost, profit starts.'],
  npv: ['The NPV profile', 'The higher the discount rate, the less future cash is worth today. The rate at which NPV hits zero is the internal rate of return.'],
  sml: ['The security market line', 'CAPM says expected return rises in a straight line with beta. A stock plotting above the line offers more than its risk requires; below it, less.'],
  compound: ['Simple versus compound growth', 'Simple interest adds the same amount each year. Compound interest earns interest on interest, so the gap widens every year.'],
  aeq: ['The accounting equation', 'Everything a business owns was paid for either by borrowing or by the owners. The two sides always balance.'],
  brackets: ['Federal tax brackets, 2026', 'Each slice of income is taxed only at its own rate. Earning into a higher bracket raises the rate on the extra dollars, never on the income below.'],
  irac: ['IRAC', 'Lawyers and law students answer problem questions in the same four steps: spot the issue, state the rule, apply it to the facts, conclude.']
};
export function econChart(kind) {
  const [title, cap] = ECON[kind] || ECON.sd;
  const W = 340, H = 230, x0 = 46, y0 = 196, x1 = 320, y1 = 18;
  const ax0 = (xl, yl) => `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" class="ax"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}" class="ax"/><text x="${x1}" y="${y0 + 20}" text-anchor="end" class="al">${xl}</text><text x="14" y="${(y0 + y1) / 2}" text-anchor="middle" class="al" transform="rotate(-90 14 ${(y0 + y1) / 2})">${yl}</text>`;
  const ax = (xl, yl) => A(ax0(xl, yl), 0, {}, '--du:.6s');   // the axes draw first
  const line = (a, b, c, d, cls = '', lab = '', lx, ly) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" class="${cls}"/>` + (lab ? `<text x="${lx ?? c + 4}" y="${ly ?? d}" class="lab ${cls}">${lab}</text>` : '');
  const dash = (a, b, c, d) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" class="dash"/>`;
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="4" class="pt"/>`;
  const D = (dx = 0, cls = 'd', lab = 'D') => line(80 + dx, 40, 280 + dx, 180, cls, lab), S2 = (dx = 0, cls = 's', lab = 'S') => line(80 + dx, 180, 280 + dx, 40, cls, lab);
  // entrance helpers: a curve draws on, a point pops, guide lines run from the point to the axes, labels fade in
  const cv = (h, t, du = '.7s') => { const re = /<text[\s\S]*?<\/text>/g, tx = (h.match(re) || []).join('');
    return A(h.replace(re, ''), t, 'line', '--du:' + du) + A(tx, t + parseFloat(du) * 0.75); };   // a curve's name appears as the curve reaches it
  const pt = (x, y, t) => A(dot(x, y), t), lab = (x, y, t, at, cls = 'lab', an = '') => A(`<text x="${x}" y="${y}"${an ? ` text-anchor="${an}"` : ''} class="${cls}">${t}</text>`, at);
  const toX = (x, y, t) => A(dash(x, y, x, y0), t, 'gy', '--o:50% 0;--du:.5s'), toY = (x, y, t) => A(dash(x0, y, x, y), t, 'gx', '--o:100% 50%;--du:.5s');
  const guides = (x, y, t, px = '', qx = '') => toY(x, y, t) + toX(x, y, t) + (px ? lab(x0 - 6, y + 4, px, t + 0.3, 'al', 'end') + lab(x, y0 + 14, qx, t + 0.3, 'al', 'middle') : '');
  // a shifted curve slides from where the old one was; dx, dy is how far it moved
  const shift = (h, t, dx, dy = 0) => A(h, t, 'slide', `--tx:${-dx}px;--ty:${-dy}px;--du:.9s`);
  const push = (d, t) => A(`<path d="${d}" class="arrow" marker-end="url(#ah)"/>`, t, 'line', '--du:.6s');
  let g = '';
  if (kind === 'sd' || kind === 'surplus') {
    g = ax('Quantity', 'Price') + cv(D(), 0.35) + cv(S2(), 0.6) + pt(180, 110, 1.05) + guides(180, 110, 1.15, 'P*', 'Q*');
    if (kind === 'surplus') g = A(`<polygon points="${x0},40 80,40 180,110 ${x0},110" class="fillA"/>`, 1.5, 'fade', '--du:.6s') + A(`<polygon points="${x0},110 180,110 80,180 ${x0},180" class="fillB"/>`, 1.7, 'fade', '--du:.6s') + g + lab(52, 80, 'Consumer', 1.7) + lab(52, 94, 'surplus', 1.7) + lab(52, 136, 'Producer', 1.9) + lab(52, 150, 'surplus', 1.9);
  } else if (kind === 'shiftD') {
    // the old market settles, then demand slides right and the new equilibrium appears higher and further out
    g = ax('Quantity', 'Price') + cv(D(0, 'd faint', 'D1'), 0.3) + cv(S2(), 0.5) + pt(180, 110, 0.95) + guides(180, 110, 1.0, 'P1', 'Q1') + shift(D(40, 'd', 'D2'), 1.45, 40) + push('M150 70 l40 0', 1.45) + pt(200, 96, 2.25) + guides(200, 96, 2.35, 'P2', 'Q2');
  } else if (kind === 'shiftS') {
    g = ax('Quantity', 'Price') + cv(D(), 0.3) + cv(S2(0, 's faint', 'S1'), 0.5) + pt(180, 110, 0.95) + guides(180, 110, 1.0, 'P1', 'Q1') + shift(S2(-50, 's', 'S2'), 1.45, -50) + push('M250 70 l-40 0', 1.45) + pt(155, 92.5, 2.25) + guides(155, 92.5, 2.35, 'P2', 'Q2');
  } else if (kind === 'ceiling' || kind === 'floor') {
    const y = kind === 'ceiling' ? 145 : 75, qd = 80 + (y - 40) / 140 * 200, qs = 80 + (180 - y) / 140 * 200;
    // the legal limit slides from the market price to where the law sets it, opening the gap
    g = ax('Quantity', 'Price') + cv(D(), 0.3) + cv(S2(), 0.5) + pt(180, 110, 0.95) + shift(line(x0, y, x1, y, 'ctl', kind === 'ceiling' ? 'Ceiling' : 'Floor', x1 - 40, y - 6), 1.2, 0, y - 110) + pt(qd, y, 2.0) + pt(qs, y, 2.1) + lab((qd + qs) / 2, y + (kind === 'ceiling' ? 18 : -10), kind === 'ceiling' ? 'Shortage' : 'Surplus', 2.25, 'lab ctl', 'middle');
  } else if (kind === 'tax') {
    // supply shifts up by the tax; the wedge between what buyers pay and sellers keep opens, then the lost trades shade in
    g = ax('Quantity', 'Price') + A(`<polygon points="162,97 180,110 162,123" class="fillC"/>`, 2.5, 'pop') + cv(D(), 0.3) + cv(S2(), 0.5) + pt(180, 110, 0.95) + shift(line(44, 180, 244, 40, 's faint', 'S + tax', 186, 38), 1.3, -36)
      + toY(162, 97, 2.1) + toY(162, 123, 2.2) + toX(162, 97, 2.1) + lab(x0 + 4, 92, 'Buyers pay', 2.3, 'al') + lab(x0 + 4, 136, 'Sellers get', 2.4, 'al');
  } else if (kind === 'elastic') {
    g = ax('Quantity', 'Price') + cv(line(70, 90, 300, 130, 'd', 'Elastic', 250, 112), 0.35) + cv(line(150, 30, 175, 190, 's', 'Inelastic', 178, 50), 0.85);
  } else if (kind === 'ppf') {
    g = ax('Good A', 'Good B') + cv(`<path d="M${x0} 40 Q 260 40 280 ${y0}" class="d" fill="none"/>`, 0.35, '.9s') + pt(186, 65, 1.0) + pt(250, 116, 1.15) + lab(150, 54, 'On the frontier', 1.2) + pt(120, 140, 1.45) + lab(124, 158, 'Inside: unused resources', 1.55);
  } else if (kind === 'cost') {
    g = ax('Output', 'Cost') + cv(`<path d="M70 60 Q 170 200 290 80" class="s" fill="none"/><text x="292" y="80" class="lab s">ATC</text>`, 0.35, '.9s') + cv(`<path d="M70 160 Q 120 185 183 135 T 300 25" class="d" fill="none"/><text x="300" y="26" class="lab d">MC</text>`, 0.8, '.9s') + pt(183, 135, 1.5) + lab(150, 176, 'Lowest average cost', 1.6);
  } else if (kind === 'cycle') {
    // the trend, then output traces its wave along it and each phase is named as the wave reaches it
    g = ax('Time', 'Output') + A(line(60, 160, 315, 70, 'ctl', 'Trend', 296, 96), 0.3, { line: 'fade' }) + cv(`<path d="M60 160 C 85 120, 100 110, 115 112 C 135 114, 160 150, 185 145 C 210 140, 235 60, 255 60 C 280 60, 300 80, 315 82" class="d" fill="none"/>`, 0.5, '1.4s') + lab(96, 102, 'Peak', 0.85) + lab(112, 182, 'Recession', 1.05) + lab(178, 164, 'Trough', 1.25) + lab(228, 132, 'Expansion', 1.5);
  } else if (kind === 'adas') {
    g = ax('Real output', 'Price level') + cv(line(80, 40, 280, 180, 'd faint', 'AD1'), 0.3) + cv(line(80, 180, 280, 60, 's', 'SRAS'), 0.5) + pt(188, 115, 0.95) + guides(188, 115, 1.0) + shift(line(120, 40, 300, 166, 'd', 'AD2'), 1.45, 40) + push('M150 70 l26 0', 1.45) + pt(209, 102.5, 2.25) + guides(209, 102.5, 2.35);
  } else if (kind === 'phillips') {
    g = ax('Unemployment', 'Inflation') + cv(`<path d="M70 40 Q 110 160 300 180" class="d" fill="none"/>`, 0.35, '1s') + pt(92, 84, 1.1) + lab(100, 76, 'Low jobless, high inflation', 1.2) + pt(200, 159, 1.4) + lab(186, 144, 'High jobless, low inflation', 1.5);
  } else if (kind === 'rink') {
    const X = f => 20 + f / 200 * 300, Y = f => 22 + f / 85 * 128;
    g = `<rect x="${X(0)}" y="${Y(0)}" width="300" height="128" rx="26" class="ice"/><rect x="${X(0)}" y="${Y(0)}" width="300" height="128" rx="26" class="pl"/>`
      + [[11, 'gl'], [75, 'bl'], [100, 'rl'], [125, 'bl'], [189, 'gl']].map(([f, c]) => `<line x1="${X(f)}" y1="${Y(1)}" x2="${X(f)}" y2="${Y(84)}" class="${c}"/>`).join('')
      + `<circle cx="${X(100)}" cy="${Y(42.5)}" r="${15 / 200 * 300}" class="bl" fill="none"/><rect x="${X(7)}" y="${Y(39.5)}" width="${4 / 200 * 300}" height="${6 / 85 * 128}" class="net"/><rect x="${X(189)}" y="${Y(39.5)}" width="${4 / 200 * 300}" height="${6 / 85 * 128}" class="net"/>`
      + [[31, 20.5], [31, 64.5], [169, 20.5], [169, 64.5]].map(([x, y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="${15 / 200 * 300}" class="rl" fill="none"/>`).join('')
      + `<text x="${X(37)}" y="${Y(85) + 18}" text-anchor="middle" class="lab">Defending zone</text><text x="${X(100)}" y="${Y(85) + 18}" text-anchor="middle" class="lab">Neutral zone</text><text x="${X(163)}" y="${Y(85) + 18}" text-anchor="middle" class="lab">Attacking zone</text><text x="${X(100)}" y="${Y(0) - 6}" text-anchor="middle" class="lab al">Red line</text><text x="${X(125) + 3}" y="${Y(0) - 6}" class="lab al">Blue line</text><text x="${X(11)}" y="${Y(0) - 6}" class="lab al">Goal line</text>`;
  } else if (kind === 'court') {
    const X = f => 20 + f / 94 * 300, Y = f => 26 + f / 50 * 160;
    const arc = side => `<path d="M${side ? X(80) : X(14)} ${Y(3)} L${side ? X(94) : X(0)} ${Y(3)} M${side ? X(80) : X(14)} ${Y(47)} L${side ? X(94) : X(0)} ${Y(47)} M${side ? X(80) : X(14)} ${Y(3)} A ${15 / 94 * 300} ${22 / 50 * 160} 0 0 ${side ? 0 : 1} ${side ? X(80) : X(14)} ${Y(47)}" class="pl"/>`;
    g = `<rect x="${X(0)}" y="${Y(0)}" width="300" height="160" class="wood"/><rect x="${X(0)}" y="${Y(0)}" width="300" height="160" class="pl"/><line x1="${X(47)}" y1="${Y(0)}" x2="${X(47)}" y2="${Y(50)}" class="pl"/><circle cx="${X(47)}" cy="${Y(25)}" r="${6 / 94 * 300}" class="pl"/>`
      + `<rect x="${X(0)}" y="${Y(17)}" width="${19 / 94 * 300}" height="${16 / 50 * 160}" class="key"/><rect x="${X(75)}" y="${Y(17)}" width="${19 / 94 * 300}" height="${16 / 50 * 160}" class="key"/>` + arc(0) + arc(1)
      + `<circle cx="${X(5.25)}" cy="${Y(25)}" r="3" class="hoop"/><circle cx="${X(88.75)}" cy="${Y(25)}" r="3" class="hoop"/>`
      + `<text x="${X(9.5)}" y="${Y(33) + 14}" text-anchor="middle" class="lab al">Key</text><text x="${X(30)}" y="${Y(50) + 16}" text-anchor="middle" class="lab">Three-point line</text><text x="${X(47)}" y="${Y(0) - 7}" text-anchor="middle" class="lab al">Half-court line</text>`;
  } else if (kind === 'diamond') {
    const H0 = [170, 204], s = 52, P = (dx, dy) => [H0[0] + dx, H0[1] - dy];
    const [b1, b2, b3] = [P(s, s), P(0, 2 * s), P(-s, s)];
    g = `<path d="M${H0[0]} ${H0[1]} L${H0[0] + 128} ${H0[1] - 128} A 181 181 0 0 0 ${H0[0] - 128} ${H0[1] - 128} Z" class="pitch"/><path d="M${H0[0]} ${H0[1]} L${H0[0] + 128} ${H0[1] - 128} M${H0[0]} ${H0[1]} L${H0[0] - 128} ${H0[1] - 128}" class="pl"/>`
      + `<path d="M${H0[0]} ${H0[1]} L${b1} L${b2} L${b3} Z" class="dirt"/><path d="M${H0[0]} ${H0[1]} L${b1} L${b2} L${b3} Z" class="pl"/>` + [H0, b1, b2, b3].map(([x, y]) => `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" transform="rotate(45 ${x} ${y})" class="base"/>`).join('')
      + `<circle cx="${H0[0]}" cy="${H0[1] - 0.67 * s * 1.41}" r="4" class="mound"/>`
      + `<text x="${b1[0] + 10}" y="${b1[1] + 4}" class="lab">First base</text><text x="${b2[0]}" y="${b2[1] - 10}" text-anchor="middle" class="lab">Second</text><text x="${b3[0] - 10}" y="${b3[1] + 4}" text-anchor="end" class="lab">Third</text><text x="${H0[0] + 10}" y="${H0[1] + 2}" class="lab">Home plate</text><text x="${H0[0] - 8}" y="${H0[1] - 0.67 * s * 1.41 + 4}" text-anchor="end" class="lab al">Mound</text><text x="${H0[0] + 112}" y="${H0[1] - 92}" class="lab al">Foul line</text><text x="${H0[0]}" y="${H0[1] - 160}" text-anchor="middle" class="lab al">Outfield</text>`;
  } else if (kind === 'gridiron') {
    const X = y => 20 + y / 120 * 300, Y = y => 30 + y / 53.3 * 150;
    g = `<rect x="${X(0)}" y="${Y(0)}" width="300" height="150" class="pitch"/><rect x="${X(0)}" y="${Y(0)}" width="${X(10) - X(0)}" height="150" class="ez"/><rect x="${X(110)}" y="${Y(0)}" width="${X(120) - X(110)}" height="150" class="ez"/><rect x="${X(0)}" y="${Y(0)}" width="300" height="150" class="pl"/>`
      + Array.from({ length: 11 }, (_, i) => `<line x1="${X(10 + i * 10)}" y1="${Y(0)}" x2="${X(10 + i * 10)}" y2="${Y(53.3)}" class="pl${i === 0 || i === 10 ? '' : ' thin'}"/>` + (i && i < 10 ? `<text x="${X(10 + i * 10)}" y="${Y(53.3) - 6}" text-anchor="middle" class="lab al">${i <= 5 ? i * 10 : (10 - i) * 10}</text>` : '')).join('')
      + `<line x1="${X(45)}" y1="${Y(0)}" x2="${X(45)}" y2="${Y(53.3)}" class="los"/><line x1="${X(55)}" y1="${Y(0)}" x2="${X(55)}" y2="${Y(53.3)}" class="ftd"/>`
      + `<text x="${X(5)}" y="${Y(26.6)}" text-anchor="middle" transform="rotate(-90 ${X(5)} ${Y(26.6)})" class="lab">End zone</text><text x="${X(45)}" y="${Y(0) - 8}" text-anchor="middle" class="lab">Line of scrimmage</text><text x="${X(55)}" y="${Y(53.3) + 16}" text-anchor="middle" class="lab">10 yards to gain</text>`;
  } else if (kind === 'pitch' || kind === 'f433' || kind === 'offside') {
    const X = m => 20 + m / 105 * 300, Yc = 110, Y = m => Yc + m / 68 * 190;     // metres to drawing units
    const box = (d, w) => `<rect x="${X(0)}" y="${Y(-w / 2)}" width="${X(d) - X(0)}" height="${Y(w / 2) - Y(-w / 2)}" class="pl"/><rect x="${X(105 - d)}" y="${Y(-w / 2)}" width="${X(105) - X(105 - d)}" height="${Y(w / 2) - Y(-w / 2)}" class="pl"/>`;
    g = `<rect x="${X(0)}" y="${Y(-34)}" width="300" height="190" class="pitch"/><rect x="${X(0)}" y="${Y(-34)}" width="300" height="190" class="pl"/><line x1="${X(52.5)}" y1="${Y(-34)}" x2="${X(52.5)}" y2="${Y(34)}" class="pl"/><circle cx="${X(52.5)}" cy="${Yc}" r="${9.15 / 105 * 300}" class="pl"/>`
      + box(16.5, 40.3) + box(5.5, 18.3) + `<circle cx="${X(11)}" cy="${Yc}" r="1.8" class="pt"/><circle cx="${X(94)}" cy="${Yc}" r="1.8" class="pt"/><rect x="${X(0) - 5}" y="${Y(-3.66)}" width="5" height="${Y(3.66) - Y(-3.66)}" class="pl"/><rect x="${X(105)}" y="${Y(-3.66)}" width="5" height="${Y(3.66) - Y(-3.66)}" class="pl"/>`;
    if (kind === 'pitch') g += `<text x="${X(8)}" y="${Y(-22)}" class="lab">Penalty area</text><text x="${X(6.5)}" y="${Y(-11)}" class="lab al">Goal area</text><text x="${X(12.5)}" y="${Yc + 4}" class="lab al">Penalty spot</text><text x="${X(52.5) + 4}" y="${Y(-30)}" class="lab">Halfway line</text><text x="${X(52.5)}" y="${Yc + 46}" text-anchor="middle" class="lab">Centre circle</text>`;
    if (kind === 'f433') {
      const P = [[5, 0, 'GK'], [20, 24, 'RB'], [17, 8, 'CB'], [17, -8, 'CB'], [20, -24, 'LB'], [36, 15, 'CM'], [32, 0, 'DM'], [36, -15, 'CM'], [50, 24, 'RW'], [54, 0, 'ST'], [50, -24, 'LW']];
      g += P.map(([x, y, t]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="8.5" class="dot d"/><text x="${X(x)}" y="${Y(y) + 2.6}" text-anchor="middle" class="pin">${t}</text>`).join('') + `<path d="M${X(62)} ${Yc} l26 0" class="arrow" marker-end="url(#ah)"/><text x="${X(62)}" y="${Yc - 6}" class="lab al">Attacking</text>`;
    }
    if (kind === 'offside') {
      const dl = X(84);
      g += `<line x1="${dl}" y1="${Y(-34)}" x2="${dl}" y2="${Y(34)}" class="dash"/><text x="${dl - 4}" y="${Y(-30)}" text-anchor="end" class="lab al">second-last defender</text>`
        + `<circle cx="${X(102)}" cy="${Yc}" r="6" class="dot s"/><circle cx="${dl}" cy="${Y(10)}" r="6" class="dot s"/><circle cx="${X(80)}" cy="${Y(-14)}" r="6" class="dot s"/>`
        + `<circle cx="${X(60)}" cy="${Y(-6)}" r="6" class="dot d"/><circle cx="${X(89)}" cy="${Y(-6)}" r="6" class="dot d"/><path d="M${X(61.5)} ${Y(-6)} L${X(86)} ${Y(-6)}" class="arrow" marker-end="url(#ah)"/><text x="${X(60)}" y="${Y(-6) + 18}" text-anchor="middle" class="lab al">passer</text><text x="${X(89)}" y="${Y(-6) - 10}" text-anchor="middle" class="lab">Offside</text>`;
    }
  } else if (kind === 'flow') {
    // the two sides, then money goes round one way and goods and labour the other
    const side = (x, t) => `<rect x="${x}" y="85" width="100" height="50" rx="10" class="box"/><text x="${x + 50}" y="115" text-anchor="middle" class="lab">${t}</text>`;
    const go = (d, cls, y, t) => `<path d="${d}" class="${cls === 'faint' ? 'arrow faint' : cls}" fill="none" marker-end="url(#ah)"/><text x="170" y="${y}" text-anchor="middle" class="lab ${cls}">${t}</text>`;
    g = A(side(20, 'Households'), 0) + A(side(220, 'Firms'), 0.15) + cv(go('M120 95 C 160 40, 180 40, 220 95', 'd', 46, 'Spending'), 0.45, '.6s') + cv(go('M220 125 C 180 180, 160 180, 120 125', 's', 192, 'Wages'), 0.95, '.6s')
      + cv(go('M220 105 C 190 75, 150 75, 120 105', 'faint', 84, 'Goods'), 1.4, '.5s') + cv(go('M120 115 C 150 145, 190 145, 220 115', 'faint', 152, 'Labour'), 1.75, '.5s');
  } else if (kind === 'fx') {
    const side = (x, t, u) => `<rect x="${x}" y="100" width="150" height="70" rx="10" class="box"/><text x="${x + 75}" y="130" text-anchor="middle" class="lab">${t}</text><text x="${x + 75}" y="150" text-anchor="middle" class="lab faint">${u}</text>`;
    g = lab(20, 40, 'Home currency falls', 0) + A(`<path d="M60 50 l0 40" class="d" marker-end="url(#ah)"/>`, 0.2, 'line', '--du:.45s') + A(side(10, 'Exports cheaper', 'sell more abroad'), 0.6) + A(side(180, 'Imports dearer', 'buy fewer foreign goods'), 0.85);
  } else if (kind === 'breakeven') {
    g = ax('Units sold', 'Dollars') + A(line(x0, 150, x1, 150, 'ctl', 'Fixed cost', 262, 166), 0.3, { line: 'gx' }, '--o:0 50%') + cv(line(x0, 150, 300, 90, 's', 'Total cost', 236, 120), 0.6) + cv(line(x0, y0, 300, 30, 'd', 'Revenue', 250, 26), 0.9) + pt(156, 124, 1.5) + toX(156, 124, 1.6) + lab(156, y0 + 14, 'Break-even', 1.8, 'al', 'middle') + lab(60, 166, 'Loss', 1.9) + lab(250, 80, 'Profit', 2.0);
  } else if (kind === 'npv') {
    g = ax('Discount rate', 'NPV') + A(line(x0, 120, x1, 120, 'ctl', 'NPV = 0', 266, 114), 0.3, { line: 'gx' }, '--o:0 50%') + cv(`<path d="M50 40 Q 150 110 310 165" class="d" fill="none"/>`, 0.6, '1s') + lab(150, 58, 'Accept: NPV above zero', 0.9) + pt(195, 120, 1.25) + lab(195, 138, 'IRR', 1.35, 'lab', 'middle') + lab(210, 180, 'Reject', 1.6);
  } else if (kind === 'sml') {
    g = ax('Beta', 'Expected return') + lab(x0 + 4, 168, 'Risk-free rate', 0.3, 'al') + cv(line(x0, 150, 300, 50, 'd', 'SML', 302, 50), 0.4) + pt(173, 100, 1.1) + toX(173, 100, 1.2) + lab(173, y0 + 14, '1.0', 1.3, 'al', 'middle') + lab(180, 116, 'Market', 1.3) + pt(240, 46, 1.6) + lab(200, 34, 'Underpriced', 1.7, 'lab s') + pt(240, 120, 1.85) + lab(226, 140, 'Overpriced', 1.95, 'lab s');
  } else if (kind === 'compound') {
    // both start from the same amount and draw together, so the gap visibly widens with time
    g = ax('Years', 'Value') + lab(x0 + 4, 186, 'Starting amount', 0.3, 'al') + cv(line(x0, 170, 310, 110, 's'), 0.45, '1.2s') + cv(`<path d="M${x0} 170 Q 200 135 310 40" class="d" fill="none"/>`, 0.45, '1.2s') + lab(310, 132, 'Simple', 1.5, 'lab s', 'end') + lab(236, 70, 'Compound', 1.6, 'lab d', 'end');
  } else if (kind === 'aeq') {
    const bx = (x, w, t, sub) => `<rect x="${x}" y="80" width="${w}" height="64" rx="10" class="box"/><text x="${x + w / 2}" y="108" text-anchor="middle" class="lab">${t}</text><text x="${x + w / 2}" y="126" text-anchor="middle" class="lab faint">${sub}</text>`;
    g = A(bx(6, 96, 'Assets', 'what it owns'), 0) + lab(114, 118, '=', 0.3, 'lab', 'middle') + A(bx(124, 96, 'Liabilities', 'what it owes'), 0.45) + lab(232, 118, '+', 0.7, 'lab', 'middle') + A(bx(242, 92, 'Equity', 'owners\' share'), 0.85);
  } else if (kind === 'brackets') {
    const st = [[46, 97, 132, '14%'], [97, 149, 102, '20.5%'], [149, 206, 77, '26%'], [206, 273, 63, '29%'], [273, 310, 45, '33%']];
    g = ax('Taxable income', 'Rate on the next dollar') + st.map(([a, b, y, t], i) => A(`<rect x="${a}" y="${y}" width="${b - a}" height="${y0 - y}" class="fillA" style="fill-opacity:${(0.14 + (132 - y) / 260).toFixed(2)}"/>`, 0.35 + i * 0.16, 'gy', '--o:50% 100%') + lab((a + b) / 2, y - 6, t, 0.6 + i * 0.16, 'lab', 'middle')).join('')
      + A([[97, '$58.5k'], [149, '$117k'], [206, '$181k'], [273, '$258k']].map(([x, t]) => `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0 + 4}" class="ax"/><text x="${x}" y="${y0 - 6}" text-anchor="middle" class="al">${t}</text>`).join(''), 1.3, 'fade');
  } else if (kind === 'irac') {
    const st = [['Issue', 'question'], ['Rule', 'the law'], ['Apply', 'to facts'], ['Conclude', 'answer']];
    g = st.map(([t, sub], i) => A(`<rect x="${2 + i * 86}" y="84" width="76" height="56" rx="10" class="box"/><text x="${40 + i * 86}" y="108" text-anchor="middle" class="lab">${t}</text><text x="${40 + i * 86}" y="126" text-anchor="middle" class="lab faint">${sub}</text>`, i * 0.28) + (i < 3 ? A(`<path d="M${79 + i * 86} 112 l7 0" class="arrow" marker-end="url(#ah)"/>`, i * 0.28 + 0.18, 'gx', '--o:0 50%;--du:.3s') : '')).join('');
  }
  return `<figure class="econ"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${title}"><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 0L10 5L0 10z" class="ahd"/></marker></defs>${g}</svg><figcaption><b>${title}.</b> ${cap}</figcaption></figure>`;
}
