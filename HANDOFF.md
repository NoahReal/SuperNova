# Supernova: where things stand (updated January 1, 2027)
Live site: https://noahreal.github.io/SuperNova/ (GitHub Pages, main branch). Plain ES modules, no framework.
- Save work with `bash tools/save.sh "message" [extra paths]`: checks lessons, builds, scans for secrets, commits, pushes, and proves a clean copy builds the same. Push often: workspaces get replaced.
- Tests: `python3 tests/run_tests.py` (Playwright). Also runs on GitHub on every push.
- Lessons: all 3,693 are hand-written with sources. Format and rules: tools/REWRITE_BRIEF.md. Imported courses live in tools/rewrites/, the rest in content/.
- Encyclopedia: js/encyclopedia.js (games), css/play.css, decks in tools/decks/*.txt built by tools/build_decks.py. Format: tools/DECK_BRIEF.md.
- Careers: js/careers.js, data/careers.json (edit by hand; "course/lesson" or "course#unit"). Pay and outlook figures carry their source and date: refresh each November when Job Bank updates.
- Code practice: js/lab.js runs HTML, JS, TS, React (sandboxed frame), Python and SQL (workers, vendor/lab). Exercises: tools/labs/<course>/<lesson>.md, format in tools/labs.py, proved by tools/check_labs.py. Code pad: #/code. `sheet` exercises use js/sheet.js, our own small spreadsheet.
- Diagrams (js/diagrams.js) have a wide drawing (R) and a narrow one (NR); phones, side panels and anything whose words would not fit get the narrow one. tests check that no label is cut, tiny or off the edge.
- Course finder: js/onboard.js. Subjects on Explore: SUBJECTS in js/app.js.
- House rules: no photos of identifiable people (art before 1850 is fine), no emojis, no non-free logos, each photo used once, never commit keys, passcodes or the admin email.
## Left to do
- Decks to consider later: countries, other sports.
- Careers so far: full stack, front end, back end, data analyst. Rule for adding one: no licence, learnable fully online, judged by work shown, can be practised on the page.
- More careers: one at a time, each with real pay data, an honest "before you start" and projects. Regulated jobs must say what the licence needs. Course outline and lab rules to copy: tools/FULLSTACK_BRIEF.md.
- Listen does not read the Example boxes aloud (js/audio.js blocks()); add them when recordings are redone.
- Recordings (audio/) predate the rewritten lessons: re-record the most used ones with tools/record_audio.py.
- Update the Claude artifact copy (it holds at most 512 files).
- Final audit and score.

## January 2, 2027
- Look: css/site.css is loaded last and sets the whole site's look (Source Serif 4 headings, Source Sans 3 interface, one blue, 8px corners). Change the look there.
- Course finder: js/onboard.js (goal, interests, parts, gaps, level check, plan). Level questions: tools/placement.txt, then `python3 tools/placement.py`. A new course must be added to AREAS there and given three questions; tests check both.
- Careers: each stage is a course with its own page (#/careers/<id>/<n>). After a lesson, "Next" follows the career's order.
- Voice: one voice per lesson, never a device voice first. Recordings: tools/record_audio.py with the full model at /tmp/kokoro-v1.0.onnx. Re-record after changing a lesson's text. Don't run it while build.py runs.
- Lesson text: openers and examples rewritten by hand in plain language. Don't write sales-pitch openers, show-off sums or stock headings.
