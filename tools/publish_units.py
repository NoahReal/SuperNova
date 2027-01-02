"""Move finished units of a drafted course onto the site: python3 tools/publish_units.py <course> <unit> <unit> ...   (units stay published once moved)"""
import glob, json, os, re, shutil, subprocess, sys
CID = sys.argv.pop(1); D, C = f'tools/drafts/{CID}', f'content/{CID}'; os.makedirs(C, exist_ok=True)
course = json.load(open(f'{D}/course.json')); done = set(sys.argv[1:])
if os.path.exists(f'{C}/course.json'): done |= {u['id'] for u in json.load(open(f'{C}/course.json'))['units']}
n = 0
for f in sorted(glob.glob(f'{D}/[0-9]*.md')):
    if re.search(r'^unit: (\w+)', open(f).read(), re.M).group(1) in sys.argv[1:]:
        if subprocess.run(['python3', 'tools/check_rewrite.py', f]).returncode: sys.exit('fix this lesson first')
        shutil.move(f, C); n += 1
course['units'] = [u for u in course['units'] if u['id'] in done]; json.dump(course, open(f'{C}/course.json', 'w'), indent=1)
V = 'tools/lesson_visuals.txt'; have = open(V).read(); add = ''
for u in sys.argv[1:]:
    p = f'{D}/_visuals_{u}.txt'
    if os.path.exists(p): add += ''.join(l for l in open(p) if l.strip() and l.split('|')[0].strip() + ' |' not in have); os.remove(p)
open(V, 'a').write(('\n' if add else '') + add); print(n, 'lessons moved;', add.count('\n'), 'diagrams')
