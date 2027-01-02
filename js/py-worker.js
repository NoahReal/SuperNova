// Runs Python for the practice labs with Pyodide, away from the page. Each run gets fresh variables.
import { loadPyodide } from '../vendor/lab/pyodide/pyodide.mjs';
const ready = loadPyodide({ indexURL: new URL('../vendor/lab/pyodide/', import.meta.url).href });
ready.catch(e => postMessage({ fatal: String(e) }));
onmessage = async e => {
  const { setup, code, checks } = e.data, py = await ready, out = { logs: [], results: [], tables: [] }; postMessage({ started: true });
  py.setStdout({ batched: s => { if (out.logs.length < 500) out.logs.push(s); } }); py.setStderr({ batched: s => { if (out.logs.length < 500) out.logs.push(s); } });
  const g = py.globals.get('dict')(); g.set('__name__', '__main__');
  try { if (setup) await py.runPythonAsync(setup, { globals: g }); await py.runPythonAsync(code, { globals: g, filename: 'your_code.py' }); }
  catch (err) { const m = String(err.message || err).trim().split('\n'), at = m.filter(l => l.includes('your_code.py')).pop(); out.error = m[m.length - 1] + (at ? ` (${(at.match(/line \d+/) || [''])[0]})` : ''); }
  const shown = [...out.logs]; g.set('out', shown.join('\n')); g.set('src', code);
  for (const c of checks) { let ok = false; try { const r = out.error ? false : await py.runPythonAsync(`bool(${c.t})`, { globals: g }); ok = r === true; } catch (x) { ok = false; } out.results.push({ d: c.d, ok }); }
  out.logs = shown; g.destroy(); postMessage(out);
};
