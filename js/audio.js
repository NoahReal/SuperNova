// Audio: any lesson can be read aloud with the browser's built-in voices. No downloads, works offline.
import { S, save } from './core.js';

const synth = window.speechSynthesis;
let queue = [], pos = 0, playing = false, gen = 0, current = null;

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
export const voiceQuality = v => !v ? 'none' : 'natural';

// Text written for the eye, rewritten for the ear: no symbols or abbreviations read letter by letter.
const SPOKEN = [[/\bc\. ?(?=\d)/g, 'around '], [/(\d{3,4})\s*[-–]\s*(\d{2,4})/g, '$1 to $2'], [/\bBC\b/g, 'B.C.'], [/\bAD\b/g, 'A.D.'],
  [/\be\.g\./gi, 'for example'], [/\bi\.e\./gi, 'that is'], [/\betc\./gi, 'and so on'], [/\bvs\.?\b/gi, 'versus'], [/%/g, ' percent'],
  [/×/g, ' times '], [/÷/g, ' divided by '], [/−/g, ' minus '], [/=/g, ' equals '], [/²/g, ' squared'], [/³/g, ' cubed'], [/½/g, 'one half'], [/π/g, 'pi'],
  [/√(\d+)/g, 'the square root of $1'], [/(\d)\/(\d)/g, '$1 over $2'], [/°/g, ' degrees'], [/\bkm\b/g, 'kilometres'], [/\bcm\b/g, 'centimetres'], [/&/g, ' and '], [/[“”"]/g, '']];
const speakable = t => SPOKEN.reduce((x, [a, b]) => x.replace(a, b), t.replace(/\s+/g, ' ').trim());
// A teacher signposts: section headings become spoken transitions.
const TRANSITION = { 'why it matters': 'First, why this matters.', 'the basic idea': "Here's the basic idea.", 'how it works': "Now, how it works.", 'going deeper': "Let's go a bit deeper.", 'in context': 'Finally, some context.', 'watch out for': 'A few things to watch out for.', 'common mistakes': 'Some common mistakes.', 'more to know': 'A few more things to know.' };
const asSpoken = el => el.tagName === 'H2' ? (TRANSITION[el.textContent.trim().toLowerCase()] || el.textContent.trim() + '.') : el.tagName === 'H1' ? `Today's lesson: ${el.textContent.trim()}.` : speakable(el.textContent);

export function audioBar() {
  if (!synth) return '';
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
  sel.innerHTML = rankedVoices().map(v => `<option value="${v.name.replace(/[<>&"]/g, '')}" ${cur && v.name === cur.name ? 'selected' : ''}>${nice(v.name)}</option>`).join('');
  const bar = sel.closest('.audiobar'), note = document.getElementById('au-note');
  const playing = synth.speaking && !document.getElementById('au-stop').hidden;
  bar.querySelectorAll('button, label, .au-sep').forEach(el => { el.hidden = !cur || (el.id === 'au-stop' ? !playing : el.id === 'au-play' ? playing : false); });
  const words = (document.querySelector('.lesson') || document.body).innerText.split(/\s+/).length, mins = Math.max(1, Math.round(words / 150 / Number(S.settings.rate || 1)));
  const m = document.getElementById('au-min'); if (m) m.textContent = `About ${mins} min`;
  if (note) note.textContent = cur ? '' : (synth.getVoices().length ? 'Listening needs a human-sounding voice, and this device has only robotic ones. Open Supernova in Microsoft Edge, which has free natural voices, or in Safari after adding an Enhanced or Premium English voice in your device settings.' : '');
}
if (synth) { synth.onvoiceschanged = fillVoices; new MutationObserver(() => { const el = document.getElementById('au-voice'); if (el && !el.dataset.filled) { el.dataset.filled = '1'; fillVoices(); } }).observe(document.body, { childList: true, subtree: true }); }

function blocks() { return [...document.querySelectorAll('.lesson > h1, .lesson .lsec h2, .lesson .lsec > p, .lesson figure figcaption')]; }
function speakNext() {
  document.querySelectorAll('.speaking').forEach(e => e.classList.remove('speaking'));
  if (!playing || pos >= queue.length) { stop(); return; }
  const el = queue[pos], u = new SpeechSynthesisUtterance(asSpoken(el));
  const v = pickVoice(); if (!v) { stop(); return; } u.voice = v; u.lang = v.lang;
  u.rate = 0.95 * Number(S.settings.rate || 1);                     // a teacher's pace, a touch slower than default
  u.pitch = 1;
  const g = ++gen;
  // short pauses between paragraphs, longer after a heading, like a person taking a breath
  u.onend = () => { if (g !== gen) return; pos++; setTimeout(() => { if (g === gen) speakNext(); }, el.tagName === 'P' ? 350 : 600); };
  u.onerror = () => { if (g !== gen) return; pos++; speakNext(); };
  el.classList.add('speaking'); el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  current = u; if (synth.paused) synth.resume(); synth.speak(u);
}
function stop() {
  playing = false; gen++; synth.cancel(); queue = []; pos = 0;
  document.querySelectorAll('.speaking').forEach(e => e.classList.remove('speaking'));
  const p = document.getElementById('au-play'), s = document.getElementById('au-stop');
  if (p) p.textContent = 'Listen'; if (s) s.hidden = true;
}
const SN = window.SN = window.SN || {};
SN.listen = () => {
  const p = document.getElementById('au-play'), s = document.getElementById('au-stop');
  if (playing && !synth.paused) { synth.pause(); p.textContent = 'Resume'; return; }
  if (playing && synth.paused) { synth.resume(); p.textContent = 'Pause'; return; }
  if (!pickVoice()) { fillVoices(); return; }                         // never fall back to a robotic voice
  synth.cancel(); queue = blocks(); pos = 0; playing = true; p.textContent = 'Pause'; s.hidden = false; speakNext();
};
SN.listenStop = stop;
SN.listenRate = r => { S.settings.rate = Number(r); save(); if (playing) { gen++; synth.cancel(); speakNext(); } };
SN.listenVoice = n => { S.settings.voice = n; save(); if (playing) { gen++; synth.cancel(); speakNext(); } };
addEventListener('hashchange', stop);
