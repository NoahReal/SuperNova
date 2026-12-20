// The natural voice, from the page: starts the worker, asks it for audio, and turns the samples into a playable WAV.
let worker = null, seq = 0;
const waiting = new Map();
function ask(msg, onProgress) {
  if (!worker) {
    worker = new Worker(new URL('./tts-worker.js', import.meta.url), { type: 'module' });
    worker.onmessage = e => { const w = waiting.get(e.data.id); if (!w) return; if (e.data.progress != null) { if (w.p) w.p(e.data.progress); return; } waiting.delete(e.data.id); e.data.error ? w.no(new Error(e.data.error)) : w.ok(e.data); };
    worker.onerror = e => { waiting.forEach(w => w.no(new Error(e.message || 'voice failed'))); waiting.clear(); worker = null; };
  }
  const id = ++seq;
  return new Promise((ok, no) => { waiting.set(id, { ok, no, p: onProgress }); worker.postMessage({ id, ...msg }); });
}
export const phonemesOf = (text, voice) => ask({ op: 'phonemes', text, voice }).then(r => r.ph);
export const loadVoice = onProgress => ask({ op: 'load' }, onProgress);
function wav(samples, rate = 24000) {
  const b = new ArrayBuffer(44 + samples.length * 2), v = new DataView(b), w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); v.setUint32(4, 36 + samples.length * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, samples.length * 2, true);
  for (let i = 0; i < samples.length; i++) { const s = Math.max(-1, Math.min(1, samples[i])); v.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true); }
  return new Blob([b], { type: 'audio/wav' });
}
// the model pads each clip with silence; trim it to 60 ms so sentences flow
function trim(a, th = 0.004, keep = 1440) {
  let i = 0, j = a.length - 1; while (i < j && Math.abs(a[i]) < th) i++; while (j > i && Math.abs(a[j]) < th) j--;
  return a.subarray(Math.max(0, i - keep), Math.min(a.length, j + keep));
}
// text to samples (24 kHz, trimmed), for scheduling back to back
export async function speakSamples(text, voice = 'af_heart', speed = 1) { const r = await ask({ op: 'speak', text, voice, speed }); return trim(r.audio); }
// text to a playable URL, in the chosen voice and speed
export async function speakURL(text, voice = 'am_michael', speed = 1) {
  const r = await ask({ op: 'speak', text, voice, speed });
  return URL.createObjectURL(wav(trim(r.audio)));
}
