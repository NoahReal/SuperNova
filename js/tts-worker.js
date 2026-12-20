// The natural voice: Kokoro-82M, run off the main thread from the site's own files (vendor/tts; credits in vendor/tts/NOTICE.txt).
// Messages in: {id, op: 'load'} | {id, op: 'speak', text, voice, speed}. Out: {id, progress} | {id, ok, audio} | {id, error}.
const BASE = new URL('../vendor/tts/', import.meta.url).href;
// the model (half-precision Kokoro) comes as base64 text parts, so every file is a type the hosts serve; model.json says how many
let ort, phon, vocab, session, loading = null;
const voices = new Map();

// keep the voice files in the browser's cache storage, so the model downloads once (where the browser allows it)
async function cached(url) {
  let c = null; try { c = await caches.open('supernova-voice-1'); const hit = await c.match(url); if (hit) return hit; } catch (e) { c = null; }
  const r = await fetch(url, { cache: 'force-cache' });
  if (c && r.ok) { try { await c.put(url, r.clone()); } catch (e) {} }
  return r;
}
async function load(id) {
  if (session) return;
  if (!loading) loading = (async () => {
    ort = await import(BASE + 'ort.wasm.bundle.min.mjs');
    ort.env.wasm.wasmPaths = BASE; ort.env.wasm.numThreads = 1; ort.env.wasm.proxy = false;
    phon = (await import(BASE + 'phonemizer.js')).phonemize;
    vocab = await (await fetch(BASE + 'vocab.json')).json();
    const M = await (await fetch(BASE + 'model.json')).json(), TOTAL = M.total, PARTS = Array.from({ length: M.parts }, (_, i) => `${M.name}-${i}.txt`);
    const bytes = new Uint8Array(TOTAL); let got = 0;
    for (const p of PARTS) {   // the model comes in parts; report progress as they arrive
      const r = await cached(BASE + p); if (!r.ok) throw new Error('model part ' + p + ': ' + r.status);
      const part = unb64(await r.text()); bytes.set(part, got); got += part.length; postMessage({ id, progress: got / TOTAL });
    }
    session = await ort.InferenceSession.create(bytes.subarray(0, got), { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });
  })().catch(e => { loading = null; throw e; });
  await loading;
}
function unb64(t) { const s = atob(t.trim()), out = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i); return out; }
async function voiceData(name) {
  if (!voices.has(name)) voices.set(name, fetch(BASE + name + '.txt').then(r => { if (!r.ok) throw new Error('voice ' + name); return r.text(); }).then(t => new Float32Array(unb64(t).buffer)));
  return voices.get(name);
}

// ---------- text to phonemes (adapted from kokoro-js 1.2.1, Apache-2.0) ----------
function year(e) {
  if (e.includes('.')) return e;
  if (e.includes(':')) { const [a, t] = e.split(':').map(Number); return t === 0 ? `${a} o'clock` : t < 10 ? `${a} oh ${t}` : `${a} ${t}`; }
  const a = parseInt(e.slice(0, 4), 10); if (a < 1100 || a % 1000 < 10) return e;
  const t = e.slice(0, 2), r = parseInt(e.slice(2, 4), 10), n = e.endsWith('s') ? 's' : '';
  if (a % 1000 >= 100 && a % 1000 <= 999) { if (r === 0) return `${t} hundred${n}`; if (r < 10) return `${t} oh ${r}${n}`; }
  return `${t} ${r}${n}`;
}
function money(e) {
  const a = e[0] === '$' ? 'dollar' : 'pound';
  if (isNaN(Number(e.slice(1)))) return `${e.slice(1)} ${a}s`;
  if (!e.includes('.')) return `${e.slice(1)} ${a}${e.slice(1) === '1' ? '' : 's'}`;
  const [t, r] = e.slice(1).split('.'), n = parseInt(r.padEnd(2, '0'), 10);
  return `${t} ${a}${t === '1' ? '' : 's'} and ${n} ${e[0] === '$' ? (n === 1 ? 'cent' : 'cents') : (n === 1 ? 'penny' : 'pence')}`;
}
const point = e => { const [a, t] = e.split('.'); return `${a} point ${t.split('').join(' ')}`; };
const PUNCT = ';:,.!?¡¿—…"«»“”(){}[]';
const SPLIT = new RegExp(`(\\s*[${PUNCT.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}]+\\s*)+`, 'g');
function normalize(e) {
  return e.replace(/[‘’]/g, "'").replace(/«/g, '“').replace(/»/g, '”').replace(/[“”]/g, '"').replace(/\(/g, '«').replace(/\)/g, '»')
    .replace(/[^\S \n]/g, ' ').replace(/  +/, ' ').replace(/\bD[Rr]\.(?= [A-Z])/g, 'Doctor').replace(/\b(?:Mr\.|MR\.(?= [A-Z]))/g, 'Mister')
    .replace(/\b(?:Ms\.|MS\.(?= [A-Z]))/g, 'Miss').replace(/\b(?:Mrs\.|MRS\.(?= [A-Z]))/g, 'Mrs').replace(/\betc\.(?! [A-Z])/gi, 'etc')
    .replace(/\b(y)eah?\b/gi, "$1e'a").replace(/\d*\.\d+|\b\d{4}s?\b|(?<!:)\b(?:[1-9]|1[0-2]):[0-5]\d\b(?!:)/g, year).replace(/(?<=\d),(?=\d)/g, '')
    .replace(/[$£]\d+(?:\.\d+)?(?: hundred| thousand| (?:[bm]|tr)illion)*\b|[$£]\d+\.\d\d?\b/gi, money).replace(/\d*\.\d+/g, point)
    .replace(/(?<=\d)-(?=\d)/g, ' to ').replace(/(?<=\d)S/g, ' S').replace(/(?<=[BCDFGHJ-NP-TV-Z])'?s\b/g, "'S").replace(/(?<=X')S\b/g, 's')
    .replace(/(?:[A-Za-z]\.){2,} [a-z]/g, m => m.replace(/\./g, '-')).replace(/(?<=[A-Z])\.(?=[A-Z])/gi, '-').trim();
}
async function phonemes(text, us) {
  const t = normalize(text), parts = []; let last = 0;
  for (const m of t.matchAll(SPLIT)) { if (last < m.index) parts.push([false, t.slice(last, m.index)]); if (m[0].length) parts.push([true, m[0]]); last = m.index + m[0].length; }
  if (last < t.length) parts.push([false, t.slice(last)]);
  const lang = us ? 'en-us' : 'en';
  let p = (await Promise.all(parts.map(async ([isP, s]) => isP ? s : (await phon(s, lang)).join(' ')))).join('');
  p = p.replace(/kəkˈoːɹoʊ/g, 'kˈoʊkəɹoʊ').replace(/kəkˈɔːɹəʊ/g, 'kˈəʊkəɹəʊ').replace(/ʲ/g, 'j').replace(/r/g, 'ɹ').replace(/x/g, 'k').replace(/ɬ/g, 'l')
    .replace(/(?<=[a-zɹː])(?=hˈʌndɹɪd)/g, ' ').replace(/ z(?=[;:,.!?¡¿—…"«»“” ]|$)/g, 'z');
  if (us) p = p.replace(/(?<=nˈaɪn)ti(?!ː)/g, 'di');
  return p.trim();
}

async function speak(text, voice, speed) {
  const ph = await phonemes(text, !voice.startsWith('b'));
  const tok = [...ph].map(c => vocab[c]).filter(x => x !== undefined).slice(0, 510);
  if (!tok.length) return new Float32Array(0);
  const v = await voiceData(voice), k = Math.min(tok.length, 510) - 1, style = v.subarray(k * 256, k * 256 + 256);
  const ids = BigInt64Array.from([0, ...tok, 0].map(BigInt));
  const out = await session.run({ tokens: new ort.Tensor('int64', ids, [1, ids.length]), style: new ort.Tensor('float32', Float32Array.from(style), [1, 256]), speed: new ort.Tensor('float32', [speed], [1]) });
  return out.audio.data;
}

let chain = Promise.resolve();   // one sentence at a time: the session is not shared between runs
onmessage = e => {
  const { id, op } = e.data;
  chain = chain.then(async () => {
    try {
      await load(id);
      if (op === 'load') return postMessage({ id, ok: true });
      const audio = await speak(e.data.text, e.data.voice, e.data.speed);
      postMessage({ id, ok: true, audio }, [audio.buffer]);
    } catch (err) { postMessage({ id, error: String(err && err.message || err) }); }
  });
};
