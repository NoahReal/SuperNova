// Runs SQL for the practice labs in SQLite, away from the page. Each run gets a brand new database.
importScripts('../vendor/lab/sql-wasm.js');
const ready = initSqlJs({ locateFile: f => '../vendor/lab/' + f });
onmessage = async e => {
  const { setup, code, checks } = e.data, out = { logs: [], results: [], tables: [] };
  const SQL = await ready, db = new SQL.Database(); postMessage({ started: true });
  try {
    if (setup) db.exec(setup);
    out.tables = db.exec(code).map(t => ({ cols: t.columns, rows: t.values.slice(0, 200), n: t.values.length }));
  } catch (err) { out.error = err.message; }
  const last = out.tables[out.tables.length - 1] || { cols: [], rows: [] }, q = s => (db.exec(s)[0] || { values: [] }).values;
  for (const c of checks) {
    let ok = false; try { ok = !out.error && !!new Function('rows', 'cols', 'q', 'tables', 'src', `return (${c.t})`)(last.rows, last.cols, q, out.tables, code); } catch (x) { ok = false; }
    out.results.push({ d: c.d, ok });
  }
  db.close(); postMessage(out);
};
