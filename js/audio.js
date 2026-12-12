// Audio: any lesson can be read aloud with the browser's built-in voices. No downloads, works offline.
import { S, save } from './core.js';

const synth = window.speechSynthesis;
let queue = [], pos = 0, playing = false, gen = 0;

const voices = () => (synth ? synth.getVoices() : []).filter(v => /^en/i.test(v.lang));
// Prefer the saved voice, then a natural-sounding English male voice, then any English voice.
function pickVoice() {
  const vs = voices(); if (!vs.length) return null;
  return vs.find(v => v.name === S.settings.voice)
    || vs.find(v => /(natural|neural|premium|enhanced)/i.test(v.name) && /(male|guy|daniel|david|george|arthur|ryan|james|alex|aaron|fred)/i.test(v.name))
    || vs.find(v => /(male|guy|daniel|david|george|arthur|ryan|james|alex|aaron|fred)/i.test(v.name) && !/female/i.test(v.name))
    || vs.find(v => v.default) || vs[0];
}

export function audioBar() {
  if (!synth) return '';
  return `<div class="audiobar" role="group" aria-label="Listen to this lesson">
    <button class="btn small" id="au-play" onclick="SN.listen()">Listen</button>
    <button class="btn small ghost" id="au-stop" onclick="SN.listenStop()" hidden>Stop</button>
    <label class="muted">Speed <select onchange="SN.listenRate(this.value)">${[0.8, 0.9, 1, 1.15, 1.3, 1.5].map(r => `<option value="${r}" ${Number(S.settings.rate || 1) === r ? 'selected' : ''}>${r}×</option>`).join('')}</select></label>
    <label class="muted">Voice <select id="au-voice" onchange="SN.listenVoice(this.value)"></select></label></div>`;
}
function fillVoices() {
  const sel = document.getElementById('au-voice'); if (!sel) return;
  const cur = pickVoice();
  sel.innerHTML = voices().map(v => `<option ${cur && v.name === cur.name ? 'selected' : ''}>${v.name.replace(/[<>&]/g, '')}</option>`).join('');
}
if (synth) { synth.onvoiceschanged = fillVoices; new MutationObserver(() => { if (document.getElementById('au-voice') && !document.getElementById('au-voice').options.length) fillVoices(); }).observe(document.body, { childList: true, subtree: true }); }

function blocks() { return [...document.querySelectorAll('.lesson > h1, .lesson .lsec h2, .lesson .lsec > p, .lesson figure figcaption')]; }
function speakNext() {
  document.querySelectorAll('.speaking').forEach(e => e.classList.remove('speaking'));
  if (!playing || pos >= queue.length) { stop(); return; }
  const el = queue[pos], u = new SpeechSynthesisUtterance(el.textContent.replace(/\s+/g, ' ').trim());
  const v = pickVoice(); if (v) u.voice = v;
  u.rate = Number(S.settings.rate || 1);
  const g = ++gen;
  u.onend = u.onerror = () => { if (g !== gen) return; pos++; speakNext(); };
  el.classList.add('speaking'); el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  synth.speak(u);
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
  queue = blocks(); pos = 0; playing = true; p.textContent = 'Pause'; s.hidden = false; speakNext();
};
SN.listenStop = stop;
SN.listenRate = r => { S.settings.rate = Number(r); save(); if (playing) { gen++; synth.cancel(); speakNext(); } };
SN.listenVoice = n => { S.settings.voice = n; save(); if (playing) { gen++; synth.cancel(); speakNext(); } };
addEventListener('hashchange', stop);
