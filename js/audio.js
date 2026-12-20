// Audio: any lesson can be read aloud.
// Natural voices: Kokoro, an open-source neural voice that runs inside the browser (downloads about 90 MB once,
// then cached). Device voices: the browser's built-in ones, used when the natural voice can't load.
import { S, save } from './core.js';

const synth = window.speechSynthesis;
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
const NATURAL = [['n:am_michael', 'Michael · natural (US)'], ['n:bm_george', 'George · natural (UK)'], ['n:am_adam', 'Adam · natural (US)'], ['n:af_heart', 'Heart · natural (US)'], ['n:bf_emma', 'Emma · natural (UK)']];
// Inside Claude the page can't download the voice model, so the natural voice only plays on the live site (or locally)
const LIVE_OK = typeof location !== 'undefined' && /(^|\.)github\.io$|^localhost$|^127\.0\.0\.1$/.test(location.hostname);
const LIVE = 'https://noahreal.github.io/SuperNova/';
const canNatural = typeof WebAssembly === 'object' && !S.settings.noNatural && LIVE_OK;
const natural = () => canNatural && String(S.settings.voice || 'n:am_michael').startsWith('n:');
const naturalId = () => (String(S.settings.voice || '').startsWith('n:') ? S.settings.voice : 'n:am_michael').slice(2);
let TTS = null, ttsLoading = null;
// Full-quality model on computers with WebGPU (about 300 MB once); a smaller one elsewhere (about 90 MB).
let GPU = typeof navigator !== 'undefined' && !!navigator.gpu && !/Android|iPhone|iPad/i.test(navigator.userAgent);
function loadTTS() {
  if (TTS) return Promise.resolve(TTS);
  if (!ttsLoading) ttsLoading = import('https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js')
    .then(({ KokoroTTS }) => KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { ...(GPU ? { dtype: 'fp32', device: 'webgpu' } : { dtype: 'q8', device: 'wasm' }),
      progress_callback: p => { if (p && p.status === 'progress' && /onnx/.test(p.file || '')) note(`Loading the natural voice: ${Math.round(p.progress || 0)}% (${GPU ? 'about 300' : 'about 90'} MB, first time only)`); } }))
    .then(t => { TTS = t; note(''); return t; })
    .catch(e => { ttsLoading = null; if (GPU) { GPU = false; return loadTTS(); } throw e; });   // WebGPU failed: try the smaller model
  return ttsLoading;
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
  if (!made.has(i)) made.set(i, TTS.generate(queue[i].text, { voice: naturalId(), speed: Number(S.settings.rate || 1) })
    .then(a => URL.createObjectURL(a.toBlob ? a.toBlob() : new Blob([a.toWav()], { type: 'audio/wav' }))));
  return made.get(i);
}
export const voiceQuality = v => !v ? 'none' : 'natural';

// Text written for the eye, rewritten for the ear: no symbols or abbreviations read letter by letter.
const SPOKEN = [[/\bc\. ?(?=\d)/g, 'around '], [/\b(\d{2})00s\b/g, 'the $1 hundreds'], [/\b(1[0-9]|20)(\d)0s\b/g, 'the $1$20s'], [/(\d{3,4})\s*[-–]\s*(\d{2,4})/g, '$1 to $2'], [/\bBC\b/g, 'B.C.'], [/\bAD\b/g, 'A.D.'],
  [/\be\.g\./gi, 'for example'], [/\bi\.e\./gi, 'that is'], [/\betc\./gi, 'and so on'], [/\bvs\.?\b/gi, 'versus'], [/%/g, ' percent'],
  [/×/g, ' times '], [/÷/g, ' divided by '], [/−/g, ' minus '], [/=/g, ' equals '], [/²/g, ' squared'], [/³/g, ' cubed'], [/½/g, 'one half'], [/π/g, 'pi'],
  [/√(\d+)/g, 'the square root of $1'], [/(\d)\/(\d)/g, '$1 over $2'], [/°/g, ' degrees'], [/\bkm\b/g, 'kilometres'], [/\bcm\b/g, 'centimetres'], [/&/g, ' and '], [/[“”"]/g, '']];
// chess notation said aloud: "2.Nf3" is "2: knight to f3", "exd4" is "e takes d4", "O-O" is "castles"
const PIECE = { N: 'knight', B: 'bishop', R: 'rook', Q: 'queen', K: 'king' };
const chessSay = t => /(^|\s)1\.\s?[a-hNBRQKO]/.test(t) ? t.replace(/(^|\s)(\d+)\.(?=[a-hNBRQKO])/g, '$1$2: ').replace(/\bO-O-O\b/g, 'castles queenside').replace(/\bO-O\b/g, 'castles')
  .replace(/\b([NBRQK])([a-h1-8])?(x?)([a-h][1-8])\b/g, (m, p, d, x, sq) => `${PIECE[p]} ${x ? 'takes' : 'to'} ${sq}`).replace(/\b([a-h])x([a-h][1-8])\b/g, '$1 takes $2') : t;
// decades and centuries: "1990s" is "the 1990s" said as a decade, "c." before a year is "around"
const speakable = t => SPOKEN.reduce((x, [a, b]) => x.replace(a, b), chessSay(t.replace(/\s+/g, ' ').trim()));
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
    <p class="au-note" id="au-note"></p></div>`;
}
function fillVoices() {
  const sel = document.getElementById('au-voice'); if (!sel) return;
  const cur = pickVoice();
  const nice = n => n.replace(/[<>&"]/g, '').replace(/^(Microsoft|Google) /, '').replace(/ Online \(Natural\)/, '').replace(/\s*-\s*English.*$/, '');
  const saved = S.settings.voice || (canNatural ? 'n:am_michael' : cur && cur.name);
  sel.innerHTML = (canNatural ? `<optgroup label="Natural voices">${NATURAL.map(([id, n]) => `<option value="${id}" ${saved === id ? 'selected' : ''}>${n}</option>`).join('')}</optgroup>` : '')
    + (rankedVoices().length ? `<optgroup label="This device">${rankedVoices().map(v => `<option value="${v.name.replace(/[<>&"]/g, '')}" ${saved === v.name ? 'selected' : ''}>${nice(v.name)}</option>`).join('')}</optgroup>` : '');
  const ok = canNatural || cur, bar = sel.closest('.audiobar');
  bar.querySelectorAll('label, .au-sep').forEach(el => { el.hidden = !ok; });
  setState(playing ? (paused ? 'paused' : 'playing') : 'idle', ok);
  const words = (document.querySelector('.lesson') || document.body).innerText.split(/\s+/).length, mins = Math.max(1, Math.round(words / 150 / Number(S.settings.rate || 1)));
  const m = document.getElementById('au-min'); if (m && !playing) m.textContent = `About ${mins} min`;
  if (!LIVE_OK) { const n = document.getElementById('au-note'); if (n && !n.textContent) n.innerHTML = `The natural voice only plays on <a href="${LIVE}" target="_blank" rel="noopener">the live site</a>. Inside Claude, your device's voice reads.`; }
  if (!ok) note(synth && synth.getVoices().length ? 'Listening needs a human-sounding voice, and this browser has only robotic ones. Try Microsoft Edge or Safari.' : '');
}
// One button: Listen, then Pause / Resume while reading; Stop beside it.
function setState(st, show = true) {
  const p = document.getElementById('au-play'), s = document.getElementById('au-stop'); if (!p) return;
  p.hidden = !show; s.hidden = st === 'idle';
  const label = { idle: 'Listen', playing: 'Pause', paused: 'Resume', loading: 'Loading' }[st];
  p.querySelector('b').textContent = label;
  p.querySelector('.au-ic').className = 'au-ic ' + (st === 'playing' ? 'pause' : st === 'loading' ? 'wait' : 'play');
  if (st !== 'idle') p.querySelector('.au-min').textContent = st === 'loading' ? 'Preparing the voice' : natural() ? 'Natural voice' : 'Reading aloud';
}
if (synth) synth.onvoiceschanged = fillVoices;
new MutationObserver(() => { const el = document.getElementById('au-voice'); if (el && !el.dataset.filled) { el.dataset.filled = '1'; fillVoices(); } }).observe(document.body, { childList: true, subtree: true });

// photo credits and the guided visual's own caption are never read out
function blocks() { return [...document.querySelectorAll('.lesson > h1, .lesson .lsec h2, .lesson .lsec > p, .lesson .lsec .tchips, .lesson .lsec .fact, .lesson figure figcaption')]
  .filter(el => !(el.tagName === 'FIGCAPTION' && (el.closest('.guide') || el.closest('figure.photo') || /CC BY|CC0|Public domain|Wikimedia|Photo:|Image:/i.test(el.textContent)))); }
function build() {   // what will be read, in order: each block, long ones split into parts
  seed = [...location.hash].reduce((a, ch) => a + ch.charCodeAt(0), 0);
  const q = []; blocks().forEach(el => { const t = el.tagName === 'H1' || el.tagName === 'H2' ? asSpoken(el) : el.dataset.say ? el.dataset.say : el.classList.contains('fact') ? factText(el) : speakable(el.textContent); (natural() ? chunks(t) : [t]).forEach((text, k, all) => q.push({ el, text, last: k === all.length - 1 })); });
  const chk = document.getElementById('check'); if (chk && q.length) q.push({ el: chk, text: pick(["That's the lesson. When you're ready, try the quiz below.", 'That covers it. The quiz below checks what stuck.', 'And that is the lesson. Try the quiz when you are ready.']), last: true });
  return q;
}
const pauseAfter = it => !it.last ? 120 : it.el.tagName === 'H1' || it.el.tagName === 'H2' ? 600 : 350;   // breaths between paragraphs and after headings
function mark(it) {
  document.querySelectorAll('.speaking').forEach(e => e.classList.remove('speaking'));
  if (it) document.dispatchEvent(new CustomEvent('sn:reading', { detail: it.el }));   // the guided visual follows the narrator
  if (it) { it.el.classList.add('speaking'); if (!it.el.dataset.seen) { it.el.dataset.seen = 1; it.el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }
}
async function speakNext() {
  if (!playing || pos >= queue.length) { stop(); return; }
  const it = queue[pos], g = gen; mark(it);
  if (natural()) {
    let url;
    try { url = await render(pos); } catch (e) { if (g === gen) { pos++; speakNext(); } return; }
    if (g !== gen) return;
    if (pos + 1 < queue.length) render(pos + 1).catch(() => {});          // prepare the next part while this one plays
    setState('playing');
    audio = new Audio(url);
    audio.onended = () => { if (g !== gen) return; pos++; setTimeout(() => { if (g === gen) speakNext(); }, pauseAfter(it)); };
    audio.play().catch(() => stop());
    return;
  }
  const u = new SpeechSynthesisUtterance(it.text), v = pickVoice(); if (!v) { stop(); return; }
  u.voice = v; u.lang = v.lang; u.rate = 0.95 * Number(S.settings.rate || 1); u.pitch = 1;
  u.onend = () => { if (g !== gen) return; pos++; setTimeout(() => { if (g === gen) speakNext(); }, pauseAfter(it)); };
  u.onerror = () => { if (g !== gen) return; pos++; speakNext(); };
  current = u; if (synth.paused) synth.resume(); synth.speak(u);
}
function stop() {
  playing = false; paused = false; gen++; if (synth) synth.cancel(); if (audio) { audio.pause(); audio = null; }
  made.forEach(p => p.then(u => URL.revokeObjectURL(u)).catch(() => {})); made.clear();
  queue = []; pos = 0; mark(null); document.querySelectorAll('[data-seen]').forEach(e => delete e.dataset.seen);
  setState('idle'); fillVoices();
}
const SN = window.SN = window.SN || {};
SN.listen = async () => {
  if (playing && !paused) { paused = true; if (audio) audio.pause(); else synth.pause(); setState('paused'); return; }
  if (playing && paused) { paused = false; if (audio) audio.play(); else synth.resume(); setState('playing'); return; }
  if (natural()) {
    setState('loading');
    try { await loadTTS(); }
    catch (e) {                                                       // natural voice unavailable here: use the best device voice
      if (pickVoice()) { S.settings.voice = pickVoice().name; save(); note('The natural voice could not load here, so a device voice is reading instead.'); fillVoices(); }
      else { note('The natural voice could not load here. Check your connection and try again.'); setState('idle'); return; }
    }
  } else if (!pickVoice()) { fillVoices(); return; }
  if (synth) synth.cancel(); queue = build(); pos = 0; playing = true; paused = false; gen++; setState('playing'); speakNext();
};
SN.listenStop = stop;
const restart = () => { if (!playing) return; const at = queue[pos] && queue[pos].el; stop(); };
SN.listenRate = r => { S.settings.rate = Number(r); save(); made.clear(); if (playing) { restart(); SN.listen(); } };
SN.listenVoice = n => { S.settings.voice = n; save(); made.clear(); note(''); if (playing) { restart(); SN.listen(); } };
addEventListener('hashchange', stop);
