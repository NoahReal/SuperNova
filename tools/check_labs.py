"""Prove each lab works: the solution passes every check and the starting code does not.
usage: python3 tools/check_labs.py [lesson ids...]   (serves the site itself, runs in a real browser)"""
import functools, glob, http.server, json, os, sys, threading
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import labs as L
from playwright.sync_api import sync_playwright
want = sys.argv[1:]; bad = 0; todo = []
for f in sorted(glob.glob(os.path.join(L.ROOT, 'tools/labs/*/*.md'))):
    if want and os.path.basename(f)[:-3] not in want: continue
    lab, p = L.load(f); n = os.path.relpath(f, os.path.join(L.ROOT, 'tools/labs'))
    if p: print('BAD', n, '; '.join(p)); bad += 1
    else: todo.append((n, lab))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.mjs': 'text/javascript', '.wasm': 'application/wasm'}
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=L.ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as pw:
    b = pw.chromium.launch(); pg = b.new_page(viewport={'width': 1200, 'height': 900})
    pg.goto(f'http://127.0.0.1:{srv.server_port}/tools/lab_test.html'); pg.wait_for_function('() => !!window.__runLab')
    go = 'async ([lab, code]) => { const d = document.createElement("div"); d.className = "labview"; document.body.append(d); const r = await window.__runLab(lab, code, d); d.remove(); return r; }'
    for n, lab in todo:
        s = pg.evaluate(go, [lab, lab['solution']]); a = pg.evaluate(go, [lab, lab['start']]); p = []
        if s.get('error'): p.append('solution error: ' + s['error'])
        p += ['solution fails: ' + x['d'] for x in s['results'] if not x['ok']]
        if all(x['ok'] for x in a['results']): p.append('the starting code already passes everything')
        if p: bad += 1; print('BAD', n, '\n   ' + '\n   '.join(p))
        else: print('OK ', n, f"({sum(x['ok'] for x in a['results'])} of {len(a['results'])} pass before you start)", '| prints:', ' / '.join(s['logs'])[:90] if s['logs'] else [t['rows'][:2] for t in s['tables']][:2])
    b.close()
print(f'{len(todo)} labs, {bad} with problems'); sys.exit(1 if bad else 0)
