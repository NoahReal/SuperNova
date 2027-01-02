# Brief: the Full Stack Development course
Read tools/STYLE.md and tools/REWRITE_BRIEF.md first (voice, sections, questions, sources). Then read the model pair:
`tools/drafts/full-stack-development/203-js-arrays.md` and `tools/labs/full-stack-development/js-arrays.md`.

## What you write, for each lesson in your list
1. `tools/drafts/full-stack-development/<number>-<id>.md`, front matter `id, title, unit, visuals, builds_on, sources`.
   `visuals: cmap:Term ; Term ; Term ; Term | links` (4 to 6 short terms from the lesson). `builds_on:` the id of the lesson before it.
   Check with `python3 tools/check_rewrite.py FILE`.
2. If marked LAB(language): `tools/labs/full-stack-development/<id>.md`, same id. Check with `python3 tools/check_labs.py <id>`:
   the solution must pass every check and the starting code must not.
3. One line for a drawn diagram in `tools/drafts/full-stack-development/_visuals_<unit>.txt`, same format as tools/lesson_visuals.txt:
   `full-stack-development/<id> | flow | Title | One-sentence caption. | Box|small note ; Box|small note`
   Useful kinds: flow, stack, grid, bars, cycle, branch, nest (copy the data format of a real line of that kind).

## The lesson
- A reader who has finished the lesson can DO something. Show real, short, correct code in ``` blocks and say what each part does.
- Code blocks: never leave a blank line inside one (it splits the block), never start a line with `## `, at most 14 lines each, 1 to 3 blocks.
- Questions: no ` ; ` inside answers, Choices or Items (it is the separator), so avoid code with semicolons there. Ask what code prints,
  which line fixes a bug, which tool fits. Basic lessons have no explain question; moderate and advanced have exactly one.
- Examples use the same small business all the way through: a walking tour company with tours, guides, guests and bookings. Invented names only.
- The site already teaches the ideas in How Software Works (Git, HTTP, DNS, cookies, Docker, CI) and Computer Science (loops, recursion, Big O).
  Don't repeat those lessons: one sentence of reminder, then go to the hands-on part.
- Teach what is current as of January 1, 2027. Check versions, defaults and recommended practice with WebSearch or the official docs
  (MDN, react.dev, typescriptlang.org, docs.python.org, fastapi.tiangolo.com, postgresql.org, owasp.org). Never state a version or date
  you did not check. Sources: official docs first, 2 to 4 real URLs you opened or saw in results.
- Security is never optional: no passwords in plain text, no keys in code or in the browser, no SQL built by joining strings, except
  as the clearly marked mistake in "Watch out for".
- Be honest about jobs and pay: no promises, no "land a job in 30 days".

## The lab format (tools/labs.py)
Front matter `title, lang (html, js, ts, react, python, sql), goal` (and `width: 380` for a phone-width html preview).
Sections `## Setup` (optional: hidden code or the SQL tables), `## Start`, `## Solution`, `## Checks`, `## Hint`; code in one ``` block each, blank lines fine.
Keep it to 5-15 minutes of work. The goal says exactly what to make, naming variables in `backticks`. Starting code must run without errors.
2 to 6 checks, each `- plain words the learner sees => test`. Checks accept any correct approach, and at least one should try the learner's
function on NEW input, so typed-in answers fail. What a test can use:
- js, ts: a JavaScript expression that sees the learner's variables, plus `logs` (array of printed lines), `src` (their code), `await`, `sleep(ms)`.
  No network: if the lesson needs fetch, define a pretend `fetch` in Setup. ts code is run, but types are not checked (say so if it matters).
- html: `$(sel)`, `$$(sel)` (array), `css(sel, prop)` (computed, e.g. "rgb(1, 2, 3)", "16px"), `text(sel)`, `await click(sel)`, `await type(sel, value)`, `logs`, `src`.
- react: the same page helpers. The learner defines `function App()`; `import { useState } from "react"` works. React 18 runs underneath; teach current React.
- python: one Python expression that sees their names, plus `out` (everything printed) and `src`. Standard library only, no installs.
- sql: a JavaScript expression with `rows` (array of arrays) and `cols` from their last SELECT, `q("SELECT ...")` for rows from any query, `src`. Engine is SQLite; teach PostgreSQL and keep labs to SQL that works in both.

## Working alongside others
Touch only your own files. Do NOT run git, tools/build.py, tools/save.sh or edit js/css. Write files one at a time with the Write tool.
Finish with: ids done, ids not done, and facts you were unsure about.

## The 54 lessons
pages (basic): 101 html-structure LAB(html) The structure of a page · 102 html-semantics LAB(html) Landmarks, links, images and alt text · 103 html-forms LAB(html) Forms and built-in checks · 104 css-basics LAB(html) Selectors, the cascade and specificity · 105 css-box LAB(html) The box model and spacing · 106 css-flex LAB(html) Flexbox · 107 css-grid LAB(html) Grid · 108 css-responsive LAB(html, width 380) Responsive design, units and media queries · 109 css-design LAB(html) Custom properties, colour, type and dark mode
js (basic): 201 js-values LAB(js) Values, variables and comparisons · 202 js-functions LAB(js) Functions and scope · 203 js-arrays (model, done) · 204 js-objects LAB(js) Objects, destructuring and spread · 205 js-dom LAB(html) Changing the page · 206 js-events LAB(html) Events and state in plain JavaScript · 207 js-async LAB(js) Promises and async/await · 208 js-fetch LAB(js) Fetching data and handling failure · 209 js-tools no lab: Modules, npm, Vite and the browser's developer tools
react (moderate): 301 ts-basics LAB(ts) Why TypeScript, and everyday types · 302 ts-shapes LAB(ts) Unions, optional fields and narrowing · 303 react-components LAB(react) Components and props · 304 react-state LAB(react) State · 305 react-lists LAB(react) Lists, keys and conditional views · 306 react-forms LAB(react) Forms in React · 307 react-effects LAB(react) Effects and loading data · 308 react-app no lab: Routing, data libraries and frameworks such as Next.js · 309 react-styling LAB(react) Styling a React app: modules, Tailwind and component libraries
python (moderate): 401 py-basics LAB(python) Python for people who know JavaScript · 402 py-collections LAB(python) Lists, dictionaries and comprehensions · 403 py-errors LAB(python) Functions, errors and files · 404 py-classes LAB(python) Classes, dataclasses and type hints · 405 api-first no lab: Your first API with FastAPI · 406 api-validate LAB(python) Validating input and returning the right status code · 407 api-auth LAB(python) Password hashing, sessions and who is allowed · 408 api-outside LAB(python) Email, payments and webhooks
data (moderate): 501 sql-select LAB(sql) Asking questions with SELECT · 502 sql-group LAB(sql) Counting and grouping · 503 sql-join LAB(sql) Joins · 504 sql-design LAB(sql) Designing tables and keys · 505 sql-change LAB(sql) Inserting, updating and transactions · 506 sql-index LAB(sql) Indexes and slow queries · 507 orm-migrations no lab: ORMs and migrations · 508 nosql-cache no lab: Redis, MongoDB and when to use them
ship (advanced): 601 git-team no lab: Branches, pull requests and merge conflicts · 602 testing-apps LAB(js) Testing an app at every level · 603 owasp LAB(html) The attacks every developer must stop · 604 docker-app no lab: Packaging your app with Docker · 605 deploy-app no lab: Putting it online, with CI/CD · 606 performance LAB(js) Making it fast · 607 watching no lab: Logs, errors and backups
work (advanced): 701 system-design no lab: Designing a whole system · 702 ai-coding no lab: Working with AI coding tools, and checking their work · 703 teamwork no lab: Tickets, estimates and code review · 704 portfolio no lab: A portfolio that shows real work · 705 interviews LAB(js) Technical interviews · 706 first-job no lab: Finding work in Canada: jobs, co-ops and freelancing
