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
    const ranges = it.some(d => d.e != null), W = 560, L = ranges ? Math.min(230, Math.max(90, 20 + 7.1 * Math.max(...it.map(d => d.l.length)))) : 150, Rr = 540, X = v => L + (v - lo) / span * (Rr - L);
    if (ranges) {
      const rh = 26, H = 40 + it.length * rh + 24;
      let g = '';
      let gi = 0; for (let t = Math.ceil(lo / step) * step; t <= hi; t += step, gi++) g += A(`<line x1="${X(t)}" y1="30" x2="${X(t)}" y2="${H - 26}" class="dash"/>`, gi * 0.04, 'gy', '--o:50% 100%') + A(T(X(t), H - 8, yr(t), 'al'), gi * 0.04);
      const st = stepOf(it.length, 0.1, 0.8);
      // each life or period: its name, then its bar grows from the start year to the end year
      it.forEach((d, i) => { const y = 40 + i * rh, t0 = 0.15 + i * st; g += A(T(L - 10, y + 5, d.l.length > 30 ? d.l.slice(0, 29) + '…' : d.l, 'lab', 'end'), t0);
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
      const ln = wrapT(l, 27, 2); g += A(ln.map((x, k) => T(176, y + 15 + (k - (ln.length - 1) / 2) * 13, x, 'lab', 'end')).join(''), t0) + A(`<rect x="186" y="${y + 2}" width="${Math.max(w, 2)}" height="18" rx="4" class="fillA solid"/>`, t0 + 0.05, 'gx', '--o:0 50%;' + ez)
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
    const it = items(a).map(parts), long = it.some(([w]) => w.length > 13), per = long ? 2 : it.length > 4 ? 3 : it.length, rows = Math.ceil(it.length / per), cw = 540 / per, W = 560, H = rows * 126 + 8; let g = '';
    it.forEach(([w, s, m], i) => { const x = 10 + (i % per) * cw, y = 6 + Math.floor(i / per) * 126, t0 = f2(i * stepOf(it.length, 0.12, 0.9));
      g += A(box(x + 4, y, cw - 8, 116, 'box tint'), t0, 'rise') + A((long ? lines(x + cw / 2, y + 26, w, Math.floor(cw / 8.6), 'mid', 17, 2) : T(x + cw / 2, y + 38, w, 'big')) + (s ? T(x + cw / 2, y + (long && wrapT(w, Math.floor(cw / 8.6)).length > 1 ? 68 : 62), s, 'lab faint') : '') + (m ? lines(x + cw / 2, y + (long && wrapT(w, Math.floor(cw / 8.6)).length > 1 ? 86 : (s ? 82 : 66)), m, Math.floor(cw / 7.6), 'lab b', 14, s ? 2 : 3) : ''), t0 + 0.1); });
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

// ---- the same diagrams for a narrow space (a phone, or the panel beside a lesson): 350 units wide, read top to bottom ----
const cw13 = w => Math.floor(w / 7.1);   // letters that fit a width at 13px
// a box as tall as its words: [svg, height]
const card = (x, y, w, t, n, cls, t0, ty = {}, st = '') => { const a = wrapT(t || '', cw13(w - 22), 3), b = n ? wrapT(n, Math.floor((w - 22) / 6.2), 4) : [], h = 20 + a.length * 17 + (b.length ? b.length * 15 + 3 : 0), mid = x + w / 2;
  return [A(box(x, y, w, h, cls), t0, ty, st) + A(a.map((s, i) => T(mid, y + 23 + i * 17, s, 'lab b')).join('') + b.map((s, i) => T(mid, y + 24 + a.length * 17 + i * 15, s, 'lab faint')).join(''), t0 + 0.08), h]; };
const NR = {
  dates(a) {
    const NOW = 2026, it = items(a).map(s => { const [l, s0, e0] = parts(s); return { l, s: +s0, e: e0 === 'now' ? NOW : e0 ? +e0 : null, open: e0 === 'now' }; }).filter(d => !isNaN(d.s)); if (!it.length) return null;
    if (it.some(d => d.e != null)) {
      const lo = Math.min(...it.map(d => d.s)), hi = Math.max(...it.map(d => d.e ?? d.s)), span = Math.max(hi - lo, 4), X = v => 6 + (v - lo) / span * 338, st = stepOf(it.length, 0.1, 0.8); let y = 6, g = '';
      it.forEach((d, i) => { const t0 = f2(i * st), yrs = d.e != null ? `${yr(d.s)} to ${d.open ? 'now' : yr(d.e)}` : yr(d.s), ln = wrapT(d.l, 46 - yrs.length, 2);
        g += A(ln.map((s, k) => T(6, y + 14 + k * 16, s, 'lab b', 'start')).join('') + T(344, y + 14, yrs, 'lab faint', 'end'), t0); y += 20 + (ln.length - 1) * 16;
        g += `<rect x="6" y="${y}" width="338" height="10" rx="5" class="trk"/>` + (d.e != null ? A(`<rect x="${X(d.s)}" y="${y}" width="${Math.max(X(d.e) - X(d.s), 5)}" height="10" rx="5" class="${d.open ? 'fillA open' : 'fillA solid'}"/>`, t0 + 0.06, 'gx', '--o:0 50%;--du:.8s') : A(`<circle cx="${X(d.s)}" cy="${y + 5}" r="6" class="dot d"/>`, t0 + 0.06)); y += 24; });
      return [350, y, g];
    }
    const pts = it.sort((p, q) => p.s - q.s), st = stepOf(pts.length, 0.14, 1.1); let y = 10, g = '', marks = '';
    pts.forEach((p, i) => { const ln = wrapT(p.l, cw13(262), 3), t0 = f2(i * st); marks += A(`<circle cx="76" cy="${y + 11}" r="5.5" class="dot d"/>`, t0) + A(T(62, y + 16, yr(p.s), 'lab b', 'end') + ln.map((s, k) => T(92, y + 16 + k * 16, s, 'lab', 'start')).join(''), t0 + 0.08); y += 20 + ln.length * 16; });
    return [350, y, A(`<line x1="76" y1="16" x2="76" y2="${y - 12}" class="ax"/>`, 0, 'line', '--du:1.1s') + marks];
  },
  flow(a, loop) {
    const it = items(a).map(parts), w = loop ? 300 : 340, st = stepOf(it.length, 0.24, 1.4); let y = 4, g = '', first = 0, last = 0;
    it.forEach(([t, n], i) => { const t0 = f2(i * st), [s, h] = card(5, y, w, t, n, 'box', t0); g += s; if (!i) first = y + h / 2; last = y + h / 2; y += h; if (i < it.length - 1) { g += A(arrow(5 + w / 2, y + 3, 5 + w / 2, y + 22), t0 + st * 0.6, 'line', '--du:.35s'); y += 25; } });
    if (loop) g += A(`<path d="M${8 + w} ${last} H336 V${first} H${12 + w}" class="arrow" fill="none" marker-end="url(#dah)"/>`, f2(it.length * st), 'line', '--du:.8s');
    return [350, y + 6, g];
  },
  cycle(a) { return NR.flow(a, true); },
  stack(a, funnel) {
    const it = items(a).map(parts), st = stepOf(it.length, 0.14, 0.9); let y = 4, g = '';
    it.forEach(([t, n], i) => { const inset = funnel ? i * (70 / Math.max(it.length - 1, 1)) : 0, [s, h] = card(5 + inset, y, 340 - 2 * inset, t, n, i % 2 ? 'box' : 'box tint', f2((funnel ? i : it.length - 1 - i) * st), funnel ? { rect: 'gx' } : { rect: 'rise' }, funnel ? '--o:50% 50%' : ''); g += s; y += h + 7; });
    return [350, y, g];
  },
  funnel(a) { return NR.stack(a, true); },
  pyramid(a) {
    const it = items(a).map(parts).reverse(), n = it.length, st = stepOf(n, 0.16, 0.9); let y = 4, g = '';
    it.forEach(([t, nt], i) => { const w = 180 + i * (160 / Math.max(n - 1, 1)), [s, h] = card(175 - w / 2, y, w, t, nt, i % 2 ? 'box' : 'box tint', f2((n - 1 - i) * st), { rect: 'rise' }); g += s; y += h + 5; });
    return [350, y, g];
  },
  grid(a) {
    const it = items(a), [cols, rows] = parts(it[0]).map(s => s.split('/').map(x => x.trim())), cells = it.slice(1).map(parts), W = 170; let y = 4, g = '';
    const hd = cols.map(c => wrapT(c, 23, 2)), hh = Math.max(...hd.map(x => x.length)); hd.forEach((ln, i) => { g += A(ln.map((s, k) => T(5 + W / 2 + i * W, y + 15 + k * 16, s, 'lab b')).join(''), i * 0.08); }); y += hh * 16 + 8;
    rows.forEach((rw, j) => { const pair = cells.slice(j * 2, j * 2 + 2), t0 = f2(0.2 + j * 0.3); g += A(T(7, y + 15, rw, 'lab faint', 'start'), t0); y += 22;
      const L = pair.map(([t, n]) => [wrapT(t || '', 21, 3), n ? wrapT(n, 24, 5) : []]), h = Math.max(...L.map(([p, q]) => 20 + p.length * 17 + (q.length ? q.length * 15 + 3 : 0)));
      L.forEach(([p, q], i) => { const x = 5 + i * W, m = x + W / 2; g += A(box(x + 2, y, W - 4, h, (i + j) % 2 ? 'box' : 'box tint', 7), t0 + i * 0.14) + A(p.map((s, k) => T(m, y + 23 + k * 17, s, 'lab b')).join('') + q.map((s, k) => T(m, y + 24 + p.length * 17 + k * 15, s, 'lab faint')).join(''), t0 + 0.08 + i * 0.14); }); y += h + 10; });
    return [350, y, g];
  },
  scale(a) {
    const it = items(a), [l, r] = parts(it[0]), pts = it.slice(1).map(s => { const m = s.match(/^(.*)@\s*([\d.]+)$/); return m ? [m[1].trim(), +m[2]] : null; }).filter(Boolean).sort((p, q) => p[1] - q[1]);
    const LN = pts.map(([t]) => wrapT(t, cw13(290), 3)), need = LN.reduce((s, x) => s + x.length * 16 + 14, 0), top = 32, span = Math.max(need, 150); let free = top, g = '';
    const ys = pts.map(([, v], i) => { const y = Math.max(free, top + v * span * 0.92); free = y + LN[i].length * 16 + 12; return y; }), bot = Math.max(free, top + span) + 4;
    g = `<defs><linearGradient id="dsv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="g0"/><stop offset="1" class="g1"/></linearGradient></defs>` + A(T(6, 16, l, 'lab b', 'start'), 0) + A(`<rect x="10" y="${top - 6}" width="12" height="${bot - top}" rx="6" fill="url(#dsv)"/>`, 0, 'gy', '--o:50% 0;--du:.9s') + A(T(6, bot + 16, r, 'lab b', 'start'), 0.75);
    pts.forEach(([, v], i) => { const t0 = f2(0.12 + v * 0.8); g += A(`<circle cx="16" cy="${ys[i] + 8}" r="7" class="dot s"/>`, t0) + A(LN[i].map((s, k) => T(38, ys[i] + 13 + k * 16, s, 'lab', 'start')).join(''), t0 + 0.1); });
    return [350, bot + 24, g];
  },
  bars(a) {
    const it = items(a), rows = it.slice(1).map(s => { const i = s.lastIndexOf('='); return [s.slice(0, i).trim(), +s.slice(i + 1).replace(/[, ]/g, '')]; }), mx = Math.max(...rows.map(r => Math.abs(r[1]))) || 1, st = stepOf(rows.length, 0.1, 0.8), ez = '--du:.9s;--ez:cubic-bezier(.22,1,.36,1)';
    const vw = Math.max(...rows.map(r => r[1].toLocaleString('en-CA').length)) * 8 + 12, full = 340 - vw; let y = 2, g = '';
    rows.forEach(([l, v], i) => { const ln = wrapT(l, 46, 2), w = Math.abs(v) / mx * full, t0 = f2(i * st); g += A(ln.map((s, k) => T(5, y + 14 + k * 15, s, 'lab', 'start')).join(''), t0); y += 5 + ln.length * 15;
      g += A(`<rect x="5" y="${y}" width="${Math.max(w, 2)}" height="16" rx="4" class="fillA solid"/>`, t0 + 0.05, 'gx', '--o:0 50%;' + ez) + A(T(12 + w, y + 13, v.toLocaleString('en-CA'), 'lab b', 'start', ` data-count="${v}"`), t0 + 0.05, 'slide', `--tx:${(-w).toFixed(1)}px;${ez}`); y += 24; });
    return [350, y + 18, g + A(T(5, y + 10, it[0], 'lab faint', 'start'), f2(rows.length * st + 0.3))];
  },
  venn(a) {
    const [P, Q, a1, ab, b1] = parts(a), head = Math.max(wrapT(P, 22, 2).length, wrapT(Q, 22, 2).length), y0 = head * 16 + 8, cy = y0 + 100; const mid = (x, t, n, cls) => { const ln = wrapT(t || '', n, 6); return ln.map((s, k) => T(x, cy + 5 + (k - (ln.length - 1) / 2) * 15, s, cls)).join(''); };
    return [350, y0 + 206, A(`<circle cx="118" cy="${cy}" r="98" class="fillA v"/>`, 0, 'slide', '--tx:-50px;--du:1s') + A(`<circle cx="232" cy="${cy}" r="98" class="fillB v"/>`, 0, 'slide', '--tx:50px;--du:1s') + A(lines(88, 15, P, 22, 'lab b', 16, 2) + lines(262, 15, Q, 22, 'lab b', 16, 2), 0.35) + A(mid(76, a1, 14, 'lab') + mid(274, b1, 14, 'lab'), 0.6) + A(mid(175, ab, 10, 'lab b'), 1)];
  },
  nest(a) {
    const it = items(a).map(parts), n = it.length, st = stepOf(n, 0.2, 0.9), D = it.map(([t, nt], i) => { const w = 340 - i * 20; return [wrapT(t, cw13(w - 20), 2), nt ? wrapT(nt, Math.floor((w - 20) / 6.2), 3) : []]; }), hh = D.map(([p, q]) => 14 + p.length * 17 + q.length * 15 + 6), tot = hh.reduce((x, y) => x + y, 0) + n * 9; let y = 4, g = '';
    it.forEach((_, i) => { const x = 5 + i * 10, w = 340 - i * 20, t0 = f2(i * st); g += A(box(x, y, w, tot - (y - 4) - i * 9, i % 2 ? 'box' : 'box tint', 12), t0, 'pop', '--s0:.9') + A(D[i][0].map((s, k) => T(175, y + 21 + k * 17, s, 'lab b')).join('') + D[i][1].map((s, k) => T(175, y + 21 + D[i][0].length * 17 + k * 15, s, 'lab faint')).join(''), t0 + 0.12); y += hh[i]; });
    return [350, tot + 10, g];
  },
  words(a) {
    const it = items(a).map(parts), per = it.some(([w, , m]) => w.length > 14 || (m || '').length > 44) ? 1 : 2, cw = 340 / per, st = stepOf(it.length, 0.12, 0.9); let y = 4, g = '';
    for (let i = 0; i < it.length; i += per) { const row = it.slice(i, i + per).map(([w, s, m]) => [wrapT(w, Math.floor(cw / (w.length > 14 ? 9.5 : 12.5)), 2), s ? wrapT(s, Math.floor((cw - 14) / 6.4), 2) : [], m ? wrapT(m, cw13(cw - 16), 4) : [], w.length > 14]), h = Math.max(...row.map(([p, q, z]) => 18 + p.length * 23 + q.length * 15 + z.length * 16 + 2));
      row.forEach(([p, q, z, sm], k) => { const x = 5 + k * cw, m = x + cw / 2, t0 = f2((i + k) * st); let v = y + 28; g += A(box(x + 3, y, cw - 6, h, 'box tint'), t0, 'rise') + A(p.map((s, n) => T(m, v + n * 23, s, sm ? 'mid' : 'big')).join('') + q.map((s, n) => T(m, v + p.length * 23 - 4 + n * 15, s, 'lab faint')).join('') + z.map((s, n) => T(m, v + p.length * 23 - 3 + q.length * 15 + n * 16, s, 'lab b')).join(''), t0 + 0.1); }); y += h + 7; }
    return [350, y, g];
  },
  roots(a) {
    const it = items(a).map(s => { const m = s.match(/^([^=]+)=([^:]+):(.*)$/); return m ? [m[1].trim(), m[2].trim(), m[3].split(',').map(x => x.trim()).filter(Boolean)] : null; }).filter(Boolean); let y = 4, g = '';
    for (let i = 0; i < it.length; i += 2) { const row = it.slice(i, i + 2); row.forEach(([rt, m, ws], k) => { const c = 90 + k * 170, t0 = f2((i + k) * 0.16), mm = wrapT(m, 25, 2); g += A(box(c - 80, y, 160, 30 + mm.length * 15, 'box tint'), t0) + A(T(c, y + 20, rt, 'lab b') + mm.map((s, n) => T(c, y + 36 + n * 15, s, 'lab faint')).join(''), t0 + 0.06); ws.forEach((w, n) => { g += A(T(c, y + 82 + n * 20, w, 'lab'), t0 + 0.25 + n * 0.08, 'drop'); }); }); y += 74 + 20 * Math.max(...row.map(r => r[2].length)) + 10; }
    return [350, y, g];
  },
  truth(a) { const n = items(a).length + 2, cw = Math.min(80, 340 / n), [, H, g] = R.truth(a), old = Math.min(90, 540 / n), x0 = (560 - old * n) / 2, k = cw / old; const X = v => (((v - x0) * k) + (350 - cw * n) / 2).toFixed(1); return [350, H, g.replace(/ x="([\d.]+)"/g, (m, v) => ` x="${X(+v)}"`).replace(/ width="([\d.]+)"/g, (m, v) => ` width="${(v * k).toFixed(1)}"`)]; },
  branch(a) {
    const it = items(a), br = it.slice(1).map(parts); let [g, h] = card(5, 4, 340, it[0], '', 'box tint', 0), y = 4 + h; const top = y;
    br.forEach(([l, leaf], i) => { const t0 = f2(0.25 + i * stepOf(br.length, 0.18, 0.7)), ln = wrapT(l || '', 46, 2), b0 = y + 12 + ln.length * 16; const lw = wrapT(leaf || '', cw13(283), 3), H2 = 18 + lw.length * 17;
      g += A(`<path d="M20 ${i ? y - 20 : top} V${b0 + H2 / 2} H36" class="arrow" fill="none" marker-end="url(#dah)"/>`, t0, 'line', '--du:.5s') + A(ln.map((x, k) => T(40, y + 20 + k * 16, x, 'lab faint', 'start')).join(''), t0 + 0.15) + A(box(40, b0, 305, H2), t0 + 0.2) + A(lw.map((x, k) => T(192, b0 + 22 + k * 17, x, 'lab')).join(''), t0 + 0.28); y = b0 + H2; });
    return [350, y + 6, g];
  },
  ledger(a) {
    const it = items(a).map(s => { const [n, d, c] = parts(s); return [n, (d || '').split('/').map(x => x.trim()).filter(Boolean), (c || '').split('/').map(x => x.trim()).filter(Boolean)]; }); let y = 2, g = '';
    it.forEach(([n, d, c], i) => { const t0 = f2(i * 0.3), rows = Math.max(d.length, c.length, 1), D = d.map(x => wrapT(x, 23, 2)), C = c.map(x => wrapT(x, 23, 2)), rh = Array.from({ length: rows }, (_, k) => Math.max((D[k] || []).length, (C[k] || []).length, 1) * 15 + 6), h = 52 + rh.reduce((p, q) => p + q, 0);
      g += A(T(175, y + 16, n, 'lab b'), t0) + A(`<line x1="10" y1="${y + 26}" x2="340" y2="${y + 26}" class="ax"/>`, t0 + 0.05, 'gx', '--o:50% 50%') + A(`<line x1="175" y1="${y + 26}" x2="175" y2="${y + h - 6}" class="ax"/>`, t0 + 0.2, 'gy', '--o:50% 0') + A(T(10, y + 42, 'Debit', 'lab faint', 'start') + T(340, y + 42, 'Credit', 'lab faint', 'end'), t0 + 0.25);
      let v = y + 62; rh.forEach((q, k) => { if (D[k]) g += A(D[k].map((s, z) => T(167, v + z * 15, s, 'lab', 'end')).join(''), t0 + 0.4 + k * 0.16, 'type'); if (C[k]) g += A(C[k].map((s, z) => T(183, v + z * 15, s, 'lab', 'start')).join(''), t0 + 0.48 + k * 0.16, 'type'); v += q; }); y += h + 8; });
    return [350, y, g];
  },
  waterfall(a) {
    const it = items(a).map(s => { const tot = s.endsWith('='), t = tot ? s.slice(0, -1) : s, i = t.lastIndexOf('='); return [t.slice(0, i).trim(), +t.slice(i + 1).replace(/[, ]/g, ''), tot]; }); let run = 0, mx = 0, mn = 0; it.forEach(([, v, tot]) => { run = tot ? v : run + v; mx = Math.max(mx, run); mn = Math.min(mn, run); });
    const X = v => 5 + (v - mn) / ((mx - mn) || 1) * 262, st = stepOf(it.length, 0.2, 1.2); let y = 2, g = ''; run = 0;
    it.forEach(([l, v, tot], i) => { const from = tot ? 0 : run, to = tot ? v : run + v, t0 = f2(i * st); run = to; g += A(lines(5, y + 14, l, 46, 'lab', 15, 1).replace('text-anchor="middle"', 'text-anchor="start"'), t0); y += 20; const x = X(Math.min(from, to)), w = Math.max(Math.abs(X(to) - X(from)), 2);
      g += A(`<rect x="${x}" y="${y}" width="${w}" height="16" rx="3" class="${tot ? 'fillC solid' : v < 0 ? 'fillB solid' : 'fillA solid'}"/>`, t0 + 0.06, 'gx', v < 0 && !tot ? '--o:100% 50%' : '--o:0 50%') + A(T(x + w + 7, y + 13, (v > 0 && !tot ? '+' : '') + v.toLocaleString('en-CA'), 'lab b', 'start', ` data-count="${v}"`), t0 + 0.14); y += 25; });
    return [350, y, g];
  },
};
// does any single line of a wide drawing run past its edges or its card? then the narrow layout, which wraps, is used instead
const tooWide = ([W, , g], v) => (g.includes('…') && !String(v.arg).includes('…')) || [...g.matchAll(/<text x="([\d.]+)"[^>]*?text-anchor="(\w+)" class="([^"]*)"[^>]*>([^<]*)</g)].some(([, x, an, cls, s]) => { const w = s.replace(/&[^;]+;/g, 'x').length * (/big/.test(cls) ? 11.5 : /mid/.test(cls) ? 7.8 : 6.1), l = +x - (an === 'middle' ? w / 2 : an === 'end' ? w : 0); return l < 2 || l + w > W - 2; })
  || (v.kind === 'words' && (() => { const it = items(v.arg).map(parts), long = it.some(([w]) => w.length > 13), cw = 540 / (long ? 2 : it.length > 4 ? 3 : it.length); return it.some(([w, s]) => (s || '').length * 6.1 > cw - 10 || (!long && w.length * 11.5 > cw - 10)); })());
const phone = () => typeof innerWidth === 'number' && innerWidth <= 700;
export function diagram(v, narrow = phone()) {
  // a bar chart in which every bar is the same says nothing, so it is not drawn
  if (v.kind === 'bars' && new Set(items(v.arg).slice(1).map(s => s.slice(s.lastIndexOf('=') + 1).trim())).size < 2) return '';
  if (!R[v.kind]) return '';
  let r = narrow && NR[v.kind] ? null : R[v.kind](v.arg); const nar = NR[v.kind] && (!r || tooWide(r, v)); if (nar) r = NR[v.kind](v.arg);
  if (!r) return '';
  const [W, H, g, cls] = r;
  return `<figure class="econ dg${nar ? ' nar' : ''} ${cls || ''}"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(v.title || '')}"><defs><marker id="dah" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 0L10 5L0 10z" class="ahd"/></marker></defs>${g}</svg><figcaption>${v.title ? `<b>${esc(v.title)}${/[.?!]$/.test(v.title) ? '' : '.'}</b> ` : ''}${esc(v.cap || '')}</figcaption></figure>`;
}
