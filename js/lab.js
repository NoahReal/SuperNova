// Practice labs: write real code in the page, run it, and see which goals it meets.
// HTML, React, JavaScript and TypeScript run in a sandboxed frame that cannot see this site's storage; Python and SQL run in workers.
import { S, save, logToday } from './core.js';
import { runSheet, mountSheet } from './sheet.js';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const LANG = { html: 'HTML and CSS', js: 'JavaScript', ts: 'TypeScript', react: 'React', python: 'Python', sql: 'SQL', sheet: 'Spreadsheet' };
const VEND = new URL('../vendor/lab/', import.meta.url).href;
const SLOW = 'Your code ran for too long and was stopped. Look for a loop that never ends.';
const inTag = s => s.replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--');
const FMT = `const __f=v=>{if(typeof v==='string')return v;if(v instanceof Error)return v.name+': '+v.message;if(typeof v==='function')return '[function '+(v.name||'anonymous')+']';if(typeof v==='undefined')return 'undefined';if(typeof v==='bigint')return v+'n';if(v instanceof Map)return 'Map '+JSON.stringify([...v]);if(v instanceof Set)return 'Set '+JSON.stringify([...v]);try{return typeof v==='object'?JSON.stringify(v):String(v)}catch(e){return String(v)}};`;
const CAP = `${FMT}var logs=[];['log','info','warn','error'].forEach(k=>{console[k]=(...a)=>{if(logs.length<500)logs.push(a.map(__f).join(' '))}});var sleep=ms=>new Promise(r=>setTimeout(r,ms));`;
const frame = (html, show) => { const f = document.createElement('iframe'); f.setAttribute('sandbox', 'allow-scripts allow-forms'); f.title = 'Your result'; if (!show) f.hidden = true; f.srcdoc = html; return f; };
// wait for one message from one frame or worker, or give up
function once(f, ms) { return new Promise(res => { const t = setTimeout(() => { off(); res({ error: SLOW, late: true }); }, ms), on = e => { if (e.source === f.contentWindow && e.data && e.data.lab) { off(); res(e.data.lab); } }, off = () => { clearTimeout(t); removeEventListener('message', on); }; addEventListener('message', on); }); }
const fail = (lab, r) => ({ logs: [], tables: [], ...r, results: r.results || lab.checks.map(c => ({ d: c.d, ok: false })) });

async function runJS(lab, code) {
  const src = `${CAP}(async()=>{const out={logs,results:[]};const C=${JSON.stringify(lab.checks)};try{const AF=Object.getPrototypeOf(async function(){}).constructor;const t=await (new AF('logs','sleep','src',${JSON.stringify((lab.setup || '') + '\n' + code + '\n;return [' + lab.checks.map(c => `async()=>(${c.t})`).join(',') + '];')}))(logs,sleep,${JSON.stringify(code)});await sleep(40);for(let i=0;i<C.length;i++){let ok=false;try{ok=!!(await t[i]())}catch(e){}out.results.push({d:C[i].d,ok})}}catch(e){out.error=__f(e);out.results=C.map(c=>({d:c.d,ok:false}))}out.logs=logs.slice();postMessage(out)})();`;
  const f = frame(`<script>const w=new Worker(URL.createObjectURL(new Blob([${inTag(JSON.stringify(src))}],{type:'text/javascript'})));w.onmessage=e=>parent.postMessage({lab:e.data},'*');w.onerror=e=>parent.postMessage({lab:{error:e.message}},'*')<\/script>`);
  const p = once(f, 5000); document.body.append(f); const r = await p; f.remove(); return fail(lab, r);
}
async function compile(code, jsx) {   // TypeScript and JSX to plain JavaScript; types are removed, not checked
  const f = frame(`<script src="${VEND}babel.min.js"><\/script><script>try{const c=Babel.transform(${inTag(JSON.stringify(code))},{filename:'app.tsx',presets:[['react',{runtime:'classic'}],['typescript',{onlyRemoveTypeImports:true}]],parserOpts:{allowReturnOutsideFunction:true}}).code;parent.postMessage({lab:{code:c}},'*')}catch(e){parent.postMessage({lab:{error:String(e.message).replace(/^\\/?app\\.tsx: /,'')}},'*')}<\/script>`);
  const p = once(f, 20000); document.body.append(f); const r = await p; f.remove(); return r;
}
const KIT = `var $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],css=(s,p)=>{const e=typeof s==='string'?$(s):s;return e?getComputedStyle(e).getPropertyValue(p):''},text=s=>{const e=typeof s==='string'?$(s):s;return e?e.textContent.trim():''},click=async s=>{(typeof s==='string'?$(s):s).click();await sleep(60)},type=async(s,v)=>{const e=typeof s==='string'?$(s):s;Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e),'value').set.call(e,v);e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));await sleep(60)};`;
const TESTS = (lab, code, wait) => `var src=${inTag(JSON.stringify(code))};(async()=>{await sleep(${wait});const C=[${inTag(lab.checks.map(c => `[${JSON.stringify(c.d)},async()=>(${c.t})]`).join(','))}],results=[];for(const [d,t] of C){let ok=false;try{ok=!!(await t())}catch(e){}results.push({d,ok})}parent.postMessage({lab:{logs,results,error:window.__err||''}},'*')})();`;
const ERR = `window.addEventListener('error',e=>{if(e.message)window.__err=window.__err||e.message});window.addEventListener('unhandledrejection',e=>{window.__err=window.__err||__f(e.reason)});`;
async function runPage(lab, code, box) {
  let html;
  if (lab.lang === 'react') {
    const c = await compile(code.replace(/^\s*import\s+(?:React\s*,?\s*)?(?:(\{[^}]*\})\s*)?from\s+['"]react(?:-dom)?['"];?/gm, (m, n) => n ? `const ${n.replace(/\bas\b/g, ':')} = React;` : '').replace(/^\s*export\s+default\s+(?=function|class)/gm, '').replace(/^\s*export\s+default\s+\w+;?\s*$/gm, '').replace(/^\s*export\s+(?=function|const|class)/gm, ''));
    if (c.error) return fail(lab, c);
    html = `<!doctype html><meta name="viewport" content="width=device-width"><style>body{font:16px/1.5 system-ui,sans-serif;margin:16px}button,input{font:inherit}</style><div id="root"></div><script>${CAP}${KIT}${ERR}<\/script><script src="${VEND}react.production.min.js"><\/script><script src="${VEND}react-dom.production.min.js"><\/script><script>${inTag(lab.setup || '')}\n${inTag(c.code)}\n;ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));<\/script><script>${TESTS(lab, code, 120)}<\/script>`;
  } else html = `<script>${CAP}${KIT}${ERR}<\/script>${/<!doctype/i.test(code) ? '' : ''}${code}<script>${TESTS(lab, code, 80)}<\/script>`;
  if (lab.lang === 'html') html = '<!doctype html>' + html.replace(/<!doctype[^>]*>/i, '');
  const f = frame(html, true); if (lab.width) f.style.width = lab.width + 'px'; const p = once(f, 20000); box.replaceChildren(f); return fail(lab, await p);
}
const W = {};
function runWorker(lab, code, say) {
  const k = lab.lang, mk = () => k === 'python' ? new Worker(new URL('./py-worker.js', import.meta.url), { type: 'module' }) : new Worker(new URL('./sql-worker.js', import.meta.url));
  const w = W[k] = W[k] || mk(); let t;
  return new Promise(res => {
    const stop = error => { clearTimeout(t); w.terminate(); W[k] = null; res(fail(lab, { error })); };
    t = setTimeout(() => stop('This is taking too long to load. Check your connection and run it again.'), 90000);
    w.onerror = () => stop('The code runner could not start in this browser. Reload the page and try again.');
    w.onmessage = e => { if (e.data.fatal) return stop('The code runner could not load. Check your connection and run it again.');
      if (e.data.started) { clearTimeout(t); t = setTimeout(() => stop(SLOW), 8000); return; } clearTimeout(t); res(fail(lab, e.data)); };
    w.postMessage({ setup: lab.setup || '', code, checks: lab.checks }); if (say && !W[k + 'up']) say(k === 'python' ? 'Starting Python. The first run takes a few seconds.' : 'Starting the database.'); W[k + 'up'] = 1;
  });
}
export async function runLab(lab, code, box, say) {
  if (lab.lang === 'sheet') return runSheet(lab, code);
  if (lab.lang === 'python' || lab.lang === 'sql') return runWorker(lab, code, say);
  if (lab.lang === 'html' || lab.lang === 'react') return runPage(lab, code, box);
  if (lab.lang === 'ts') { const c = await compile((lab.setup || '') + '\n' + code); return c.error ? fail(lab, c) : runJS({ ...lab, setup: '' }, c.code); }
  return runJS(lab, code);
}
window.__runLab = runLab;   // tools/check_labs.py proves every solution passes and every starting point does not

const KEY = k => 'supernova-lab-' + k;
const mem = { get: k => { try { return localStorage.getItem(KEY(k)); } catch (e) { return null; } }, set: (k, v) => { try { v === null ? localStorage.removeItem(KEY(k)) : localStorage.setItem(KEY(k), v); } catch (e) {} } };
const table = t => `<div class="ltable"><table><thead><tr>${t.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${t.rows.slice(0, 50).map(r => `<tr>${r.map(v => `<td>${v === null ? '<i>NULL</i>' : esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="muted">${t.n} row${t.n === 1 ? '' : 's'}${t.n > 50 ? ', first 50 shown' : ''}</p>`;
export const labDone = id => !!(S.labs || {})[id];
export function mountLab(el, id, lab, free) {
  const code = mem.get(id) ?? lab.start;
  el.innerHTML = `<section class="codelab" aria-label="Practice: ${esc(lab.title)}"><div class="labhead"><div><span class="lablang">${esc(LANG[lab.lang])}</span><h2>${esc(lab.title)}</h2></div><span class="labok" ${labDone(id) ? '' : 'hidden'}>Solved</span></div>
   ${lab.goal ? `<p class="labgoal">${esc(lab.goal).replace(/`([^`]+)`/g, '<code>$1</code>')}</p>` : ''}
   ${lab.setup && lab.lang === 'sql' ? `<details class="labset"><summary>See the tables you are working with</summary><pre class="code"><code>${esc(lab.setup)}</code></pre></details>` : ''}
   <div class="labgrid"><div class="labed"><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="Your code" aria-describedby="labtip-${esc(id)}"></textarea></div>
   <div class="labbar"><button class="btn" data-a="run">Run</button>${lab.hint ? '<button class="btn ghost" data-a="hint">Hint</button>' : ''}${lab.solution ? '<button class="btn ghost" data-a="sol">Show a solution</button>' : ''}<button class="linkbtn" data-a="reset">Start over</button><small id="labtip-${esc(id)}">Ctrl or Cmd + Enter runs it. Press Esc, then Tab, to leave the editor.</small></div>
   <div class="labextra"></div>
   <div class="labout"><div class="labview" ${/html|react/.test(lab.lang) ? '' : 'hidden'}></div><div class="labcon" role="status" aria-live="polite"><p class="muted">Press Run to see what your code does.</p></div></div></div></section>`;
  const ta = el.querySelector('textarea'), con = el.querySelector('.labcon'), view = el.querySelector('.labview'), extra = el.querySelector('.labextra'), btn = el.querySelector('[data-a=run]');
  const fit = () => { ta.rows = Math.min(26, Math.max(free ? 12 : 8, ta.value.split('\n').length + 1)); }; ta.value = code; fit();
  const sheet = lab.lang === 'sheet', word = sheet ? 'Check' : 'Run'; let redraw = () => {};
  if (sheet) { ta.hidden = true; const d = document.createElement('div'); d.className = 'shbox'; ta.after(d); redraw = mountSheet(d, ta); btn.textContent = word; con.innerHTML = '<p class="muted">Press Check when you are ready. Totals update as you type.</p>'; if (free) btn.hidden = true, con.innerHTML = ''; el.querySelector('.labbar small').textContent = 'Click a cell and type. Start a formula with =. Copy down fills the cells below the one you picked.'; }
  let esced = false, busy = false;
  ta.addEventListener('input', () => { mem.set(id, ta.value); fit(); });
  ta.addEventListener('blur', () => { esced = false; });
  ta.addEventListener('keydown', e => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); return run(); }
    if (e.key === 'Escape') { esced = true; return; }
    if (e.key === 'Tab' && !esced && !e.shiftKey) { e.preventDefault(); ta.setRangeText(lab.lang === 'python' ? '    ' : '  ', ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); }
    if (e.key === 'Enter') { const ln = ta.value.slice(0, ta.selectionStart).split('\n').pop(), pad = ln.match(/^\s*/)[0] + (/[:{([]\s*$/.test(ln) ? (lab.lang === 'python' ? '    ' : '  ') : ''); if (pad) { e.preventDefault(); ta.setRangeText('\n' + pad, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); } }
  });
  async function run() {
    if (busy) return; busy = true; btn.disabled = true; btn.textContent = sheet ? 'Checking' : 'Running';
    const r = await runLab(lab, ta.value, view, m => { con.innerHTML = `<p class="muted">${esc(m)}</p>`; }); busy = false; if (!el.isConnected) return; btn.disabled = false; btn.textContent = word;
    const n = r.results.filter(x => x.ok).length, all = r.results.length && n === r.results.length;
    con.innerHTML = `${r.error ? `<p class="laberr"><b>Error</b> ${esc(r.error)}</p>` : ''}${(r.tables || []).map(table).join('')}${r.logs && r.logs.length ? `<pre class="labprint">${esc(r.logs.join('\n'))}</pre>` : ''}${!r.error && !(r.tables || []).length && !(r.logs || []).length && !/html|react|sheet/.test(lab.lang) ? '<p class="muted">It ran and printed nothing.</p>' : ''}
      ${r.results.length ? `<ul class="labchecks">${r.results.map(x => `<li class="${x.ok ? 'ok' : ''}"><span class="lc">${x.ok ? 'Done' : 'Not yet'}</span> ${esc(x.d).replace(/`([^`]+)`/g, '<code>$1</code>')}</li>`).join('')}</ul>` : ''}${all ? '<p class="labwin">All done. That works.</p>' : ''}`;
    if (all && !labDone(id)) { S.labs = S.labs || {}; S.labs[id] = Date.now(); logToday('labs'); save(); el.querySelector('.labok').hidden = false; }
  }
  el.onclick = e => { const a = e.target.closest('[data-a]'); if (!a) return;
    if (a.dataset.a === 'run') run();
    if (a.dataset.a === 'hint') extra.innerHTML = `<p class="labhint"><b>Hint</b> ${esc(lab.hint).replace(/`([^`]+)`/g, '<code>$1</code>')}</p>`;
    if (a.dataset.a === 'sol') extra.innerHTML = `<p>One way to do it. Try typing it yourself instead of copying.</p><pre class="code"><code>${esc(lab.solution)}</code></pre>`;
    if (a.dataset.a === 'reset') { const clear = () => { mem.set(id, null); ta.value = lab.start; redraw(); fit(); con.innerHTML = sheet ? '' : '<p class="muted">Press Run to see what your code does.</p>'; view.replaceChildren(); extra.innerHTML = ''; };
      if (ta.value === lab.start) clear(); else { extra.innerHTML = '<p class="labhint">This clears your code. <button class="btn ghost" data-a="yes">Clear it</button></p>'; extra.querySelector('[data-a=yes]').onclick = ev => { ev.stopPropagation(); clear(); }; } } };
}
// an open editor for trying things out: #/code
const FREE = {
  html: '<style>\n  body { font-family: system-ui; padding: 24px; }\n  .card { border: 1px solid #ccc; border-radius: 12px; padding: 16px; max-width: 320px; }\n</style>\n\n<div class="card">\n  <h1>Hello</h1>\n  <p>Change me and press Run.</p>\n</div>',
  js: 'const tours = [\n  { name: "Waterfront", price: 20, guests: 12 },\n  { name: "Ghosts", price: 25, guests: 9 },\n];\n\nfor (const t of tours) {\n  console.log(t.name, t.price * t.guests);\n}',
  ts: 'type Tour = { name: string; price: number; guests: number };\n\nfunction total(t: Tour): number {\n  return t.price * t.guests;\n}\n\nconsole.log(total({ name: "Waterfront", price: 20, guests: 12 }));',
  react: 'import { useState } from "react";\n\nfunction App() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => setN(n + 1)}>Clicked {n} times</button>;\n}',
  python: 'tours = [("Waterfront", 20, 12), ("Ghosts", 25, 9)]\n\nfor name, price, guests in tours:\n    print(name, price * guests)',
  sheet: 'Tour | Price | Guests | Sales\nWaterfront | 20 | 12 | =B2*C2\nGhosts | 25 | 9 | =B3*C3\nFood | 60 | 6 | \n |  |  | \nTotal |  |  | =SUM(D2:D4)',
  sql: 'CREATE TABLE tours (name TEXT, price INTEGER, guests INTEGER);\nINSERT INTO tours VALUES (\'Waterfront\', 20, 12), (\'Ghosts\', 25, 9);\n\nSELECT name, price * guests AS sales FROM tours ORDER BY sales DESC;' };
export function codePage(page, lang) {
  lang = LANG[lang] ? lang : 'html';
  page('explore', `<section class="labfree"><h1>Code pad</h1><p class="lead">Write code and run it here. Nothing to install, and your work is saved in this browser.</p><div class="chips">${Object.entries(LANG).map(([k, l]) => `<a class="chip ${k === lang ? 'on' : ''}"${k === lang ? ' aria-current="page"' : ''} href="#/code/${k}">${l}</a>`).join('')}</div><div id="freelab"></div>${lang === 'ts' ? '<p class="muted">This runs your TypeScript but does not check its types. An editor such as VS Code does that as you type.</p>' : lang === 'sql' ? '<p class="muted">This uses SQLite. Most of what you write also works in PostgreSQL.</p>' : ''}</section>`);
  mountLab(document.getElementById('freelab'), 'free-' + lang, { title: LANG[lang], lang, start: FREE[lang], checks: [] }, true);
}
