"""Bundle images into single JSON files, for hosts that limit the number of files
(the Claude artifact holds at most 512). Pages try the normal image first and fall back to a bundle (SN.unpack).
  python3 tools/pack_images.py covers      -> data/pack-covers.json
  python3 tools/pack_images.py auto        -> data/pack-auto.json (checked auto photos)
  python3 tools/pack_images.py starter     -> data/pack-g-<group>.json for Starter course photos, and data/packs.json"""
import base64, glob, json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import hashlib
_bh = os.path.join(ROOT, 'tools', 'photo_block_hash.txt')
BLOCK = {l.strip() for l in open(_bh) if l.strip()} if os.path.exists(_bh) else set()
ok = lambda f: hashlib.md5(open(f, 'rb').read()).hexdigest() not in BLOCK   # photos turned down by eye never ship
def b64(f): return 'data:image/webp;base64,' + base64.b64encode(open(f, 'rb').read()).decode()
def write(name, files):
    out = {os.path.relpath(f, ROOT): b64(f) for f in files if ok(f)}
    p = os.path.join(ROOT, 'data', f'pack-{name}.json'); json.dump(out, open(p, 'w'), separators=(',', ':'))
    print(name, len(out), os.path.getsize(p) // 1024, 'KB')
def starter():
    idx = json.load(open(os.path.join(ROOT, 'data', 'index.json')))
    idx = idx['courses'] if isinstance(idx, dict) else idx
    groups, where = {}, {}
    for c in idx:
        if not c.get('imported') or not os.path.isdir(os.path.join(ROOT, 'img', c['id'])): continue
        g = 'g-' + re.sub(r'[^a-z0-9]+', '-', (c.get('group') or 'other').lower()).strip('-')
        groups.setdefault(g, []).append(c['id']); where[c['id']] = g
    for g, cids in groups.items(): write(g, sorted(f for cid in cids for f in glob.glob(os.path.join(ROOT, 'img', cid, '*.webp'))))
    json.dump(where, open(os.path.join(ROOT, 'data', 'packs.json'), 'w'), indent=0)
for name in sys.argv[1:] or ['covers']:
    if name == 'starter': starter()
    elif name == 'units':  # unit tile photos (img/units), checked by eye
        write('units', sorted(os.path.join(ROOT, 'img', 'units', f) for f in os.listdir(os.path.join(ROOT, 'img', 'units')) if f.endswith('.webp')))
    elif name == 'auto':   # only auto photos that passed the by-eye check
        ck = set(json.load(open(os.path.join(ROOT, 'tools', 'photos_checked.json'))))
        ph = json.load(open(os.path.join(ROOT, 'img', 'photos.json')))
        write('auto', sorted(os.path.join(ROOT, v['src']) for k, v in ph.items() if v.get('auto') and k in ck and os.path.exists(os.path.join(ROOT, v['src']))))
    else: write(name, sorted(glob.glob(os.path.join(ROOT, 'img', name, '*.webp'))))
