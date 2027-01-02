"""tools/placement.txt -> data/placement.json, the level check in the course finder. Stops if a course lacks a question or an answer is repeated."""
import json, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); out, cid, bad = {}, None, []
for n, ln in enumerate(open(os.path.join(R, 'tools/placement.txt'), encoding='utf-8'), 1):
    ln = ln.strip()
    if not ln or ln[0] == '#': continue
    if ln[:2] not in ('b ', 'm ', 'a '): cid = ln; out[cid] = {}; continue
    q, *os_ = [x.strip() for x in ln[2:].split(' | ')]
    if len(os_) != 4 or len({x.lower() for x in os_}) != 4: bad.append(f'line {n}: needs four different answers')
    out[cid][ln[0]] = [q, *os_]
live = [c['id'] for c in json.load(open(os.path.join(R, 'data/index.json'))) if not c.get('merged')]
bad += [f'{c}: needs b, m and a' for c in live if set(out.get(c, {})) != {'b', 'm', 'a'}] + [f'{c}: no such course' for c in out if c not in live]
if bad: raise SystemExit('\n'.join(bad))
json.dump(out, open(os.path.join(R, 'data/placement.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
longest = sum(1 for c in out.values() for q in c.values() if len(q[1]) > 1.25 * max(map(len, q[2:])))
print(f'{len(out)} courses, {sum(map(len, out.values()))} level questions; right answer clearly the longest in {longest}')
