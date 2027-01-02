#!/bin/bash
# usage: tools/save.sh "commit message" [extra paths to add]   checks changed lessons, builds, commits, pushes, checks a clean copy
cd "$(dirname "$0")/.."; msg="$1"; shift; H=$(mktemp -d)
git status --porcelain -uall -- tools/rewrites content | cut -c4- | grep '\.md$' > $H/chg
while read f; do [ -f "$f" ] || continue; python3 tools/check_rewrite.py "$f" >/dev/null 2>&1 && continue
 case $f in content/*) c=$(echo $f|cut -d/ -f2); grep -q '"imported": true' content/$c/course.json && continue; echo "REVERT $f"; git checkout -q -- "$f";;
  *) echo "HOLD $f"; python3 tools/check_rewrite.py "$f" | sed -n 2,4p; mkdir -p /tmp/vt/hold; mv "$f" /tmp/vt/hold/;; esac; done < $H/chg
for f in content/world-geography/*.md; do python3 tools/check_rewrite.py "$f" >/dev/null 2>&1 && cp $f tools/geo_hand/; done
python3 tools/import_legacy.py >/dev/null 2>$H/err || { echo IMPORT FAILED; tail -3 $H/err; exit 1; }
python3 tools/build.py > $H/build 2>&1; tail -1 $H/build; grep -q '^ERROR' $H/build && { echo BUILD ERROR, nothing saved; grep '^ERROR' $H/build | head; exit 1; }
python3 tools/build_decks.py | grep -E 'problems|not finished'
git add -u img tools tests; git add tools/rewrites tools/geo_hand tools/decks content data/*.json "$@"
if git diff --cached | grep -qE 'sk-ant-[A-Za-z0-9]{20}|AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{30}|noahhemphill''@'; then echo SECRET FOUND; git reset -q; exit 1; fi
git diff --cached --stat | tail -1
git commit -q -m "$msg

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01HH1Yzr5i8TjzWeZBYPPjhg"
git push -q origin main 2>&1 | grep -iE 'error|reject|fatal'
echo "local $(git rev-parse --short HEAD) github $(git ls-remote origin main | cut -c1-7)"
python3 - <<'PY'
import glob,re,subprocess
t=set(subprocess.run(['git','ls-files'],capture_output=True,text=True).stdout.split('\n')); r=set()
for f in glob.glob('data/*.json'): r|=set(re.findall(r'"(img/[^"]+\.(?:webp|jpg|png|svg))"',open(f).read()))
m=[x for x in r if x not in t]; print('photos used but not uploaded:',len(m),m[:5])
PY
rm -rf /tmp/vt/clone; mkdir -p /tmp/vt; git clone -q --depth 1 "file://$PWD" /tmp/vt/clone; (cd /tmp/vt/clone && python3 tools/build.py >/dev/null 2>&1; git diff --quiet -- data && echo "clean copy builds the same" || { echo "CLEAN COPY DIFFERS"; git diff --stat -- data | tail -5; })
