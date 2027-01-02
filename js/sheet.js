// A small practice spreadsheet: real formulas, relative and $fixed references, and copy down.
const colN = s => [...s].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0) - 1, colS = n => (n > 25 ? colS(Math.floor(n / 26) - 1) : '') + String.fromCharCode(65 + n % 26);
class Err { constructor(t) { this.t = t; } toString() { return this.t; } }
const E = t => { throw new Err(t); };
export const parseGrid = t => t.replace(/\n+$/, '').split('\n').map(r => r.split('|').map(c => c.trim()));
export const gridText = g => g.map(r => r.join(' | ')).join('\n');
// ---- reading a formula ----
function tokens(s) {
  const out = [], re = /\s*(?:("(?:[^"]|"")*")|(\d+(?:\.\d+)?|\.\d+)(%)?|(\$?[A-Za-z]{1,2}\$?\d+)(?![A-Za-z0-9(_.])|([A-Za-z][A-Za-z0-9.]*)|(<=|>=|<>|[-+*\/^&=<>(),:%]))/y; let m;
  s = s.trimEnd(); while (re.lastIndex < s.length) { m = re.exec(s); if (!m) E('#ERROR!');
    if (m[1] !== undefined) out.push({ k: 's', v: m[1].slice(1, -1).replace(/""/g, '"') }); else if (m[2] !== undefined) out.push({ k: 'n', v: m[2] / (m[3] ? 100 : 1) }); else if (m[4]) out.push({ k: 'r', v: m[4].replace(/\$/g, '').toUpperCase() }); else if (m[5]) out.push({ k: 'w', v: m[5].toUpperCase() }); else out.push({ k: 'o', v: m[6] }); }
  return out;
}
const num = v => { if (v instanceof Err) throw v; if (Array.isArray(v)) return num(v.flat()[0]); if (v === '' || v == null) return 0; if (typeof v === 'boolean') return v ? 1 : 0; const n = typeof v === 'number' ? v : Number(String(v).trim()); return Number.isNaN(n) ? E('#VALUE!') : n; };
const str = v => { if (v instanceof Err) throw v; return Array.isArray(v) ? str(v.flat()[0]) : v === true ? 'TRUE' : v === false ? 'FALSE' : String(v ?? ''); };
const flat = a => a.flatMap(x => Array.isArray(x) ? x.flat() : [x]), nums = a => flat(a).filter(x => { if (x instanceof Err) throw x; return typeof x === 'number'; });
const same = (a, b) => typeof a === 'number' && typeof b === 'number' ? a === b : String(a).toLowerCase() === String(b).toLowerCase();
function crit(c) { c = Array.isArray(c) ? c.flat()[0] : c; const m = String(c).match(/^(<=|>=|<>|=|<|>)?(.*)$/s), op = m[1] || '=', raw = m[2], n = raw.trim() !== '' && !Number.isNaN(Number(raw)) ? Number(raw) : null, rx = n === null && /[*?]/.test(raw) ? new RegExp('^' + raw.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$', 'i') : null;
  return v => { if (op === '=' || op === '<>') { const hit = rx ? rx.test(String(v)) : n !== null ? v === n : same(v, raw); return op === '=' ? hit : !hit; } const a = n !== null ? v : String(v), b = n !== null ? n : raw; if (n !== null && typeof v !== 'number') return false; return op === '<' ? a < b : op === '>' ? a > b : op === '<=' ? a <= b : a >= b; }; }
const pick = (pairs, n) => { const t = []; for (let i = 0; i + 1 < pairs.length; i += 2) t.push([flat([pairs[i]]), crit(pairs[i + 1])]); if (t.some(x => x[0].length !== n)) E('#VALUE!'); return i => t.every(([r, f]) => f(r[i])); };
const date = v => { const m = str(v).match(/^(\d{4})-(\d\d?)-(\d\d?)$/); return m ? m.slice(1).map(Number) : E('#VALUE!'); };
const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : E('#DIV/0!'), rnd = (x, d) => { const p = 10 ** d; return Math.sign(x) * Math.round(Math.abs(x) * p + 1e-9) / p; };
const FN = {
  SUM: a => nums(a).reduce((x, y) => x + y, 0), AVERAGE: a => mean(nums(a)), MIN: a => Math.min(...nums(a)), MAX: a => Math.max(...nums(a)), COUNT: a => nums(a).length, COUNTA: a => flat(a).filter(x => x !== '').length, COUNTBLANK: a => flat(a).filter(x => x === '').length,
  MEDIAN: a => { const s = nums(a).sort((x, y) => x - y), h = s.length >> 1; return s.length ? s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2 : E('#NUM!'); }, 'STDEV.S': a => { const s = nums(a), m = mean(s); return s.length > 1 ? Math.sqrt(s.reduce((t, x) => t + (x - m) ** 2, 0) / (s.length - 1)) : E('#DIV/0!'); },
  COUNTIFS: a => { const n = flat([a[0]]).length, f = pick(a, n); return [...Array(n).keys()].filter(f).length; }, SUMIFS: a => { const v = flat([a[0]]), f = pick(a.slice(1), v.length); return v.reduce((t, x, i) => t + (f(i) && typeof x === 'number' ? x : 0), 0); }, AVERAGEIFS: a => { const v = flat([a[0]]), f = pick(a.slice(1), v.length); return mean(v.filter((x, i) => f(i) && typeof x === 'number')); },
  COUNTIF: a => FN.COUNTIFS(a), SUMIF: a => FN.SUMIFS([a[2] || a[0], a[0], a[1]]), AVERAGEIF: a => FN.AVERAGEIFS([a[2] || a[0], a[0], a[1]]),
  AND: a => flat(a).every(x => num(x)), OR: a => flat(a).some(x => num(x)), NOT: a => !num(a[0]), ROUND: a => rnd(num(a[0]), num(a[1] ?? 0)), ABS: a => Math.abs(num(a[0])), INT: a => Math.floor(num(a[0])), SQRT: a => num(a[0]) < 0 ? E('#NUM!') : Math.sqrt(num(a[0])),
  XLOOKUP: a => { const k = Array.isArray(a[0]) ? a[0].flat()[0] : a[0], i = flat([a[1]]).findIndex(x => same(x, k)); return i >= 0 ? flat([a[2]])[i] : a.length > 3 ? a[3] : E('#N/A'); },
  VLOOKUP: a => { const k = Array.isArray(a[0]) ? a[0].flat()[0] : a[0]; if (a.length < 4 || num(a[3])) { let hit = null; for (const r of a[1]) if (r[0] !== '' && r[0] <= k) hit = r; return hit ? hit[num(a[2]) - 1] : E('#N/A'); } const r = a[1].find(r => same(r[0], k)); return r ? r[num(a[2]) - 1] ?? E('#REF!') : E('#N/A'); },
  MATCH: a => { const i = flat([a[1]]).findIndex(x => same(x, Array.isArray(a[0]) ? a[0].flat()[0] : a[0])); return i >= 0 ? i + 1 : E('#N/A'); }, INDEX: a => { const g = a[0], r = num(a[1]); return (g.length === 1 && a.length < 3 ? g[0][r - 1] : (g[r - 1] || [])[num(a[2] ?? 1) - 1]) ?? E('#REF!'); },
  LEFT: a => str(a[0]).slice(0, num(a[1] ?? 1)), RIGHT: a => { const n = num(a[1] ?? 1); return n ? str(a[0]).slice(-n) : ''; }, MID: a => str(a[0]).substr(num(a[1]) - 1, num(a[2])), LEN: a => str(a[0]).length, TRIM: a => str(a[0]).trim().replace(/ +/g, ' '), UPPER: a => str(a[0]).toUpperCase(), LOWER: a => str(a[0]).toLowerCase(), PROPER: a => str(a[0]).toLowerCase().replace(/(^|[^a-z'])([a-z])/g, (m, x, y) => x + y.toUpperCase()),
  VALUE: a => num(str(a[0]).replace(/[$,\s]/g, '')), SUBSTITUTE: a => str(a[0]).split(str(a[1])).join(str(a[2])), CONCAT: a => flat(a).map(str).join(''), TEXTJOIN: a => flat(a.slice(2)).filter(x => !num(a[1]) || x !== '').map(str).join(str(a[0])), FIND: a => { const i = str(a[1]).indexOf(str(a[0])); return i >= 0 ? i + 1 : E('#VALUE!'); },
  YEAR: a => date(a[0])[0], MONTH: a => date(a[0])[1], DAY: a => date(a[0])[2], ISBLANK: a => flat(a)[0] === '', ISNUMBER: a => typeof flat(a)[0] === 'number' };
function compute(grid) {
  const memo = {}, busy = new Set();
  const cell = ref => { const m = ref.match(/^([A-Z]+)(\d+)$/), c = colN(m[1]), r = m[2] - 1; if (ref in memo) return memo[ref]; const raw = (grid[r] || [])[c] ?? '';
    if (raw[0] !== '=') { const t = raw.trim(); return memo[ref] = t === '' ? '' : /^-?\$?[\d,]*\.?\d+%?$/.test(t) && /\d/.test(t) ? Number(t.replace(/[$,%]/g, '')) / (t.endsWith('%') ? 100 : 1) : /^(true|false)$/i.test(t) ? t.toLowerCase() === 'true' : raw.startsWith("'") ? raw.slice(1) : raw; }
    if (busy.has(ref)) return new Err('#CIRC!'); busy.add(ref); let v; try { v = run(raw.slice(1)); if (Array.isArray(v)) v = v.flat()[0]; if (typeof v === 'number' && !Number.isFinite(v)) v = new Err('#NUM!'); } catch (e) { v = e instanceof Err ? e : new Err('#ERROR!'); } busy.delete(ref); return memo[ref] = v === undefined ? '' : v; };
  function run(s) {
    const t = tokens(s); let i = 0; const op = (...o) => t[i] && t[i].k === 'o' && o.includes(t[i].v) ? t[i++].v : null, need = o => op(o) || E('#ERROR!');
    const lazy = f => { const at = i; try { return { v: f() }; } catch (e) { if (!(e instanceof Err)) throw e; i = at; let d = 0; while (i < t.length) { const x = t[i]; if (x.k === 'o') { if (x.v === '(') d++; else if (x.v === ')') { if (!d) break; d--; } else if (x.v === ',' && !d) break; } i++; } return { e }; } };
    const cmp = () => { let a = cat(), o; while (o = op('=', '<>', '<', '>', '<=', '>=')) { let b = cat(); a = Array.isArray(a) ? a.flat()[0] : a; b = Array.isArray(b) ? b.flat()[0] : b; if (a instanceof Err) throw a; if (b instanceof Err) throw b; if (a === '' && typeof b === 'number') a = 0; if (b === '' && typeof a === 'number') b = 0; const x = typeof a === 'string' ? a.toLowerCase() : a, y = typeof b === 'string' ? b.toLowerCase() : b; a = o === '=' ? x === y : o === '<>' ? x !== y : typeof x !== typeof y ? (typeof x === 'number') === (o[0] === '<') : o === '<' ? x < y : o === '>' ? x > y : o === '<=' ? x <= y : x >= y; } return a; };
    const cat = () => { let a = add(); while (op('&')) a = str(a) + str(add()); return a; }, add = () => { let a = mul(), o; while (o = op('+', '-')) { const b = mul(); a = o === '+' ? num(a) + num(b) : num(a) - num(b); } return a; };
    const mul = () => { let a = pow(), o; while (o = op('*', '/')) { const b = num(pow()); a = o === '*' ? num(a) * b : b === 0 ? E('#DIV/0!') : num(a) / b; } return a; }, pow = () => { let a = un(); while (op('^')) a = num(a) ** num(un()); return a; };
    const un = () => { if (op('-')) return -num(un()); if (op('+')) return un(); let v = atom(); while (op('%')) v = num(v) / 100; return v; };
    const atom = () => { const x = t[i++]; if (!x) E('#ERROR!'); if (x.k === 'n' || x.k === 's') return x.v; if (x.k === 'o' && x.v === '(') { const v = cmp(); need(')'); return v; }
      if (x.k === 'r') { if (!op(':')) { const v = cell(x.v); if (v instanceof Err) throw v; return v; } const y = t[i++]; if (!y || y.k !== 'r') E('#ERROR!'); const [a, b] = [x.v, y.v].map(r => r.match(/^([A-Z]+)(\d+)$/)), g = []; for (let r = Math.min(a[2], b[2]); r <= Math.max(a[2], b[2]); r++) { const row = []; for (let c = Math.min(colN(a[1]), colN(b[1])); c <= Math.max(colN(a[1]), colN(b[1])); c++) row.push(cell(colS(c) + r)); g.push(row); } return g; }
      if (x.k === 'w') { if (x.v === 'TRUE' || x.v === 'FALSE') { if (op('(')) need(')'); return x.v === 'TRUE'; } if (!op('(')) E('#NAME?'); const args = []; if (!op(')')) { do args.push(lazy(cmp)); while (op(',')); need(')'); } const val = j => args[j] ? args[j].e ? E(args[j].e.t) : args[j].v : undefined;
        if (x.v === 'IF') return num(val(0)) ? val(1) : args.length > 2 ? val(2) : false; if (x.v === 'IFERROR') return args[0].e ? val(1) : val(0) instanceof Err ? val(1) : val(0); if (x.v === 'IFNA') return args[0].e ? args[0].e.t === '#N/A' ? val(1) : val(0) : val(0);
        if (x.v === 'IFS') { for (let j = 0; j < args.length; j += 2) if (num(val(j))) return val(j + 1); E('#N/A'); } if (!FN[x.v]) E('#NAME?'); if (x.v === 'XLOOKUP' && args[3] && args[3].e) args.length = 3; return FN[x.v](args.map((_, j) => val(j))); } E('#ERROR!'); };
    const v = cmp(); if (i < t.length) E('#ERROR!'); return v;
  }
  return cell;
}
export const show = v => v instanceof Err ? v.t : typeof v === 'number' ? String(Math.round(v * 1e6) / 1e6) : v === true ? 'TRUE' : v === false ? 'FALSE' : v;
const shift = (f, d) => f.replace(/"(?:[^"]|"")*"|(\$?[A-Za-z]{1,2})(\$?)(\d+)(?![A-Za-z0-9(_.])/g, (m, c, lock, r) => c === undefined || lock ? m : c + (Number(r) + d));
export function runSheet(lab, text) {
  const g = parseGrid(text), cell = compute(g), at = a => { const m = a.match(/^([A-Z]+)(\d+)$/); return [m[2] - 1, colN(m[1])]; }, out = [];
  const v = a => { const x = cell(a.toUpperCase()); return x instanceof Err ? x.t : x; }, f = a => { const [r, c] = at(a); return String((g[r] || [])[c] ?? '').replace(/\s/g, '').toUpperCase(); };
  const change = (sets, want) => { const h = g.map(r => [...r]); for (const [a, x] of Object.entries(sets)) { const [r, c] = at(a); h[r][c] = String(x); } const k = compute(h)(want); return k instanceof Err ? k.t : k; };
  const near = (a, b) => typeof a === 'number' && Math.abs(a - b) < 0.005;
  for (const c of lab.checks) { let ok = false; try { ok = !!new Function('v', 'f', 'change', 'near', 'src', `return (${c.t})`)(v, f, change, near, text); } catch (e) { ok = false; } out.push({ d: c.d, ok }); }
  return { logs: [], tables: [], results: out };
}
// the grid people type into; it keeps the hidden text box `ta` up to date
export function mountSheet(box, ta) {
  let g, cur = [0, 0]; const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const draw = () => { g = parseGrid(ta.value); const w = Math.max(...g.map(r => r.length)); g.forEach(r => { while (r.length < w) r.push(''); });
    box.innerHTML = `<div class="shbar"><b class="shref">A1</b><input class="shf" aria-label="Formula or value of the selected cell" spellcheck="false" autocapitalize="off" autocomplete="off"><button class="btn ghost" type="button" data-down>Copy down</button></div><div class="shwrap"><table class="sheet"><thead><tr><th></th>${g[0].map((_, c) => `<th scope="col">${colS(c)}</th>`).join('')}</tr></thead><tbody>${g.map((r, i) => `<tr><th scope="row">${i + 1}</th>${r.map((_, c) => `<td><input data-c="${i},${c}" aria-label="${colS(c)}${i + 1}" spellcheck="false" autocapitalize="off" autocomplete="off"></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    paint(); sel(...cur, false); };
  const inp = (r, c) => box.querySelector(`[data-c="${r},${c}"]`);
  const paint = () => { const k = compute(g); box.querySelectorAll('[data-c]').forEach(e => { const [r, c] = e.dataset.c.split(',').map(Number), v = k(colS(c) + (r + 1)); if (e !== document.activeElement) e.value = show(v); e.classList.toggle('n', typeof v === 'number'); e.classList.toggle('bad', v instanceof Err); e.classList.toggle('fx', g[r][c][0] === '='); }); };
  const keep = () => { ta.value = gridText(g); ta.dispatchEvent(new Event('input')); };
  const sel = (r, c, focus = true) => { r = Math.max(0, Math.min(g.length - 1, r)); c = Math.max(0, Math.min(g[0].length - 1, c)); cur = [r, c]; box.querySelectorAll('.on').forEach(e => e.classList.remove('on')); const e = inp(r, c); e.classList.add('on'); box.querySelector('.shref').textContent = colS(c) + (r + 1); box.querySelector('.shf').value = g[r][c]; if (focus) e.focus(); };
  const put = (r, c, v) => { g[r][c] = v.replace(/\|/g, ''); paint(); keep(); };
  box.addEventListener('focusin', e => { if (!e.target.dataset.c) return; const [r, c] = e.target.dataset.c.split(',').map(Number); sel(r, c, false); e.target.value = g[r][c]; });
  box.addEventListener('focusout', e => { if (e.target.dataset.c) setTimeout(paint, 0); });
  box.addEventListener('input', e => { if (e.target.dataset.c) { put(...cur, e.target.value); box.querySelector('.shf').value = e.target.value; } else if (e.target.matches('.shf')) put(...cur, e.target.value); });
  box.addEventListener('keydown', e => { const [r, c] = cur; if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) { e.preventDefault(); sel(r + (e.shiftKey ? -1 : 1), c); } else if (e.key === 'ArrowDown') { e.preventDefault(); sel(r + 1, c); } else if (e.key === 'ArrowUp') { e.preventDefault(); sel(r - 1, c); } });
  box.addEventListener('click', e => { if (!e.target.closest('[data-down]')) return; const [r, c] = cur; for (let i = r + 1; i < g.length && g[i][0] !== ''; i++) g[i][c] = g[r][c][0] === '=' ? shift(g[r][c], i - r) : g[r][c]; paint(); keep(); });
  draw(); return draw;
}
