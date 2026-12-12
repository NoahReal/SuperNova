"""Bundle image folders into single JSON files (data/pack-<name>.json), for hosts that limit the number of files
(the Claude artifact holds at most 512). Pages try the normal image first and fall back to the pack (SN.unpack)."""
import base64, glob, json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for name in sys.argv[1:] or ['covers']:
    out = {}
    for f in sorted(glob.glob(os.path.join(ROOT, 'img', name, '*.webp'))):
        out[os.path.relpath(f, ROOT)] = 'data:image/webp;base64,' + base64.b64encode(open(f, 'rb').read()).decode()
    json.dump(out, open(os.path.join(ROOT, 'data', f'pack-{name}.json'), 'w'), separators=(',', ':'))
    print(name, len(out), os.path.getsize(os.path.join(ROOT, 'data', f'pack-{name}.json')) // 1024, 'KB')
