// The natural voice: Kokoro-82M, run off the main thread from the site's own files (vendor/tts; credits in vendor/tts/NOTICE.txt).
// Messages in: {id, op: 'load'} | {id, op: 'speak', text, voice, speed}. Out: {id, progress} | {id, ok, audio} | {id, error}.
const BASE = new URL('../vendor/tts/', import.meta.url).href;
// the model (Kokoro with 8-bit stored weights, computed in full precision) comes as base64 text parts, so every file is a type the hosts serve; model.json says how many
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
    ort.env.wasm.wasmPaths = BASE; ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1)) : 1; ort.env.wasm.proxy = false;   // all cores where the page allows threads
    phon = (await import(BASE + 'phonemizer.js')).phonemize;
    vocab = await (await fetch(BASE + 'vocab.json')).json();
    const M = await (await fetch(BASE + 'model.json')).json(), TOTAL = M.total, PARTS = Array.from({ length: M.parts }, (_, i) => `${M.name}-${i}.txt`);
    // after the first download the model is kept decoded, as one file, so later visits read it in one step instead of decoding 110 MB of text
    const BIN = BASE + M.name + '.model', box = await caches.open('supernova-voice-1').catch(() => null);
    let bytes = null, got = 0;
    const hit = box && await box.match(BIN).catch(() => null);
    if (hit) { try { bytes = new Uint8Array(await hit.arrayBuffer()); got = bytes.length; if (got !== TOTAL) bytes = null; } catch (e) { bytes = null; } }
    if (bytes) postMessage({ id, progress: 1 });
    else {
      bytes = new Uint8Array(TOTAL); got = 0;
      for (const p of PARTS) {   // the model comes in parts; report progress as they arrive
        const r = await cached(BASE + p); if (!r.ok) throw new Error('model part ' + p + ': ' + r.status);
        const part = unb64(await r.text()); bytes.set(part, got); got += part.length; postMessage({ id, progress: got / TOTAL });
      }
      if (box && got === TOTAL) { try { await box.put(BIN, new Response(bytes.slice(0, got), { headers: { 'Content-Type': 'application/octet-stream' } })); for (const p of PARTS) await box.delete(BASE + p); } catch (e) {} }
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
  if (n) return `${t} ${r}s`;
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
// Kokoro was trained on misaki's pronunciations, so words come from misaki's dictionary (vendor/tts/lexicon-us.json, Apache-2.0);
// only words it lacks go to espeak, whose sounds are then rewritten in misaki's alphabet (as misaki's own espeak fallback does).
let LEX = null;
const lexicon = async () => LEX || (LEX = await (await cached(BASE + 'lexicon-us.json')).json());
const E2M = Object.entries({ 'ʔn̩': 'tn', 'ʔn': 'tn', 'ʔ': 't', 'aɪ': 'I', 'aʊ': 'W', 'dʒ': 'ʤ', 'eɪ': 'A', 'tʃ': 'ʧ', 'ɔɪ': 'Y', 'ʲo': 'jo', 'ʲə': 'jə', 'ʲ': '',
  'ɚ': 'əɹ', 'r': 'ɹ', 'x': 'k', 'ç': 'k', 'ɐ': 'ə', 'ɬ': 'l', '\u0303': '' }).sort((a, b) => b[0].length - a[0].length);
function e2m(ps, british) {
  for (const [a, b] of E2M) ps = ps.split(a).join(b);
  ps = ps.replace(/(\S)\u0329/g, 'ᵊ$1').replace(/\u0329/g, '').replace(/e/g, 'A');
  if (british) ps = ps.replace(/eə/g, 'ɛː').replace(/iə/g, 'ɪə').replace(/əʊ/g, 'Q');
  else ps = ps.replace(/oʊ/g, 'O').replace(/ɜːɹ/g, 'ɜɹ').replace(/ɜː/g, 'ɜɹ').replace(/ɪə/g, 'iə').replace(/ː/g, '');
  return ps.replace(/o/g, 'ɔ');
}
const LETTER = { A: 'ˈA', B: 'bˈi', C: 'sˈi', D: 'dˈi', E: 'ˈi', F: 'ˈɛf', G: 'ʤˈi', H: 'ˈAʧ', I: 'ˈI', J: 'ʤˈA', K: 'kˈA', L: 'ˈɛl', M: 'ˈɛm', N: 'ˈɛn', O: 'ˈO', P: 'pˈi', Q: 'kjˈu', R: 'ˈɑɹ', S: 'ˈɛs', T: 'tˈi', U: 'jˈu', V: 'vˈi', W: 'dˈʌbᵊlju', X: 'ˈɛks', Y: 'wˈI', Z: 'zˈi' };
const VOWEL = /^[ˈˌ]?[AIOWYaeiouæɑɐɒɔəɛɜɪʊʌᵊ]/;
// Names the dictionary lacks and espeak gets wrong, in the dictionary's own alphabet (checked against how the person or place is said)
const NAMES = { Antetokounmpo: 'ˌæntətəkˈunpO', Giannis: 'jˈɑnɪs', Jokic: 'jˈOkɪʧ', Kawhi: 'kəwˈI', Morant: 'məɹˈɑnt', Ovechkin: 'Ovˈɛʧkɪn', McDavid: 'məkdˈAvɪd',
  Tkachuk: 'kəʧˈʌk', Barkov: 'bˈɑɹkɔf', Brodeur: 'bɹOdˈɜɹ', Gretzky: 'ɡɹˈɛtski', Lemieux: 'ləmjˈu', Naismith: 'nˈAsmɪθ', Iqaluit: 'ikˈæluɪt', Nunavut: 'nˈunəvˌut',
  Haudenosaunee: 'hˌOdᵊnəʃˈOni', Anishinaabe: 'ənˌɪʃɪnˈɑbA', Michif: 'mɪʧˈif', "Mi'kmaq": 'mˈiɡmɑ', Wundt: 'vˈʊnt', Ebbinghaus: 'ˈɛbɪŋhˌWs', Champollion: 'ʃæmpˈOliən',
  Laozi: 'lˈWʣə', Daoism: 'dˈWɪzəm', Mahavira: 'məhɑvˈiɹə', Schengen: 'ʃˈɛŋən', Srebrenica: 'sɹˌɛbɹəntsˈitsə', Hoxha: 'hˈɔʤə', Pristina: 'pɹˈiʃtɪnə',
  Golgi: 'ɡˈOlʤi', Wernicke: 'vˈɛɹnɪkə', Broca: 'bɹˈOkə', Phineas: 'fˈɪniəs', Linnaeus: 'lɪnˈAəs', Virchow: 'fˈɪɹkO', Schwann: 'ʃwˈɑn', Schleiden: 'ʃlˈIdən',
  Leibniz: 'lˈIbnɪts', Copernicus: 'kOpˈɜɹnɪkəs', Ramesses: 'ɹˈæməsiz', Ptolemy: 'tˈɑləmi', Ptolemies: 'tˈɑləmiz', Ashoka: 'əʃˈOkə', Maurya: 'mˈWɹjə',
  Behistun: 'bˌAhɪstˈun', Darius: 'dəɹˈIəs', Cartier: 'kɑɹtjˈA', Compostela: 'kˌɑmpəstˈɛlə', Kalinga: 'kəlˈɪŋɡə', Mesoamerica: 'mˌɛzOəmˈɛɹɪkə',
  Turkiye: 'tˈʊɹkijA', Cordoba: 'kˈɔɹdəbə', Visegrad: 'vˈiʃɛɡɹɑd', Catalhoyuk: 'ʧˌɑtəlhəjˈuk', Wallonia: 'wɑlˈOniə', Pigou: 'pˈiɡu', "d'Ivoire": 'divwˈɑɹ', Turing: 'tˈʊɹɪŋ', Niger: 'niʒˈɛɹ', Lyon: 'liˈOn', Metis: 'mAtˈi', Aquinas: 'əkwˈInəs', Ivoire: 'ivwˈɑɹ', Fermat: 'fɛɹmˈɑ', Quran: 'kɔɹˈɑn', Musa: 'mˈusə', Michel: 'miʃˈɛl', Hagia: 'hˈAjə', Machu: 'mˈɑʧu', Picchu: 'pˈiʧu', Wittgenstein: 'vˈɪtɡənʃtˌIn', Antonio: 'æntˈOniO', Jacques: 'ʒˈɑk', Airbnb: 'ˈɛɹ bˌi ˌɛn bˈi', Coriolis: 'kˌɔɹiˈOlɪs', Esports: 'ˈispˌɔɹts', Cruyff: 'kɹˈYf', Teotihuacan: 'tˌAOtiwəkˈɑn', Clausewitz: 'klˈWzəvɪts', Bolivar: 'bOlˈivɑɹ', Phnom: 'pənˈɔm', Nadal: 'nədˈɑl', Montesquieu: 'mˈɑntəskjˌu', Djokovic: 'ʤˈOkəvɪʧ', Chatelier: 'ʃɑtəljˈA', Schindler: 'ʃˈɪndləɹ', Maillard: 'mˈIjɑɹ', Bukhara: 'bukˈɑɹə', Jahan: 'ʤəhˈɑn', Vedas: 'vˈAdəz', Vimy: 'vˈimi', Cordoba: 'kˈɔɹdəbə', Mughal: 'mˈuɡəl', Mughals: 'mˈuɡəlz', Mendeleev: 'mˌɛndəlˈAəf', Descartes: 'dAkˈɑɹt', Rene: 'ɹənˈA', Camus: 'kæmˈu', Sartre: 'sˈɑɹtɹə', Goethe: 'ɡˈɜɹtə', Dostoevsky: 'dˌɑstəjˈɛfski', Tchaikovsky: 'ʧIkˈɔfski', Debussy: 'dəbjusˈi', Monet: 'mOnˈA', Degas: 'dAɡˈɑ', Renoir: 'ɹɛnwˈɑɹ', Cezanne: 'sAzˈæn', Gaudi: 'ɡWdˈi', 'Le Corbusier': 'lə kɔɹbuzjˈA', Corbusier: 'kɔɹbuzjˈA', Versailles: 'vɛɹsˈI', Louvre: 'lˈuvɹə', Reims: 'ɹˈæns', Bordeaux: 'bɔɹdˈO', Leipzig: 'lˈIpsɪɡ', Munich: 'mjˈunɪk', Zurich: 'zˈʊɹɪk', Xi: 'ʃˈi', Beijing: 'bAʤˈɪŋ', Qin: 'ʧˈɪn', Qing: 'ʧˈɪŋ', Zhou: 'ʤˈO', Tang: 'tˈɑŋ', Xinjiang: 'ʃˌɪnʤiˈɑŋ', Mao: 'mˈW', Gaokao: 'ɡˈWkW', US: 'jˌuˈɛs', COVID: 'kˈOvɪd', FIBA: 'fˈibə', CUSMA: 'kˈuzmə', BATNA: 'bˈætnə', ZOPA: 'zˈOpə', JSON: 'ʤˈAsᵊn', ETOPS: 'itˈɑps', AL: 'ˌAˈɛl', OB: 'ˌOˈbi', CO: 'sˌiˈO', ROE: 'ˌɑɹˌOˈi', ITLOS: 'ˈɪtlɑs', UNCLOS: 'ˈʌŋklɑs', Pigouvian: 'pɪɡˈuviən', Woese: 'wˈOz', Margulis: 'mˈɑɹɡjəlɪs' };
const plain = w => w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ø/g, 'o').replace(/æ/g, 'ae').replace(/ß/g, 'ss');
// British spellings, tried in their American form: the dictionary is American ("colour" is "color", "defence" is "defense")
function american(w) {
  const x = w.toLowerCase(), out = [];
  const R = [[/our(s|ed|ing|ite|ites|able|ful)?$/, 'or$1'], [/tre(s|d)?$/, 'ter$1'], [/is(e|es|ed|ing|ation|ations|er|ers)$/, 'iz$1'], [/ys(e|es|ed|ing)$/, 'yz$1'], [/ence$/, 'ense'],
    [/^defence/, 'defense'], [/^offence/, 'offense'], [/ae/g, 'e'], [/oe(?=[^s]|$)/g, 'e'], [/ll(ed|ing|er|ers)$/, 'l$1'], [/ogue$/, 'og'], [/^grey/, 'gray'], [/amme$/, 'am'], [/^practise/, 'practice'], [/^tyre/, 'tire'], [/^jewellery$/, 'jewelry']];
  for (const [a, b] of R) { const y = x.replace(a, b); if (y !== x) out.push(y); }
  return out;
}
function look(L, w) {
  if (/^[A-Z]{2,5}'S$/.test(w)) { const k = w.slice(0, -2), b = NAMES[k] || (/[AEIOU]/.test(k) && k.length > 3 && L[k]) || k.split('').map(c => LETTER[c]).join(' '); return b + 'z'; }   // "ETFs", after the clean-up step marks it
  if (/^[A-Z]{2,5}s$/.test(w) && !L[w]) { const b = look(L, w.slice(0, -1)) || w.slice(0, -1).split('').map(c => LETTER[c]).join(' '); return b + 'z'; }
  const n = NAMES[w] ?? NAMES[plain(w)] ?? NAMES[plain(w).replace(/'s$/, '')] ?.concat?.('z'); if (n) return n;
  const v = L[w] ?? L[w.toLowerCase()] ?? L[w[0].toUpperCase() + w.slice(1).toLowerCase()];
  if (v) return v;
  const p = plain(w); if (p !== w) { const q = look(L, p); if (q) return q; }   // Québec, Montréal, José
  for (const a of american(w)) { const q = L[a]; if (q) return q; }
  let m = w.match(/^(.+?)['’]s$/); if (m) { const b = look(L, m[1]); if (b) return b + (/[sz ʃʒʧʤ]$/.test(b) ? 'ᵻz' : /[ptkfθ]$/.test(b) ? 's' : 'z'); }
  if (w.includes('-')) { const ps = w.split('-').map(x => x && look(L, x)); if (ps.every(Boolean)) return ps.join(' '); }
  if (/^[A-Z]{2,5}s?$/.test(w)) { const ps = [...w.replace(/s$/, '')].map(c => L[c]); if (ps.every(Boolean)) return ps.join(' ') + (w.endsWith('s') ? 'z' : ''); }   // NHL, NBA, MVPs
  m = w.match(/^(.+?)(s|es)$/); if (m && /^[a-z]/.test(w)) { const b = look(L, m[1]); if (b) return b + (/[sz ʃʒʧʤ]$/.test(b) ? 'ᵻz' : /[ptkfθ]$/.test(b) ? 's' : 'z'); }
  return null;
}
async function espeakWord(w, us) { return e2m((await phon(w, us ? 'en-us' : 'en')).join(' ').trim(), !us); }
async function phonemes(text, us) {
  const t = normalize(text), L = us ? await lexicon() : null;
  const toks = t.match(/\p{L}[\p{L}'’]*(?:-\p{L}[\p{L}'’]*)*|\d[\d,.:]*\p{L}*|\s+|[^\s\p{L}\d]/gu) || [];   // letters in any alphabet: "Montréal" is one word
  const out = await Promise.all(toks.map(async x => {
    if (/^\s+$/.test(x)) return ' ';
    if (x === 'a') return 'ə';   // the article is unstressed: "uh", not "ay"
    const nm = x.match(/^(\d[\d,.:]*)(s|th|st|nd|rd)?$/i);   // 1990s, 90s, 21st: say the number, then its ending
    if (nm) { const p = await espeakWord(nm[1].replace(/,/g, ''), us); return nm[2] && nm[2].toLowerCase() === 's' ? p.replace(/i$/, 'iz').replace(/([^z])$/, '$1z') : nm[2] ? await espeakWord(x, us) : p; }
    if (/^[\p{L}\d]/u.test(x)) { const p = L && /^\p{L}/u.test(x) ? look(L, x) : null; return p != null ? p : await espeakWord(x, us); }
    return { '«': '“', '»': '”' }[x] || x;   // punctuation, as the model knows it
  }));
  for (let i = 0; i < toks.length; i++) if (/^the$/i.test(toks[i])) { const nx = out.slice(i + 1).find(p => p.trim()); out[i] = nx && VOWEL.test(nx.trim()) ? 'ði' : 'ðə'; }
  return out.join('').replace(/ +/g, ' ').trim();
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
      if (op === 'phonemes') return postMessage({ id, ok: true, ph: await phonemes(e.data.text, !String(e.data.voice || 'a').startsWith('b')) });   // for checking pronunciation
      const audio = await speak(e.data.text, e.data.voice, e.data.speed);
      postMessage({ id, ok: true, audio }, [audio.buffer]);
    } catch (err) { postMessage({ id, error: String(err && err.message || err) }); }
  });
};
