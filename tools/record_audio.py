"""Record lesson narration ahead of time, in the natural voice (Kokoro, voice "Heart"), so the most-used lessons play at once.

    python3 tools/record_audio.py hockey/rules-1 history/sciRev ...    (or --list FILE, one course/lesson per line)

The page itself says what will be read (SN._narration in js/audio.js) and turns it into sounds with the same pronunciation
code the live voice uses, so a recording matches what the live voice would say. The voice itself runs here, on all cores.
Needs the local test server on :8765 (python3 -m http.server 8765). Writes audio/<course>/<lesson>.mp3 and data/audio.json.
A lesson whose text has not changed since it was recorded is skipped.
"""
import base64, json, os, subprocess, sys, time
import numpy as np, onnxruntime as ort
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TTS = os.path.join(ROOT, 'vendor', 'tts')
INDEX = os.path.join(ROOT, 'data', 'audio.json')
VOICE, RATE = 'af_heart', 24000
# the finish a studio would give: cut rumble, even out loud and quiet words, soften harsh s sounds, then broadcast loudness
MASTER = 'highpass=f=70,acompressor=threshold=-20dB:ratio=2.2:attack=8:release=160:makeup=1.5,deesser=i=0.25,loudnorm=I=-17:TP=-1.5:LRA=7'

def model():
    full = '/tmp/kokoro-v1.0.onnx'   # the full-precision model, if it has been downloaded (github.com/thewh1teagle/kokoro-onnx, model-files-v1.0)
    path = full if os.path.exists(full) else '/tmp/kokoro-w8.onnx'
    if not os.path.exists(path):
        m = json.load(open(os.path.join(TTS, 'model.json')))
        open(path, 'wb').write(b''.join(base64.b64decode(open(os.path.join(TTS, f"{m['name']}-{i}.txt")).read().strip()) for i in range(m['parts'])))
    o = ort.SessionOptions(); o.intra_op_num_threads = os.cpu_count() or 2
    return ort.InferenceSession(path, o, providers=['CPUExecutionProvider'])

def trim(a, th=0.004, keep=1440):   # as js/tts.js: the model pads each clip with silence; keep 60 ms
    loud = np.nonzero(np.abs(a) >= th)[0]
    return a[max(0, loud[0] - keep): min(len(a), loud[-1] + keep + 1)] if len(loud) else a[:0]

def main(keys):
    index = json.load(open(INDEX)) if os.path.exists(INDEX) else {}
    vocab = json.load(open(os.path.join(TTS, 'vocab.json')))
    style = np.frombuffer(base64.b64decode(open(os.path.join(TTS, VOICE + '.txt')).read().strip()), dtype=np.float32).reshape(-1, 256)
    sess = None
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(); pg.goto('http://localhost:8765/index.html')
        done = {f"{c}/{l['id']}": {'passed': 1} for c in {k.split('/')[0] for k in keys} for l in json.load(open(os.path.join(ROOT, 'data', c + '.json')))['lessons']}   # every lesson open
        pg.evaluate("d => { localStorage.clear(); localStorage.setItem('supernova-mode', JSON.stringify({who:'guest'})); localStorage.setItem('supernova-v2', JSON.stringify({v:2,enrolled:[],lessons:d,q:{},drills:{},log:{},settings:{theme:'light'}})); }", done)
        pg.reload(); pg.wait_for_timeout(1500)
        pg.evaluate("async () => { window._tts = await import('./js/tts.js'); await window._tts.loadVoice(() => {}); }")
        for key in keys:
            t0 = time.time()
            pg.goto(f'http://localhost:8765/index.html#/c/{key}')
            try: pg.wait_for_selector('.lesson h1', timeout=20000); pg.wait_for_timeout(600)
            except Exception: print('skip (lesson did not open)', key, flush=True); continue
            n = pg.evaluate('() => SN._narration()')
            if n['key'] != key or not n['parts']: print('skip (no lesson)', key); continue
            if not os.environ.get('FORCE') and key in index and index[key]['h'] == n['h'] and os.path.exists(os.path.join(ROOT, index[key]['f'])): print('same text', key); continue
            phs = pg.evaluate("async parts => { const out = []; for (const x of parts) out.push(await window._tts.phonemesOf(x.text, 'af_heart')); return out; }", n['parts'])
            sess = sess or model()
            pieces, starts, at = [], [], 0.0
            for part, ph in zip(n['parts'], phs):
                tok = [vocab[c] for c in ph if c in vocab][:510]
                starts.append(round(at, 2))
                if tok:
                    a = sess.run(None, {'tokens': np.array([[0, *tok, 0]], dtype=np.int64), 'style': style[len(tok) - 1:len(tok)], 'speed': np.array([1.0], dtype=np.float32)})[0].reshape(-1)
                    a = trim(a); pieces.append(a); at += len(a) / RATE
                gap = np.zeros(int(part['pause'] * RATE), dtype=np.float32); pieces.append(gap); at += len(gap) / RATE
            audio = np.concatenate(pieces)
            rel = f'audio/{key}.mp3'; out = os.path.join(ROOT, rel); os.makedirs(os.path.dirname(out), exist_ok=True)
            pcm = (np.clip(audio, -1, 1) * 32767).astype('<i2').tobytes()
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(RATE), '-ac', '1', '-i', '-', '-af', MASTER, '-ar', str(RATE), '-c:a', 'libmp3lame', '-b:a', '48k', out], input=pcm, check=True)
            index[key] = {'f': rel, 'h': n['h'], 't': starts, 's': round(at)}
            json.dump(index, open(INDEX, 'w'), separators=(',', ':'), sort_keys=True)   # saved after every lesson, so a stopped run keeps its work
            print(f'{key}: {at / 60:.1f} min of audio in {time.time() - t0:.0f} s, {os.path.getsize(out) // 1024} KB', flush=True)
        b.close()

if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['--list']: a = [l.strip() for l in open(a[1]) if l.strip() and not l.startswith('#')]
    main(a)
