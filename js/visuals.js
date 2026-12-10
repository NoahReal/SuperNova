// Visuals: photos, the "how this connects" diagram, denomination trees and the course map. All SVG, drawn from data.
import { passed } from './core.js';
export const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function photo(v) {
  return `<figure class="photo"><img src="${esc(v.src)}" alt="${esc(v.alt)}" loading="lazy" width="${v.w || ''}" height="${v.h || ''}">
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
  return `<figure class="diagram"><svg viewBox="0 0 680 ${H}" role="img" aria-label="How ${esc(lesson.title)} connects to other lessons">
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
  return `<figure class="diagram tree"><div class="scrollx"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(rel)} branches and when they split"><g class="lkl">${lines}</g>${boxes}</svg></div>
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
  return `<figure class="diagram"><div class="scrollx"><svg viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="Course map">${heads}<g class="mapl">${edges}</g>${dots}</svg></div><figcaption>Each dot is a lesson; filled dots are lessons you have passed. Lines show which lessons build on which.</figcaption></figure>`;
}

// Concept map: the lesson in the middle, the ideas it covers around it
export function cmap(arg, title) {
  const ts = String(arg || '').split(';').map(s => s.trim()).filter(Boolean).slice(0, 8);
  if (!ts.length) return '';
  const W = 680, H = ts.length > 4 ? 340 : 260, cx = W / 2, cy = H / 2, rx = 250, ry = H / 2 - 44;
  const node = (x, y, t, cls, w = 150) => {
    const lines = wrap(t, Math.floor((w - 16) / 7.2)), h = 14 + lines.length * 17;
    return `<g class="${cls}"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="8"/>${lines.map((ln, i) => `<text x="${x}" y="${y - h / 2 + 19 + i * 17}" text-anchor="middle">${esc(ln)}</text>`).join('')}</g>`;
  };
  const pts = ts.map((t, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / ts.length; return { t, x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a) }; });
  return `<figure class="diagram cmap"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="What this lesson covers: ${esc(ts.join(', '))}">
  <g class="lkl">${pts.map(p => `<path d="M${cx} ${cy} L${p.x} ${p.y}"/>`).join('')}</g>
  ${pts.map(p => node(p.x, p.y, p.t, 'lk')).join('')}${node(cx, cy, title, 'lk me', 180)}
  </svg><figcaption>What this lesson covers. Each idea around the edge has its own paragraph below and its own question in the check.</figcaption></figure>`;
}

// World map: the countries a lesson names, shaded, framed to fit them
let WORLD = null;
export async function getWorld() { if (!WORLD) WORLD = await fetch('data/world.json').then(r => r.json()); return WORLD; }
export function worldMap(world, arg) {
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
    .map(([k, v]) => `<path class="${on.has(k) ? 'on' : ''}" d="${v.p}"><title>${esc(k)}</title></path>`).join('');
  const labels = (names.length > 5 ? [] : names).map(n => { const c = world[n].k; return `<text x="${c[0]}" y="${c[1]}" font-size="${sw * 12}" text-anchor="middle" stroke-width="${sw * 3}">${esc(n)}</text>`; }).join('');
  return `<figure class="diagram wmap"><svg viewBox="${x0} ${y0} ${w} ${h}" role="img" aria-label="Map showing ${esc(names.join(', '))}">
  <g class="land" stroke-width="${sw * 0.8}">${shapes}</g><g class="lab">${labels}</g></svg><figcaption>Where this lesson takes place: ${esc(names.join(', '))}.</figcaption></figure>`;
}
