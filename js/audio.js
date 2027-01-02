// Audio: any lesson can be read aloud.
// Natural voices: Kokoro, an open-source neural voice that runs inside the browser (downloads about 90 MB once,
// then cached). Device voices: the browser's built-in ones, used when the natural voice can't load.
import { S, save } from './core.js';
import { loadVoice, speakSamples } from './tts.js';

const synth = window.speechSynthesis;
// Recorded narration: the most-used lessons are read by the natural voice ahead of time (tools/record_audio.py), so they play at once,
// with no model download and no waiting. data/audio.json lists them, with a fingerprint of the text so an edited lesson is never read stale.
let REC = {};
fetch(new URL('../data/audio.json', import.meta.url)).then(r => r.ok ? r.json() : {}).then(j => { REC = j || {}; }).catch(() => {});
const fnv = t => { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };
const lessonKey = () => { const m = location.hash.match(/^#\/c\/([^/]+)\/([^/?#]+)/); return m ? m[1] + '/' + m[2] : ''; };
let queue = [], pos = 0, playing = false, paused = false, gen = 0, current = null, audio = null;

const voices = () => (synth ? synth.getVoices() : []).filter(v => /^en/i.test(v.lang));
// Voices are ranked by how human they sound. Neural voices (Edge "Online (Natural)", Safari "Premium"/"Enhanced",
// Chrome's Google voices) sound like a person; older system voices sound robotic and come last.
const MALE = /(guy|andrew|brian|christopher|eric|roger|steffan|ryan|thomas|william|liam|daniel|arthur|oliver|james|aaron|alex|tom|evan|nathan|google uk english male|\bmale\b)/i;
function score(v) {
  const n = v.name; let s = 0;
  if (/online \(natural\)|natural|neural/i.test(n)) s += 60;
  if (/premium/i.test(n)) s += 55; if (/enhanced/i.test(n)) s += 45;
  if (/^google/i.test(n)) s += 30;
  if (/en-(GB|US|CA|AU)/i.test(v.lang)) s += 5;
  if (MALE.test(n) && !/female/i.test(n)) s += 20;                 // an adult male voice by default
  if (/(compact|espeak|fred|albert|bad news|bells|boing|bubbles|cellos|whisper|zarvox|trinoids|junior|ralph|kathy|princess|organ|jester|superstar|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley)/i.test(n)) s -= 80;
  if (!v.localService) s += 3;                                       // network voices are usually the neural ones
  return s;
}
// Only voices that sound like a person are offered: neural voices (Edge "Natural", Safari/macOS/iOS "Premium" and "Enhanced")
// and Android's Google speech engine. Robotic system voices are never used.
const ANDROID = /Android/i.test(navigator.userAgent || '');
const human = v => score(v) >= 45 || (ANDROID && !/compact|espeak/i.test(v.name));
export const rankedVoices = () => voices().filter(human).sort((a, b) => score(b) - score(a));
// Prefer the saved voice, then the most human-sounding one.
function pickVoice() {
  const vs = rankedVoices(); if (!vs.length) return null;
  return vs.find(v => v.name === S.settings.voice) || vs[0];
}
// ---------- natural (neural) voices ----------
const NATURAL = [['n:af_heart', 'Heart (US), most natural'], ['n:af_bella', 'Bella (US)'], ['n:bf_emma', 'Emma (UK)'], ['n:am_michael', 'Michael (US)'], ['n:am_fenrir', 'Fenrir (US)'], ['n:am_puck', 'Puck (US)'], ['n:bm_george', 'George (UK)']];
// The natural voice (Kokoro) runs from the site's own files, in a worker, inside Claude too (js/tts.js, vendor/tts)
const canNatural = typeof WebAssembly === 'object' && typeof Worker === 'function' && !S.settings.noNatural;
// one-time move to the natural voice: an earlier version could save a robotic device voice as your choice when the natural one failed
// and once more to Heart, the most natural-sounding voice, for anyone still on the earlier default
if (canNatural && !S.settings.voiceV3) { const v = String(S.settings.voice || ''); if (!v.startsWith('n:') || v === 'n:am_michael' || v === 'n:am_adam') S.settings.voice = 'n:af_heart'; S.settings.voiceV2 = S.settings.voiceV3 = 1; try { save(); } catch (e) {} }
let FALLBACK = false;   // natural voice failed this visit: read with the device voice, but keep the choice
const natural = () => canNatural && !FALLBACK && String(S.settings.voice || 'n:af_heart').startsWith('n:');
const naturalId = () => (String(S.settings.voice || '').startsWith('n:') ? S.settings.voice : 'n:af_heart').slice(2);
let TTS = null, ttsLoading = null;
function loadTTS() {
  if (TTS) return Promise.resolve(TTS);
  if (!ttsLoading) ttsLoading = loadVoice(p => { if (waiting) note(p < 1 ? `Loading the natural voice: ${Math.round(p * 100)}% (about 110 MB, first time only, then saved)` : 'Starting the natural voice'); })
    .then(() => { TTS = true; if (waiting) note(''); return TTS; }).catch(e => { ttsLoading = null; throw e; });
  return ttsLoading;
}
// for the first seconds only, while the natural voice loads: the device's best English voice, even a plain one (never the novelty voices)
const bridge = () => pickVoice() || voices().filter(v => score(v) > -50).sort((a, b) => score(b) - score(a))[0] || null;
let waiting = false, handing = false;   // waiting: the learner tapped Listen and the natural voice isn't ready; handing: a device voice reads until it is
// Load the natural voice in the background as soon as a lesson opens, so Listen starts at once. Already saved on this device: always.
// Not yet downloaded (about 110 MB): only on a computer, not on a phone or a metered connection; phones download it on the first Listen.
async function warm() {
  if (!canNatural || TTS || ttsLoading || !String(S.settings.voice || 'n:af_heart').startsWith('n:') || REC[lessonKey()]) return;
  let saved = false; try { const c = await caches.open('supernova-voice-1'), ks = await c.keys(); saved = ks.some(r => /\.model$/.test(r.url)); } catch (e) {}
  const phone = matchMedia('(pointer: coarse)').matches || (navigator.connection && (navigator.connection.saveData || /2g|3g/.test(navigator.connection.effectiveType || '')));
  if (saved || !phone) setTimeout(() => loadTTS().catch(() => {}), saved ? 300 : 2500);
}
const note = t => { const n = document.getElementById('au-note'); if (n) n.textContent = t; };
// Long paragraphs are read sentence group by sentence group, so the voice can start quickly and never cuts off.
function chunks(text) {
  const out = []; let cur = '';
  for (const s of text.match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) || [text]) { if ((cur + s).length > 300 && cur) { out.push(cur.trim()); cur = ''; } cur += s; }
  if (cur.trim()) out.push(cur.trim()); return out;
}
const made = new Map();
function render(i) {
  if (!made.has(i)) made.set(i, speakSamples(queue[i].text, naturalId(), Number(S.settings.rate || 1)));
  return made.get(i);
}
export const voiceQuality = v => !v ? 'none' : 'natural';

// Text written for the eye, rewritten for the ear: no symbols or abbreviations read letter by letter.
// Roman numerals: "World War II" is World War Two, "Super Bowl LX" is Super Bowl 60, "Henry VIII" is Henry the 8th
const ROMAN = r => { const v = { I: 1, V: 5, X: 10, L: 50, C: 100 }; let n = 0; for (let i = 0; i < r.length; i++) { const a = v[r[i]], b = v[r[i + 1]] || 0; n += a < b ? -a : a; } return n; };
const CARDINAL_BEFORE = 'World War|Vatican|Nicaea|Constantinople|Lateran|Super Bowl|WrestleMania|Apollo|Title|Chapter|Part|Phase|Act|Book|Volume|Class|Stage|Type|Grade|Level|Article|Amendment|Section|Round|Schedule|Pillar|Basel|Gen';
const romans = t => t.replace(/\bWWII\b/g, 'World War Two').replace(/\bWWI\b/g, 'World War One')
  .replace(new RegExp(`\\b(${CARDINAL_BEFORE}) ([IVXL]+)\\b(?!\\.)`, 'g'), (m, w, r) => `${w} ${ROMAN(r)}`)
  .replace(/\b([A-Z][a-zé]+) (II|III|IV|VI|VII|VIII|IX|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX|XXI|XXII|XXIII)\b('s)?/g, (m, w, r, p) => `${w} the ${ORD[ROMAN(r)] || ROMAN(r)}${p || ''}`);
const ORD = [, 'First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth', 'Tenth', 'Eleventh', 'Twelfth', 'Thirteenth', 'Fourteenth', 'Fifteenth', 'Sixteenth', 'Seventeenth', 'Eighteenth', 'Nineteenth', 'Twentieth', 'Twenty-first', 'Twenty-second', 'Twenty-third'];
// fractions in words when they are everyday ones; "9/11" and "24/7" as people say them
const DEN = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['quarter', 'quarters'], 5: ['fifth', 'fifths'], 6: ['sixth', 'sixths'], 8: ['eighth', 'eighths'], 10: ['tenth', 'tenths'] };
const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const fracs = t => t.replace(/\b9\/11\b/g, 'nine eleven').replace(/\b24\/7\b/g, 'twenty-four seven')
  .replace(/\b([1-9])\/(2|3|4|5|6|8|10)\b(?![\d/])/g, (m, n, d) => Number(n) < Number(d) ? `${NUMW[n]} ${DEN[d][n === '1' ? 0 : 1]}` : m);
const SPOKEN = [[/°\s?C\b/g, ' degrees Celsius'], [/°\s?F\b/g, ' degrees Fahrenheit'], [/\bJr\./g, 'Junior'], [/\bSr\./g, 'Senior'], [/\bNo\. ?(?=\d)/g, 'number '],
  [/([$£€])\s?(\d[\d.,]*)\s?bn\b/g, '$1$2 billion'], [/([$£€])\s?(\d[\d.,]*)\s?m\b/g, '$1$2 million'], [/\bkm\/h\b/g, 'kilometres per hour'], [/\bmph\b/g, 'miles per hour'],
  [/(\d) ?kWh\b/g, '$1 kilowatt hours'], [/(\d) ?MW\b/g, '$1 megawatts'], [/(\d) ?GW\b/g, '$1 gigawatts'], [/(\d) ?kHz\b/g, '$1 kilohertz'], [/(\d) ?Hz\b/g, '$1 hertz'],
  [/(\d) ?GB\b/g, '$1 gigabytes'], [/(\d) ?MB\b/g, '$1 megabytes'], [/(\d) ?TB\b/g, '$1 terabytes'], [/(\d) ?mL\b/gi, '$1 millilitres'], [/(\d) L\b/g, '$1 litres'],
  [/(\d) ?kg\b/g, '$1 kilograms'], [/(\d) ?mg\b/g, '$1 milligrams'], [/(\d) g\b/g, '$1 grams'], [/(\d) ?mm\b/g, '$1 millimetres'], [/(\d) m\b/g, '$1 metres'], [/(\d) ?lbs?\b/g, '$1 pounds'], [/(\d) ?ft\b/g, '$1 feet'], [/(\d) mi\b/g, '$1 miles'],
  [/\s?→\s?/g, ', then '], [/\s?←\s?/g, ', from '], [/\s?↔\s?/g, ' and '], [/\b(about|roughly) ≈\s?/g, '$1 '], [/\s?≈\s?/g, ' about '], [/\s?≠\s?/g, ' is not equal to '], [/\s?≤\s?/g, ' is at most '], [/\s?≥\s?/g, ' is at least '],
  [/\s?±\s?/g, ' plus or minus '], [/∞/g, 'infinity'], [/(\w|\)) > (?=[\w(-])/g, '$1 is greater than '], [/(\w|\)) < (?=[\w(-])/g, '$1 is less than '], [/…/g, '...'],
  [/\bc\. ?(?=\d)/g, 'around '], [/\bSt\.? (?=[A-Z])/g, 'Saint '], [/\bMt\.? (?=[A-Z])/g, 'Mount '], [/\bkm²/g, 'square kilometres'], [/\b(1\d)00s\b/g, '$1 hundreds'], [/(\d{3,4})\s*[-–]\s*(\d{2,4})/g, '$1 to $2'], [/\bBC\b/g, 'B.C.'], [/\bAD\b/g, 'A.D.'],
  [/\be\.g\./gi, 'for example'], [/\bi\.e\./gi, 'that is'], [/\betc\./gi, 'and so on'], [/\bvs\.?\b/gi, 'versus'], [/%/g, ' percent'],
  [/×/g, ' times '], [/÷/g, ' divided by '], [/−/g, ' minus '], [/=/g, ' equals '], [/²/g, ' squared'], [/³/g, ' cubed'], [/½/g, 'one half'], [/π/g, 'pi'],
  [/√(\d+)/g, 'the square root of $1'], [/(\d)\/(\d)/g, '$1 over $2'], [/°/g, ' degrees'], [/\bkm\b/g, 'kilometres'], [/\bcm\b/g, 'centimetres'], [/&/g, ' and '], [/[“”"]/g, '']];
// chess notation said aloud: "2.Nf3" is "2: knight to f3", "exd4" is "e takes d4", "O-O" is "castles"
const PIECE = { N: 'knight', B: 'bishop', R: 'rook', Q: 'queen', K: 'king' };
const chessSay = t => /(^|\s)1\.\s?[a-hNBRQKO]/.test(t) ? t.replace(/(^|\s)(\d+)\.(?=[a-hNBRQKO])/g, '$1$2: ').replace(/\bO-O-O\b/g, 'castles queenside').replace(/\bO-O\b/g, 'castles')
  .replace(/\b([NBRQK])([a-h1-8])?(x?)([a-h][1-8])\b/g, (m, p, d, x, sq) => `${PIECE[p]} ${x ? 'takes' : 'to'} ${sq}`).replace(/\b([a-h])x([a-h][1-8])\b/g, '$1 takes $2') : t;
// decades and centuries: "1990s" is "the 1990s" said as a decade, "c." before a year is "around"
const speakable = t => SPOKEN.reduce((x, [a, b]) => x.replace(a, b), fracs(romans(chessSay(t.replace(/\s+/g, ' ').trim()))));
// A teacher signposts: section headings become spoken transitions.
const TRANSITION = { 'why it matters': 'First, why this matters.', 'the basic idea': "Here's the basic idea.", 'how it works': "Now, how it works.", 'going deeper': "Let's go a bit deeper.", 'in context': 'Finally, some context.', 'watch out for': 'A few things to watch out for.', 'common mistakes': 'Some common mistakes.', 'more to know': 'A few more things to know.' };
const VARIANTS = { 'why it matters': ['First, why this matters.', 'Start with why this is worth knowing.', 'Here is why it matters.'], 'the basic idea': ["Here's the basic idea.", 'The core of it is simple.', 'Now the main idea.'],
  'more to know': ['A few more things to know.', 'There is a little more.', 'Some more you should know.'], 'going deeper': ["Let's go a bit deeper.", 'Now a closer look.', 'Going one level deeper.'] };
const OPEN = ['Today: {t}.', 'This lesson is about {t}.', 'Here we look at {t}.'];
let seed = 0; const pick = a => a[seed % a.length];
const asSpoken = el => { const t = el.textContent.trim();
  if (el.tagName === 'H1') return pick(OPEN).replace('{t}', t);
  if (el.tagName === 'H2') { const k = (el.dataset.h || t).toLowerCase(); return VARIANTS[k] ? pick(VARIANTS[k]) : TRANSITION[k] || t + '.'; }
  return speakable(t); };
// a "Term: definition" row is read as the term, a pause, then the definition, never run together
const factText = el => { const dt = el.querySelector('dt'), dd = el.querySelector('dd'); return dt ? `${speakable(dt.textContent)}. ${speakable(dd ? dd.textContent : '')}` : speakable(el.textContent); };

export function audioBar() {
  if (!synth && !canNatural) return '';
  return `<div class="audiobar" role="group" aria-label="Listen to this lesson">
    <button class="au-btn" id="au-play" onclick="SN.listen()" hidden><span class="au-ic play" aria-hidden="true"></span><span class="au-txt"><b>Listen</b><span class="au-min" id="au-min"></span></span></button>
    <button class="au-btn on" id="au-stop" onclick="SN.listenStop()" hidden><span class="au-ic stop" aria-hidden="true"></span><span class="au-txt"><b>Stop</b><span class="au-min">Reading aloud</span></span></button>
    <span class="au-sep" hidden></span>
    <label class="au-field" hidden><span>Speed</span><select aria-label="Speed" onchange="SN.listenRate(this.value)">${[0.8, 0.9, 1, 1.15, 1.3, 1.5].map(r => `<option value="${r}" ${Number(S.settings.rate || 1) === r ? 'selected' : ''}>${r}×</option>`).join('')}</select></label>
    <span class="au-sep" hidden></span>
    <label class="au-field" hidden><span>Voice</span><select id="au-voice" aria-label="Voice" onchange="SN.listenVoice(this.value)"></select></label>
    <button class="au-more" onclick="const b=this.parentNode,o=b.classList.toggle('open');this.setAttribute('aria-expanded',String(o))" aria-expanded="false">Voice and speed</button>
    <p class="au-note" id="au-note"></p></div>`;
}
function fillVoices() {
  const sel = document.getElementById('au-voice'); if (!sel) return;
  const cur = pickVoice();
  const nice = n => n.replace(/[<>&"]/g, '').replace(/^(Microsoft|Google) /, '').replace(/ Online \(Natural\)/, '').replace(/\s*-\s*English.*$/, '');
  const saved = S.settings.voice || (canNatural ? 'n:af_heart' : cur && cur.name);
  sel.innerHTML = (canNatural ? `<optgroup label="Natural voices">${NATURAL.map(([id, n]) => `<option value="${id}" ${saved === id ? 'selected' : ''}>${n}</option>`).join('')}</optgroup>` : '')
    + (rankedVoices().length ? `<optgroup label="This device">${rankedVoices().map(v => `<option value="${v.name.replace(/[<>&"]/g, '')}" ${saved === v.name ? 'selected' : ''}>${nice(v.name)}</option>`).join('')}</optgroup>` : '');
  const ok = canNatural || cur, bar = sel.closest('.audiobar');
  bar.querySelectorAll('label, .au-sep').forEach(el => { el.hidden = !ok; });
  setState(playing ? (paused ? 'paused' : 'playing') : 'idle', ok);
  const words = (document.querySelector('.lesson') || document.body).innerText.split(/\s+/).length, mins = Math.max(1, Math.round(words / 150 / Number(S.settings.rate || 1)));
  const m = document.getElementById('au-min'); if (m && !playing) m.textContent = `About ${mins} min`;
  if (!ok) note(synth && synth.getVoices().length ? 'Listening needs a human-sounding voice, and this browser has only robotic ones. Try Microsoft Edge or Safari.' : '');
}
// One button: Listen, then Pause / Resume while reading; Stop beside it.
function setState(st, show = true) {
  const p = document.getElementById('au-play'), s = document.getElementById('au-stop'); if (!p) return;
  p.hidden = !show; s.hidden = st === 'idle';
  const label = { idle: 'Listen', playing: 'Pause', paused: 'Resume', loading: 'Loading' }[st];
  p.querySelector('b').textContent = label;
  p.querySelector('.au-ic').className = 'au-ic ' + (st === 'playing' ? 'pause' : st === 'loading' ? 'wait' : 'play');
  if (st !== 'idle') p.querySelector('.au-min').textContent = st === 'loading' ? 'Preparing the voice' : natural() && !handing ? 'Natural voice' : 'Reading aloud';
}
if (synth) synth.onvoiceschanged = fillVoices;
new MutationObserver(() => { const el = document.getElementById('au-voice'); if (el && !el.dataset.filled) { el.dataset.filled = '1'; fillVoices(); warm(); } }).observe(document.body, { childList: true, subtree: true });

// photo credits and the guided visual's own caption are never read out
function blocks() { return [...document.querySelectorAll('.lesson > h1, .lesson .lsec h2, .lesson .lsec > p, .lesson .lsec > .rich, .lesson .lsec .tchips, .lesson .lsec .fact, .lesson figure figcaption')]
  .filter(el => !(el.tagName === 'FIGCAPTION' && (el.closest('.guide') || el.closest('figure.photo') || /CC BY|CC0|Public domain|Wikimedia|Photo:|Image:/i.test(el.textContent)))); }
function build(parts = natural()) {   // what will be read, in order: each block, long ones split into parts
  seed = [...location.hash].reduce((a, ch) => a + ch.charCodeAt(0), 0);
  const q = []; blocks().forEach(el => { const t = el.tagName === 'H1' || el.tagName === 'H2' ? asSpoken(el) : el.dataset.say ? el.dataset.say : el.classList.contains('fact') ? factText(el) : speakable(el.textContent); (parts ? chunks(t) : [t]).forEach((text, k, all) => q.push({ el, text, last: k === all.length - 1 })); });
  const chk = document.getElementById('check'); if (chk && q.length) q.push({ el: chk, text: pick(["That's the lesson. When you're ready, try the quiz below.", 'That covers it. The quiz below checks what stuck.', 'And that is the lesson. Try the quiz when you are ready.']), last: true });
  return q;
}
const pauseAfter = it => !it.last ? 60 : it.el.tagName === 'H1' || it.el.tagName === 'H2' ? 380 : it.el.classList.contains('fact') ? 280 : 220;   // breaths between paragraphs and after headings
function mark(it) {
  document.querySelectorAll('.speaking').forEach(e => e.classList.remove('speaking'));
  if (it) document.dispatchEvent(new CustomEvent('sn:reading', { detail: it.el }));   // the guided visual follows the narrator
  if (it) { it.el.classList.add('speaking'); if (!it.el.dataset.seen) { it.el.dataset.seen = 1; it.el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }
}
// Natural voice: each part is scheduled to start the moment the one before ends, plus a short breath, with no player
// start-up gap; parts are prepared ahead as fast as the computer allows, and the highlight follows the clock.
let ctx = null, srcs = [], timeline = [], ticker = null;
const BREATH = it => !it.last ? 0.06 : it.el.tagName === 'H1' || it.el.tagName === 'H2' ? 0.45 : it.el.classList.contains('fact') ? 0.32 : 0.28;

// The sound player must be switched on inside the tap itself, or iPhones and iPads keep it silent
function unlock() {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  if (!ctx) { try { ctx = new AC(); } catch (e) { return; } }
  try { const b = ctx.createBuffer(1, 1, 22050), s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination); s.start(0); } catch (e) {}
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
}
// Recorded lessons play from one file; the highlight follows its clock
function recorded() {
  const v = String(S.settings.voice || 'n:af_heart'); if (!v.startsWith('n:') && S.settings.voice) return null;
  const r = REC[lessonKey()]; if (!r) return null;
  const q = build(true); return r.h === fnv(q.map(x => x.text).join('\n')) ? { r, q } : null;
}
function playRecorded({ r, q }) {
  queue = q; pos = 0; playing = true; paused = false; gen++; const g = gen;
  audio = new Audio(new URL('../' + r.f, import.meta.url).href); audio.preload = 'auto';
  audio.playbackRate = Number(S.settings.rate || 1); try { audio.preservesPitch = true; } catch (e) {}
  const at = t => { let i = 0; for (let k = 0; k < r.t.length; k++) if (r.t[k] <= t + 0.05) i = k; return i; };
  audio.ontimeupdate = () => { if (g !== gen || !audio) return; const i = at(audio.currentTime); if (i !== pos || !document.querySelector('.speaking')) { pos = i; mark(queue[pos]); } };
  audio.onended = () => { if (g === gen) stop(); };
  audio.onerror = () => { if (g !== gen) return; audio = null; FALLBACK_REC = true; playing = false; SN.listen(); };   // file missing: read live instead
  mark(queue[0]); setState('playing');
  const p = audio.play(); if (p && p.catch) p.catch(() => { if (g === gen && audio) { paused = true; setState('paused'); } });
}
let FALLBACK_REC = false;
async function pump(g) {
  if (!ctx) unlock();
  if (ctx.state === 'suspended') await ctx.resume();
  let at = ctx.currentTime + 0.08; srcs = []; timeline = [];
  clearInterval(ticker); ticker = setInterval(() => { if (g !== gen || paused) return; const t = ctx.currentTime, cur = timeline.filter(x => x.t <= t).pop();
    if (cur && cur.i !== pos) { pos = cur.i; mark(queue[pos]); } const last = timeline[timeline.length - 1];
    if (last && last.i === queue.length - 1 && t > last.end + 0.2) stop(); }, 120);
  setState('playing');
  await Promise.all([pos, pos + 1, pos + 2].filter(k => k < queue.length).map(k => render(k).catch(() => null)));
  if (g !== gen) return;
  at = ctx.currentTime + 0.05;
  for (let i = pos; i < queue.length; i++) {
    const now = render(i);   // this part first, then three ahead (the voice makes them one at a time, in order)
    for (let k = i + 1; k <= i + 3 && k < queue.length; k++) render(k).catch(() => {});
    let a; try { a = await now; } catch (e) { continue; }
    if (g !== gen) return;
    if (!a.length) continue;
    const buf = ctx.createBuffer(1, a.length, 24000); buf.copyToChannel(a, 0);
    const src = ctx.createBufferSource(); src.buffer = buf; src.connect(ctx.destination);
    at = Math.max(at, ctx.currentTime + 0.03); src.start(at); srcs.push(src);
    timeline.push({ i, t: at, end: at + buf.duration }); at += buf.duration + BREATH(queue[i]);
    made.delete(i - 2);
  }
}
async function speakNext() {
  if (!playing || pos >= queue.length) { stop(); return; }
  const it = queue[pos], g = gen; mark(it);
  if (natural() && !handing) { pump(g); return; }
  const u = new SpeechSynthesisUtterance(it.text), v = handing ? bridge() : pickVoice(); if (!v) { stop(); return; }
  u.voice = v; u.lang = v.lang; u.rate = 0.95 * Number(S.settings.rate || 1); u.pitch = 1;
  u.onend = () => { if (g !== gen) return; pos++;
    if (handing && TTS) {   // the natural voice is ready: it carries on from the next paragraph
      handing = false; waiting = false; note(''); const el = queue[pos] && queue[pos].el, q = build(true), i = el ? q.findIndex(x => x.el === el) : -1;
      if (i < 0) { stop(); return; } queue = q; pos = i; speakNext(); return; }
    setTimeout(() => { if (g === gen) speakNext(); }, pauseAfter(it)); };
  u.onerror = () => { if (g !== gen) return; pos++; speakNext(); };
  current = u; if (synth.paused) synth.resume(); synth.speak(u);
}
function stop() {
  handing = false; waiting = false; playing = false; paused = false; gen++; if (synth) synth.cancel(); if (audio) { audio.pause(); audio = null; }
  srcs.forEach(x => { try { x.stop(); } catch (e) {} }); srcs = []; timeline = []; clearInterval(ticker); if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
  made.clear();
  queue = []; pos = 0; mark(null); document.querySelectorAll('[data-seen]').forEach(e => delete e.dataset.seen);
  setState('idle'); fillVoices();
}
const SN = window.SN = window.SN || {};
SN.listen = async () => {
  if (playing && !paused) { paused = true; if (audio) audio.pause(); else if (natural() && !handing && ctx) ctx.suspend(); else synth.pause(); setState('paused'); return; }
  if (playing && paused) { paused = false; if (audio) audio.play(); else if (natural() && !handing && ctx) ctx.resume(); else synth.resume(); setState('playing'); return; }
  const rec = !FALLBACK_REC && recorded(); if (rec) { if (synth) synth.cancel(); playRecorded(rec); return; }
  if (natural()) unlock();   // inside the tap, before any waiting
  if (natural() && !TTS && synth && bridge()) {   // no waiting: a human-sounding device voice starts now, the natural voice takes over when ready
    waiting = true; handing = true; loadTTS().catch(() => { FALLBACK = true; handing = false; });   // it failed: the device voice simply reads on
    if (synth) synth.cancel(); queue = build(false); pos = 0; playing = true; paused = false; gen++; setState('playing');
    note('Your device\'s voice is starting; the natural voice takes over in a moment.'); speakNext(); return;
  }
  if (natural()) {
    waiting = true; setState('loading');
    try { await loadTTS(); }
    catch (e) {                                                       // natural voice unavailable here: use the best device voice
      if (pickVoice()) { FALLBACK = true; note('The natural voice could not load just now, so a device voice is reading. It will try again next time.'); fillVoices(); }
      else { note('The natural voice could not load here. Check your connection and try again.'); setState('idle'); return; }
    }
  } else if (!pickVoice()) { fillVoices(); return; }
  if (synth) synth.cancel(); queue = build(); pos = 0; playing = true; paused = false; gen++; setState('playing'); speakNext();
};
SN.listenStop = stop;
const restart = () => { if (!playing) return; const at = queue[pos] && queue[pos].el; stop(); };
SN.listenRate = r => { S.settings.rate = Number(r); save(); made.clear(); if (playing) { restart(); SN.listen(); } };
SN.listenVoice = n => { S.settings.voice = n; save(); made.clear(); note(''); if (playing) { restart(); SN.listen(); } };
addEventListener('hashchange', () => { FALLBACK_REC = false; stop(); });
// for tools/record_audio.py: what this lesson's narration says, part by part, with the pause after each
SN._say = t => speakable(t);   // for the pronunciation audit
SN._narration = () => { const q = build(true); return { key: lessonKey(), h: fnv(q.map(x => x.text).join('\n')), parts: q.map(it => ({ text: it.text, pause: BREATH(it) })) }; };
