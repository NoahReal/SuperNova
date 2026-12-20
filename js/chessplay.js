// A chessboard that plays a line of moves: "1.e4 e5 2.Nf3 Nc6 3.Bb5". Pieces slide, captures fade, an arrow marks the last move.
const START = ['rnbqkbnr', 'pppppppp', '8', '8', '8', '8', 'PPPPPPPP', 'RNBQKBNR'];
const GLYPH = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
const S = 40, O = 18;   // square size, margin for coordinates
const sqXY = (f, r) => [O + f * S, (7 - r) * S];   // file 0-7, rank 0-7 (0 = rank 1)

function board() {   // [{id, t: 'P'|'p'..., f, r}]
  const out = []; let id = 0;
  START.forEach((row, i) => { let f = 0; for (const ch of row) { if (/\d/.test(ch)) { f += +ch; continue; } out.push({ id: id++, t: ch, f, r: 7 - i }); f++; } });
  return out;
}
const at = (B, f, r) => B.find(p => p.f === f && p.r === r && !p.gone);
const clear = (B, f0, r0, f1, r1) => { const df = Math.sign(f1 - f0), dr = Math.sign(r1 - r0); let f = f0 + df, r = r0 + dr; while (f !== f1 || r !== r1) { if (at(B, f, r)) return false; f += df; r += dr; } return true; };
function reaches(B, p, f, r, capture) {
  const t = p.t.toLowerCase(), df = f - p.f, dr = r - p.r, white = p.t === p.t.toUpperCase();
  if (t === 'n') return (Math.abs(df) === 1 && Math.abs(dr) === 2) || (Math.abs(df) === 2 && Math.abs(dr) === 1);
  if (t === 'k') return Math.max(Math.abs(df), Math.abs(dr)) === 1;
  if (t === 'b') return Math.abs(df) === Math.abs(dr) && df !== 0 && clear(B, p.f, p.r, f, r);
  if (t === 'r') return (df === 0) !== (dr === 0) && clear(B, p.f, p.r, f, r);
  if (t === 'q') return ((Math.abs(df) === Math.abs(dr) && df !== 0) || ((df === 0) !== (dr === 0))) && clear(B, p.f, p.r, f, r);
  const dir = white ? 1 : -1;   // pawn
  if (capture) return Math.abs(df) === 1 && dr === dir;
  if (df !== 0) return false;
  if (dr === dir) return true;
  return dr === 2 * dir && p.r === (white ? 1 : 6) && !at(B, p.f, p.r + dir);
}
// play a line of moves; returns the frames: [{moved: [[id, f, r]], gone: [id], from, to}] and the starting board
export function playLine(text) {
  const B = board(), frames = [];
  const toks = String(text).replace(/(^|\s)\d+\.+/g, ' ').split(/\s+/).map(x => x.replace(/[!?+#.]+$/, '')).filter(x => /^(O-O(-O)?|[NBRQK]?[a-h]?[1-8]?x?[a-h][1-8](=[NBRQ])?)$/.test(x));
  let white = true;
  for (const tk of toks) {
    const fr = { moved: [], gone: [] };
    if (/^O-O/.test(tk)) {
      const r = white ? 0 : 7, long = tk === 'O-O-O', k = at(B, 4, r), rk = at(B, long ? 0 : 7, r); if (!k || !rk) break;
      k.f = long ? 2 : 6; rk.f = long ? 3 : 5; fr.moved.push([k.id, k.f, r], [rk.id, rk.f, r]); fr.from = [4, r]; fr.to = [k.f, r];
    } else {
      const m = tk.match(/^([NBRQK])?([a-h])?([1-8])?(x)?([a-h])([1-8])(=[NBRQ])?$/); if (!m) break;
      const type = m[1] || 'P', f = m[5].charCodeAt(0) - 97, r = +m[6] - 1, cap = !!m[4];
      const want = white ? type : type.toLowerCase();
      const cands = B.filter(p => !p.gone && p.t === want && (!m[2] || p.f === m[2].charCodeAt(0) - 97) && (!m[3] || p.r === +m[3] - 1) && reaches(B, p, f, r, cap));
      const p = cands[0]; if (!p) break;
      let victim = at(B, f, r);
      if (!victim && cap && type === 'P') victim = at(B, f, p.r);   // en passant
      if (victim) { victim.gone = true; fr.gone.push(victim.id); }
      fr.from = [p.f, p.r]; fr.to = [f, r]; p.f = f; p.r = r; fr.moved.push([p.id, f, r]);
      if (m[7]) { p.t = white ? m[7][1] : m[7][1].toLowerCase(); fr.promote = [p.id, p.t]; }
    }
    frames.push(fr); white = !white;
  }
  return frames;
}
export const hasLine = t => /(^|\s)1\.\s?(?:[a-h][34]|N[a-h]3|[a-h]4)\b/.test(String(t));
// the board: squares, coordinates, pieces placed by transform so they can slide
export function boardSVG() {
  let sq = '';
  for (let f = 0; f < 8; f++) for (let r = 0; r < 8; r++) { const [x, y] = sqXY(f, r); sq += `<rect x="${x}" y="${y}" width="${S}" height="${S}" class="${(f + r) % 2 ? 'lt' : 'dk'}"/>`; }
  for (let i = 0; i < 8; i++) sq += `<text x="${O + i * S + S / 2}" y="${8 * S + 13}" class="co">${'abcdefgh'[i]}</text><text x="${O - 9}" y="${(7 - i) * S + 26}" class="co">${i + 1}</text>`;
  const pcs = board().map(p => { const [x, y] = sqXY(p.f, p.r); return `<text class="pc ${p.t === p.t.toUpperCase() ? 'w' : 'b'}" data-id="${p.id}" style="transform:translate(${x + S / 2}px,${y + S * 0.8}px)">${GLYPH[p.t.toLowerCase()]}</text>`; }).join('');
  return `<svg class="cboard" viewBox="0 0 ${O + 8 * S + 4} ${8 * S + 18}" role="img" aria-label="Chessboard playing the moves"><defs><marker id="cah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs>${sq}<g class="pcs">${pcs}</g><path class="carrow" marker-end="url(#cah)" d=""/></svg>`;
}
// play the frames on a board already on the page; returns a stop function
export function animate(svg, frames, { speed = 900, onDone } = {}) {
  let timer = null, n = 0, alive = true;
  const reset = () => { board().forEach(p => { const el = svg.querySelector(`[data-id="${p.id}"]`); if (!el) return; const [x, y] = sqXY(p.f, p.r); el.style.transform = `translate(${x + S / 2}px,${y + S * 0.8}px)`; el.classList.remove('gone'); el.textContent = GLYPH[p.t.toLowerCase()]; }); svg.querySelector('.carrow').setAttribute('d', ''); n = 0; };
  const step = () => {
    if (!alive) return;
    if (n >= frames.length) { timer = setTimeout(() => { reset(); timer = setTimeout(step, speed); }, speed * 3); if (onDone) onDone(); return; }
    const fr = frames[n++];
    fr.gone.forEach(id => { const el = svg.querySelector(`[data-id="${id}"]`); if (el) el.classList.add('gone'); });
    fr.moved.forEach(([id, f, r]) => { const el = svg.querySelector(`[data-id="${id}"]`); if (!el) return; const [x, y] = sqXY(f, r); el.style.transform = `translate(${x + S / 2}px,${y + S * 0.8}px)`; });
    if (fr.promote) { const el = svg.querySelector(`[data-id="${fr.promote[0]}"]`); if (el) el.textContent = GLYPH[fr.promote[1].toLowerCase()]; }
    const [a, b] = [sqXY(...fr.from), sqXY(...fr.to)];
    svg.querySelector('.carrow').setAttribute('d', `M${a[0] + S / 2} ${a[1] + S / 2} L${b[0] + S / 2} ${b[1] + S / 2}`);
    timer = setTimeout(step, speed);
  };
  reset();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { frames.forEach(() => { n < frames.length && step(); }); clearTimeout(timer); }   // show the final position at once
  else timer = setTimeout(step, 500);
  return () => { alive = false; clearTimeout(timer); };
}
