// Drawn lesson diagrams. Each lesson that has no photo, map or chart gets one of these, written for that lesson
// in tools/lesson_visuals.txt: a kind, a title, a one-line caption and the data. Items are split by ';'.
import { esc, A } from './visuals.js';
// Every kind plans its own entrance with A(): the order you would explain it in (see visuals.js).

export const KINDS = ['dates', 'flow', 'cycle', 'stack', 'funnel', 'pyramid', 'grid', 'scale', 'bars', 'venn', 'nest', 'chess', 'words', 'roots', 'truth', 'branch', 'ledger', 'waterfall'];

const items = a => String(a || '').split(';').map(s => s.trim()).filter(Boolean);
const parts = s => s.split('|').map(x => x.trim());
const wrapT = (t, n, max = 3) => { const out = ['']; String(t).split(' ').forEach(x => { if ((out[out.length - 1] + ' ' + x).trim().length > n) out.push(x); else out[out.length - 1] = (out[out.length - 1] + ' ' + x).trim(); });
  if (out.length > max) { const k = out.slice(0, max); k[max - 1] = k[max - 1].replace(/[,.;:]?$/, '…'); return k; } return out; };   // cut text says so
const T = (x, y, t, cls = 'lab', anchor = 'middle', extra = '') => `<text x="${x}" y="${y}" text-anchor="${anchor}" class="${cls}"${extra}>${esc(t)}</text>`;
const lines = (x, y, t, n, cls = 'lab', lh = 15, max = 3) => wrapT(t, n, max).map((ln, i) => T(x, y + i * lh, ln, cls)).join('');
const f2 = v => +v.toFixed(2);   // a start time, in seconds
const stepOf = (n, per, most) => Math.min(per, most / Math.max(n - 1, 1));   // stagger that keeps a long list inside its time
const box = (x, y, w, h, cls = 'box', rx = 9) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${cls}"/>`;
const arrow = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" class="arrow" marker-end="url(#dah)"/>`;
// pick a label row for each x so labels in the same row stay at least gap apart
const lanes = (xs, n, gap) => { const last = Array(n).fill(-1e9); return xs.map(x => { let k = last.findIndex(l => x - l >= gap); if (k < 0) k = last.indexOf(Math.min(...last)); last[k] = x; return k; }); };
const yr = y => y < 0 ? `${-y} BC` : String(y);

const R = {
  // Label|start|end  (BC as negative; end 'now' for the living or still running)
  dates(a) {
    const NOW = 2026, it = items(a).map(s => { const [l, s0, e0] = parts(s); const s1 = +s0, e1 = e0 === 'now' ? NOW : e0 ? +e0 : null; return { l, s: s1, e: e1, open: e0 === 'now' }; }).filter(d => !isNaN(d.s));
    if (!it.length) return null;
    const lo = Math.min(...it.map(d => d.s)), hi = Math.max(...it.map(d => d.e ?? d.s)), span = Math.max(hi - lo, 4);
    const step = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000].find(s => span / s <= 7) || 1000;
    const W = 560, L = 150, Rr = 540, X = v => L + (v - lo) / span * (Rr - L);
    const ranges = it.some(d => d.e != null);
    if (ranges) {
      const rh = 26, H = 40 + it.length * rh + 24;
      let g = '';
      let gi = 0; for (let t = Math.ceil(lo / step) * step; t <= hi; t += step, gi++) g += A(`<line x1="${X(t)}" y1="30" x2="${X(t)}" y2="${H - 26}" class="dash"/>`, gi * 0.04, 'gy', '--o:50% 100%') + A(T(X(t), H - 8, yr(t), 'al'), gi * 0.04);
      const st = stepOf(it.length, 0.1, 0.8);
      // each life or period: its name, then its bar grows from the start year to the end year
      it.forEach((d, i) => { const y = 40 + i * rh, t0 = 0.15 + i * st; g += A(T(L - 10, y + 5, d.l.length > 24 ? d.l.slice(0, 23) + '…' : d.l, 'lab', 'end'), t0);
        g += d.e != null ? A(`<rect x="${X(d.s)}" y="${y - 7}" width="${Math.max(X(d.e) - X(d.s), 4)}" height="14" rx="7" class="${d.open ? 'fillA open' : 'fillA solid'}"/>`, t0 + 0.06, 'gx', '--o:0 50%;--du:.8s') : A(`<circle cx="${X(d.s)}" cy="${y}" r="6" class="dot d"/>`, t0 + 0.06); });
      return [W, H, g];
    }
    const pts = it.sort((p, q) => p.s - q.s), X2 = v => 80 + (v - lo) / span * 400, lane = lanes(pts.map(p => X2(p.s)), 6, 112);
    const LY = [-34, 34, -82, 82, -130, 130], used = Math.max(...lane) + 1, top = Math.max(...lane.map(k => LY[k] < 0 ? -LY[k] : 0)) + 34, bot = Math.max(...lane.map(k => LY[k] > 0 ? LY[k] : 0)) + 44, y0 = top + 10, H = y0 + bot;
    // the line draws left to right and each event appears as the line reaches it
    let g = A(`<line x1="20" y1="${y0}" x2="540" y2="${y0}" class="ax"/>`, 0, 'line', '--du:1.1s;--ez:cubic-bezier(.3,.1,.6,1)');
    pts.forEach((p, i) => { const x = X2(p.s), d = LY[lane[i]], up = d < 0, ly = y0 + d, t0 = f2(0.08 + (x - 20) / 520);
      g += A(`<line x1="${x}" y1="${y0}" x2="${x}" y2="${up ? ly + 8 : ly - 14}" class="dash"/>`, t0 + 0.08, 'gy', up ? '--o:50% 100%' : '--o:50% 0') + A(`<circle cx="${x}" cy="${y0}" r="5" class="dot d"/>`, t0) + A(T(x, up ? ly - 18 : ly, yr(p.s), 'lab b') + lines(x, up ? ly - 4 : ly + 14, p.l, 18, 'lab', 13, 2), t0 + 0.14); });
    return [W, H, g];
  },
  // Step|note ; ...  boxes left to right, wrapping to a second row
  flow(a) {
    const it = items(a).map(parts), per = it.length > 4 ? Math.ceil(it.length / 2) : it.length, bw = Math.min(150, (540 - (per - 1) * 26) / per), rows = Math.ceil(it.length / per);
    const W = 560, H = rows * 120 + 10, st = stepOf(it.length, 0.26, 1.5); let g = '';
    // box by box: each step appears, then its arrow draws on to the next
    it.forEach(([t, n], i) => { const r = Math.floor(i / per), c = r % 2 ? per - 1 - (i % per) : i % per, x = 10 + c * (bw + 26), y = 14 + r * 120, t0 = f2(i * st);
      g += A(box(x, y, bw, 88), t0) + A(lines(x + bw / 2, y + 26, t, Math.floor(bw / 7.6), 'lab b', 15, 2), t0 + 0.06) + (n ? A(lines(x + bw / 2, y + 60, n, Math.floor(bw / 6.6), 'lab faint', 13, 2), t0 + 0.12) : '');
      if (i < it.length - 1) { const nr = Math.floor((i + 1) / per); const ar = nr === r ? (r % 2 ? arrow(x - 3, y + 44, x - 22, y + 44) : arrow(x + bw + 3, y + 44, x + bw + 22, y + 44)) : arrow(x + bw / 2, y + 92, x + bw / 2, y + 116); g += A(ar, t0 + st * 0.6, 'line', '--du:.4s'); } });
    return [W, H, g];
  },
  cycle(a) {
    const it = items(a).map(parts), n = it.length, W = 560, H = 340, cx = 280, cy = 170, rx = 200, ry = 120; let g = '';
    const P = i => { const t = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)]; };
    // the stages appear in turn and each arrow travels on to the next stage, closing the loop last
    const st = stepOf(n + 1, 0.24, 1.4);
    for (let i = 0; i < n; i++) { const t0 = -Math.PI / 2 + (i + 0.28) * 2 * Math.PI / n, t1 = -Math.PI / 2 + (i + 0.72) * 2 * Math.PI / n;
      g += A(`<path d="M${cx + rx * Math.cos(t0)} ${cy + ry * Math.sin(t0)} A${rx} ${ry} 0 0 1 ${cx + rx * Math.cos(t1)} ${cy + ry * Math.sin(t1)}" class="arrow" fill="none" marker-end="url(#dah)"/>`, f2(i * st + st * 0.55), 'line', '--du:.45s'); }
    it.forEach(([t, nt], i) => { const [x, y] = P(i), t0 = f2(i * st), up = (wrapT(t, 17, 2).length - 1) * 7;   // a two-line name makes room so its note never sits on top of it
      g += A(box(x - 66, y - 26 - up, 132, 52 + 2 * up), t0) + A(lines(x, y - (nt ? 6 : -4) - up, t, 17, 'lab b', 14, 2) + (nt ? lines(x, y + 14 + up, nt, 20, 'lab faint', 12, 1) : ''), t0 + 0.08); });
    return [W, H, g];
  },
  // Layer|note ; ...  top to bottom
  stack(a, funnel) {
    const it = items(a).map(parts), W = 560, h = 50, H = it.length * (h + 8) + 10, st = stepOf(it.length, 0.14, 0.9); let g = '';
    // a stack is built from the bottom up; a funnel narrows from the top down
    it.forEach(([t, n], i) => { const inset = funnel ? i * (150 / Math.max(it.length - 1, 1)) : 0, x = 20 + inset, w = 520 - 2 * inset, y = 6 + i * (h + 8), t0 = f2((funnel ? i : it.length - 1 - i) * st);
      g += A(box(x, y, w, h, i % 2 ? 'box' : 'box tint'), t0, funnel ? 'gx' : 'rise', funnel ? '--o:50% 50%' : '') + A(T(280, y + (n ? 22 : 30), t, 'lab b') + (n ? T(280, y + 39, n, 'lab faint') : ''), t0 + 0.1); });
    return [W, H, g];
  },
  funnel(a) { return R.stack(a, true); },
  // bottom level listed first
  pyramid(a) {
    const it = items(a).map(parts), n = it.length, W = 560, H = n * 52 + 16, st = stepOf(n, 0.16, 0.9); let g = '';   // built from the base upwards
    it.forEach(([t, nt], i) => { const r = n - 1 - i, y = 8 + r * 52, wTop = 150 + r * (370 / n), wBot = 150 + (r + 1) * (370 / n), t0 = f2(i * st);
      g += A(`<path d="M${280 - wTop / 2} ${y} L${280 + wTop / 2} ${y} L${280 + wBot / 2} ${y + 48} L${280 - wBot / 2} ${y + 48} Z" class="${i % 2 ? 'box' : 'box tint'}"/>`, t0, 'rise') + A(T(280, y + (nt ? 22 : 29), t, 'lab b') + (nt ? T(280, y + 38, nt, 'lab faint') : ''), t0 + 0.1); });
    return [W, H, g];
  },
  // C1/C2|R1/R2 ; cell ; cell ; cell ; cell   (cell = title|note)
  grid(a) {
    const it = items(a), [cols, rows] = parts(it[0]).map(s => s.split('/').map(x => x.trim())), cells = it.slice(1).map(parts);
    const W = 560, H = 290, x0 = 120, y0 = 34, cw = 210, ch = 118; let g = '';
    // the headings first, then the cells in reading order
    cols.forEach((c, i) => g += A(T(x0 + cw / 2 + i * cw, 22, c, 'lab b'), i * 0.08));
    rows.forEach((r, j) => g += A(lines(60, y0 + ch / 2 + j * ch, r, 14, 'lab b', 14, 2), 0.12 + j * 0.08));
    cells.forEach(([t, n], k) => { const i = k % 2, j = Math.floor(k / 2), x = x0 + i * cw, y = y0 + j * ch, t0 = f2(0.3 + k * 0.16);
      g += A(box(x + 3, y + 3, cw - 6, ch - 6, (i + j) % 2 ? 'box' : 'box tint', 6), t0) + A(lines(x + cw / 2, y + (n ? 42 : 58), t, 24, 'lab b', 15, 2) + (n ? lines(x + cw / 2, y + 80, n, 30, 'lab faint', 13, 2) : ''), t0 + 0.08); });
    return [W, H, g];
  },
  // Left|Right ; item@0..1 ; ...
  scale(a) {
    const it = items(a), [l, r] = parts(it[0]), pts = it.slice(1).map(s => { const m = s.match(/^(.*)@\s*([\d.]+)$/); return m ? [m[1].trim(), +m[2]] : null; }).filter(Boolean);
    const X = v => 40 + v * 480, srt = pts.sort((p, q) => p[1] - q[1]), lane = lanes(srt.map(p => X(p[1])), 4, 120), LY = [-40, 50, -96, 106];
    const up = Math.max(0, ...lane.map(k => LY[k] < 0 ? -LY[k] : 0)), down = Math.max(0, ...lane.map(k => LY[k] > 0 ? LY[k] : 0)), y = up + 40, W = 560, H = y + down + 70;
    let g = `<defs><linearGradient id="dsg"><stop offset="0" class="g0"/><stop offset="1" class="g1"/></linearGradient></defs>` + A(`<rect x="40" y="${y - 6}" width="480" height="12" rx="6" fill="url(#dsg)"/>`, 0, 'gx', '--o:0 50%;--du:.9s') + A(T(40, H - 8, '◀ ' + l, 'lab b', 'start'), 0.05) + A(T(520, H - 8, r + ' ▶', 'lab b', 'end'), 0.75);
    // the bar sweeps from one pole to the other and each position appears as the sweep passes
    srt.forEach(([t, v], i) => { const d = LY[lane[i]], isUp = d < 0, ty = y + d, t0 = f2(0.12 + v * 0.8);
      g += A(`<line x1="${X(v)}" y1="${y}" x2="${X(v)}" y2="${isUp ? ty + 20 : ty - 14}" class="dash"/>`, t0 + 0.08, 'gy', isUp ? '--o:50% 100%' : '--o:50% 0') + A(`<circle cx="${X(v)}" cy="${y}" r="7" class="dot s"/>`, t0) + A(lines(Math.min(Math.max(X(v), 66), 494), isUp ? ty - 8 : ty, t, 19, 'lab', 13, 3), t0 + 0.14); });
    return [W, H, g];
  },
  // unit ; Label=value ; ...  horizontal bars
  bars(a) {
    const it = items(a), unit = it[0], rows = it.slice(1).map(s => { const i = s.lastIndexOf('='); return [s.slice(0, i).trim(), +s.slice(i + 1).replace(/[, ]/g, '')]; });
    const mx = Math.max(...rows.map(r => Math.abs(r[1]))) || 1, W = 560, rh = 30, H = rows.length * rh + 44, st = stepOf(rows.length, 0.1, 0.8), ez = '--du:.9s;--ez:cubic-bezier(.22,1,.36,1)'; let g = '';
    // each bar grows from the baseline, its value riding on the end of the bar and counting up to the figure
    rows.forEach(([l, v], i) => { const y = 14 + i * rh, w = Math.abs(v) / mx * 300, t0 = f2(i * st);
      g += A(T(176, y + 15, l, 'lab', 'end'), t0) + A(`<rect x="186" y="${y + 2}" width="${Math.max(w, 2)}" height="18" rx="4" class="fillA solid"/>`, t0 + 0.05, 'gx', '--o:0 50%;' + ez)
        + A(T(192 + w, y + 16, v.toLocaleString('en-CA'), 'lab b', 'start', ` data-count="${v}"`), t0 + 0.05, 'slide', `--tx:${(-w).toFixed(1)}px;${ez}`); });
    return [W, H, g + A(T(186, H - 8, unit, 'al', 'start'), f2(rows.length * st + 0.3))];
  },
  // A|B|A only|both|B only
  venn(a) {
    // the two circles slide in from either side until they overlap; the shared part is named last
    const [P, Q, a1, ab, b1] = parts(a), W = 560, H = 260; let g = A(`<circle cx="215" cy="135" r="110" class="fillA v"/>`, 0, 'slide', '--tx:-70px;--du:1s') + A(`<circle cx="345" cy="135" r="110" class="fillB v"/>`, 0, 'slide', '--tx:70px;--du:1s');
    g += A(T(160, 22, P, 'lab b') + T(400, 22, Q, 'lab b'), 0.35) + A(lines(160, 128, a1 || '', 16, 'lab', 14), 0.6) + A(lines(280, 128, ab || '', 11, 'lab b', 14), 1.0) + A(lines(400, 128, b1 || '', 16, 'lab', 14), 0.6);
    return [W, H, g];
  },
  // outermost first: Label|note ; ...
  nest(a) {
    const it = items(a).map(parts), n = it.length, W = 560, H = 300; let g = '';
    it.forEach(([t, nt], i) => { const rx = 260 - i * (220 / n), ry = 140 - i * (118 / n), cy = 150 + i * 10, t0 = f2(i * stepOf(n, 0.2, 0.9));   // outermost first, each set settling inside the one before
      g += A(`<ellipse cx="280" cy="${cy}" rx="${rx}" ry="${ry}" class="${i % 2 ? 'box' : 'box tint'}"/>`, t0, 'pop', '--s0:.85') + A(T(280, cy - ry + 22, t, 'lab b') + (nt ? T(280, cy - ry + 37, nt, 'lab faint') : ''), t0 + 0.12); });
    return [W, H, g];
  },
  // FEN piece placement | highlighted squares (e4 d5 …)
  chess(a) {
    const [fen, hl] = parts(a), S = 32, W = 300, H = 300, mark = new Set((hl || '').split(/[\s,]+/).filter(Boolean));
    const G = { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟', k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
    let g = ''; fen.split('/').forEach((row, r) => { let c = 0; for (const ch of row) { if (/\d/.test(ch)) { c += +ch; continue; } g += A(`<text x="${22 + c * S + S / 2}" y="${8 + r * S + 25}" text-anchor="middle" class="pc ${ch === ch.toUpperCase() ? 'w' : 'k'}">${G[ch]}&#xFE0E;</text>`, f2(0.4 + (r < 4 ? r : 7 - r) * 0.07 + c * 0.015), 'drop'); c++; } });
    let sq = ''; for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const name = 'abcdefgh'[c] + (8 - r); sq += A(`<rect x="${22 + c * S}" y="${8 + r * S}" width="${S}" height="${S}" class="${mark.has(name) ? 'sq hl' : (r + c) % 2 ? 'sq dk' : 'sq lt'}"/>`, f2((7 - r + c) * 0.02), 'fade'); }
    for (let i = 0; i < 8; i++) sq += A(T(22 + i * S + S / 2, 8 + 8 * S + 14, 'abcdefgh'[i], 'al') + T(12, 8 + i * S + 21, String(8 - i), 'al'), 0.3);
    return [W, H, sq + g, 'chess'];
  },
  // word|sound or note|meaning ; ...  big word cards
  words(a) {
    const it = items(a).map(parts), long = it.some(([w]) => w.length > 13), per = long ? 2 : it.length > 4 ? 3 : it.length, rows = Math.ceil(it.length / per), cw = 540 / per, W = 560, H = rows * 112 + 8; let g = '';
    it.forEach(([w, s, m], i) => { const x = 10 + (i % per) * cw, y = 6 + Math.floor(i / per) * 112, t0 = f2(i * stepOf(it.length, 0.12, 0.9));
      g += A(box(x + 4, y, cw - 8, 102, 'box tint'), t0, 'rise') + A((long ? lines(x + cw / 2, y + 26, w, Math.floor(cw / 8.6), 'mid', 17, 2) : T(x + cw / 2, y + 38, w, 'big')) + (s ? T(x + cw / 2, y + (long && wrapT(w, Math.floor(cw / 8.6)).length > 1 ? 68 : 62), s, 'lab faint') : '') + (m ? lines(x + cw / 2, y + (long && wrapT(w, Math.floor(cw / 8.6)).length > 1 ? 86 : (s ? 82 : 66)), m, Math.floor(cw / 8.2), 'lab b', 14, 2) : ''), t0 + 0.1); });
    return [W, H, g];
  },
  // root=meaning:word,word,word ; ...
  roots(a) {
    const it = items(a).map(s => { const m = s.match(/^([^=]+)=([^:]+):(.*)$/); return m ? [m[1].trim(), m[2].trim(), m[3].split(',').map(x => x.trim()).filter(Boolean)] : null; }).filter(Boolean);
    const per = Math.min(it.length, 4), rows = Math.ceil(it.length / per), cw = 540 / per, W = 560, rowH = 70 + 22 * Math.max(...it.map(r => r[2].length)), H = rows * rowH + 8; let g = '';
    it.forEach(([r, m, ws], i) => { const x = 10 + (i % per) * cw + cw / 2, y = 6 + Math.floor(i / per) * rowH, t0 = f2(i * 0.16);
      g += A(box(x - cw / 2 + 8, y, cw - 16, 46, 'box tint'), t0) + A(T(x, y + 21, r, 'lab b') + T(x, y + 37, m, 'lab faint'), t0 + 0.06);
      ws.forEach((w, k) => { g += A(T(x, y + 66 + k * 22, w, 'lab', 'middle', ` dy="0"`), t0 + 0.25 + k * 0.08, 'drop'); }); });
    return [W, H, g];
  },
  // P∧Q ; P∨Q ; P→Q ; ¬P ; P↔Q  (two variables, P and Q)
  truth(a) {
    const cols = items(a), F = { 'P∧Q': (p, q) => p && q, 'P∨Q': (p, q) => p || q, 'P→Q': (p, q) => !p || q, 'Q→P': (p, q) => !q || p, '¬P': p => !p, '¬Q': (p, q) => !q, 'P↔Q': (p, q) => p === q, '¬Q→¬P': (p, q) => q || !p, '¬(P∧Q)': (p, q) => !(p && q), '¬P∨¬Q': (p, q) => !p || !q, 'P∨¬P': () => true, 'P∧¬P': () => false };
    const heads = ['P', 'Q', ...cols.filter(c => F[c])], cw = Math.min(90, 540 / heads.length), W = 560, H = 5 * 34 + 14, x0 = (W - cw * heads.length) / 2; let g = '';
    heads.forEach((h, i) => g += A(box(x0 + i * cw + 2, 6, cw - 4, 30, 'box tint', 5) + T(x0 + i * cw + cw / 2, 26, h, 'lab b'), i * 0.05));   // then the rows fill in one at a time
    [[1, 1], [1, 0], [0, 1], [0, 0]].forEach(([p, q], r) => heads.forEach((h, i) => { const v = h === 'P' ? p : h === 'Q' ? q : F[h](!!p, !!q) ? 1 : 0;
      g += A(T(x0 + i * cw + cw / 2, 64 + r * 34, v ? 'T' : 'F', v ? 'lab b tt' : 'lab ff'), f2(0.35 + r * 0.2 + i * 0.04), 'type'); }));
    return [W, H, g];
  },
  // Root ; Branch label|leaf ; ...  (one level)  or Root ; A|leaf > sub|leaf …
  branch(a) {
    const it = items(a), root = it[0], br = it.slice(1).map(parts), n = br.length, W = 560, H = Math.max(190, n * 80 + 20); let g = A(box(10, H / 2 - 28, 130, 56, 'box tint'), 0) + A(lines(75, H / 2 - 4, root, 16, 'lab b', 14, 2), 0.06);
    // the choice first, then each branch grows out to its outcome
    br.forEach(([l, leaf], i) => { const y = (i + 0.5) * H / n, t0 = f2(0.25 + i * stepOf(n, 0.18, 0.7)); g += A(`<path d="M140 ${H / 2} C 210 ${H / 2}, 210 ${y}, 300 ${y}" class="arrow" fill="none"/>`, t0, 'line', '--du:.55s') + A(T(306, y - 31, l, 'lab faint', 'start'), t0 + 0.3) + A(box(300, y - 24, 250, 48), t0 + 0.35) + A(lines(425, y + 5 - (wrapT(leaf || '', 34).length - 1) * 7, leaf || '', 34, 'lab', 14, 2), t0 + 0.42); });
    return [W, H, g];
  },
  // Account|debit,debit|credit,credit ; ...  T-accounts
  ledger(a) {
    const it = items(a).map(s => { const [n, d, c] = parts(s); return [n, (d || '').split('/').map(x => x.trim()).filter(Boolean), (c || '').split('/').map(x => x.trim()).filter(Boolean)]; });
    const per = Math.min(it.length, 3), cw = 540 / per, rows = Math.ceil(it.length / per), rh = 70 + 20 * Math.max(...it.map(r => Math.max(r[1].length, r[2].length), 1)), W = 560, H = rows * rh + 6; let g = '';
    it.forEach(([n, d, c], i) => { const x = 10 + (i % per) * cw, y = 6 + Math.floor(i / per) * rh, m = x + cw / 2, t0 = f2(i * 0.3);
      // the T is drawn (name, top bar, centre line), then the entries are written in, row by row
      g += A(T(m, y + 16, n, 'lab b'), t0) + A(`<line x1="${x + 12}" y1="${y + 26}" x2="${x + cw - 12}" y2="${y + 26}" class="ax"/>`, t0 + 0.05, 'gx', '--o:50% 50%') + A(`<line x1="${m}" y1="${y + 26}" x2="${m}" y2="${y + rh - 14}" class="ax"/>`, t0 + 0.2, 'gy', '--o:50% 0') + A(T(x + 16, y + 42, 'Debit', 'al', 'start') + T(x + cw - 16, y + 42, 'Credit', 'al', 'end'), t0 + 0.25);
      d.forEach((t, k) => g += A(T(m - 8, y + 62 + k * 20, t, 'lab', 'end'), t0 + 0.4 + k * 0.16, 'type')); c.forEach((t, k) => g += A(T(m + 8, y + 62 + k * 20, t, 'lab', 'start'), t0 + 0.48 + k * 0.16, 'type')); });
    return [W, H, g];
  },
  // Label=+100 ; Label=-40 ; Label=60=  (a trailing '=' marks a running total)
  waterfall(a) {
    const it = items(a).map(s => { const tot = s.endsWith('='), t = tot ? s.slice(0, -1) : s, i = t.lastIndexOf('='); return [t.slice(0, i).trim(), +t.slice(i + 1).replace(/[, ]/g, ''), tot]; });
    let run = 0, mx = 0; it.forEach(([, v, tot]) => { run = tot ? v : run + v; mx = Math.max(mx, run, tot ? v : run - v); });
    const W = 560, H = 250, base = 200, sc = 160 / (mx || 1), bw = Math.min(70, 500 / it.length - 12); run = 0; let g = A(`<line x1="20" y1="${base}" x2="540" y2="${base}" class="ax"/>`, 0, 'line', '--du:.6s');
    // left to right: totals rise from the baseline, each change drops into place from the bar before it
    const st = stepOf(it.length, 0.22, 1.2);
    it.forEach(([l, v, tot], i) => { const x = 30 + i * (500 / it.length), from = tot ? 0 : run, to = tot ? v : run + v, t0 = f2(0.2 + i * st); run = to;
      const y = base - Math.max(from, to) * sc, h = Math.max(Math.abs(to - from) * sc, 2);
      g += A(`<rect x="${x}" y="${y}" width="${bw}" height="${h}" class="${tot ? 'fillC solid' : v < 0 ? 'fillB solid' : 'fillA solid'}"/>`, t0, tot || i === 0 ? 'gy' : 'drop', '--o:50% 100%') + A(T(x + bw / 2, y - 6, (v > 0 && !tot ? '+' : '') + v.toLocaleString('en-CA'), 'lab b', 'middle', ` data-count="${v}"`), t0 + 0.12) + A(lines(x + bw / 2, base + 16, l, Math.floor(bw / 5.8), 'al', 12, 2), t0); });
    return [W, H, g];
  },
};

export function diagram(v) {
  const r = R[v.kind] && R[v.kind](v.arg);
  if (!r) return '';
  const [W, H, g, cls] = r;
  return `<figure class="econ dg ${cls || ''}"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(v.title || '')}"><defs><marker id="dah" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 0L10 5L0 10z" class="ahd"/></marker></defs>${g}</svg><figcaption>${v.title ? `<b>${esc(v.title)}${/[.?!]$/.test(v.title) ? '' : '.'}</b> ` : ''}${esc(v.cap || '')}</figcaption></figure>`;
}
