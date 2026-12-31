# Brief: rewriting Supernova lessons by hand

You are rewriting lessons on Supernova, a learning website (repo at /home/claude/supernova).
Read tools/STYLE.md first. Then read two finished examples: tools/rewrites/hockey/teams-3.md
(imported-course format) and content/history/18-indus.md (content-course format).

## What a finished lesson looks like
- Sections, in this order: `## Why it matters`, `## The basic idea`, `## How it works`,
  `## Watch out for`, then `## Questions`. 380-500 words before the questions.
- "Why it matters" opens with one line `In this lesson: A, B, C and D.` naming 3-6 key things
  the lesson covers (keep the lesson's existing topic names where they make sense), then why a
  reader should care.
- "How it works" contains one paragraph that starts `Example: ` (capital letter next) with a
  real, specific case: names, dates, numbers, and a short worked calculation where it fits.
- "Watch out for": the most common mistake or confusion.
- 6 to 8 questions. Most are `Type: short` with `Q:`, `A:`, optional `Also:` (accepted
  alternatives separated by ` ; `), `Choices:` (exactly 3 plausible WRONG answers of the same
  kind as the answer, separated by ` ; `), and `Why:` (one sentence that teaches). For lessons
  whose level is moderate or advanced, add ONE `Type: explain` with `Q:` (a specific question
  worded for this topic, never "explain X in your own words") and `Model:` (a 2-3 sentence model
  answer) plus `Why:`. You may add one `Type: order` with `Q:` and `Items:` (correct order,
  separated by ` ; `) and `Why:`.
- Plain, friendly, direct; talk to the reader as "you". Canadian spelling. No emoji. Neutral on
  religion and politics. No filler, no "In conclusion". Questions must sound like a good teacher
  wrote them, not a template.

## Facts and sources (most important)
- Every fact must be true. Keep good facts from the current lesson, fix wrong ones, add depth.
- Anything about the present or recent past (who holds a role, current records, recent champions,
  2024-2026 events, prices, laws in force) MUST be checked with WebSearch before you write it.
  Today is December 31, 2026. If you can't confirm something, leave it out.
- Front matter `sources:` lists 2-4 real pages you relied on, as
  `Title, Site => https://full-url ;; Title, Site => https://full-url`. Use real URLs only
  (Wikipedia article URLs, official sites, news articles you actually found). Never invent a URL.

## Where the files go
- IMPORTED courses (the course has a folder tools/rewrites/<course>/ or is marked imported):
  write `tools/rewrites/<course>/<lesson-id>.md` with front matter:
  ```
  ---
  title: <lesson title, you may improve it>
  sources: ...
  ---
  ```
  then the body. The current text of each lesson is in data/<course>.json (lessons[].sections,
  lessons[].questions); lesson ids are lessons[].id.
- CONTENT courses (files in content/<course>/): write the new version to
  `/tmp/hw/<course>/<file-stem>.md` whose FIRST LINE is `sources: ...` and the rest is the body
  starting at `## Why it matters`. Then run
  `python3 tools/apply_rewrite.py content/<course>/<file>.md /tmp/hw/<course>/<file-stem>.md`
  which keeps the file's existing front matter (id, visuals, unit...) and replaces the body.
- After each lesson, run `python3 tools/check_rewrite.py <the lesson file>` (for content courses,
  check content/<course>/<file>.md after applying) and fix anything it reports.

## Rules for working alongside others
- Several helpers work in this folder at once. Touch ONLY the lessons assigned to you.
- Do NOT run git, tools/build.py or tools/import_legacy.py, and don't edit any other file.
- Work through your lessons in order. When done (or if you run low on room), reply with: the list
  of lesson ids you finished, any you skipped and why, and any facts you were unsure about.
