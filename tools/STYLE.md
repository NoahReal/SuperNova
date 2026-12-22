# How a Supernova lesson is written

Every hand-written lesson follows this page. The build checks some of it (repeated sentences, sources,
question wording); the rest is for whoever writes the lesson.

## Voice

- Talk to one person: "you", short sentences, plain words. Read it aloud; if it sounds like a brochure, cut it.
- Say the thing, then the detail. The first sentence of every section carries its point.
- No filler: no "delve", "unlock", "in today's world", "it's important to note", "let's explore".
- No question-and-answer paragraphs in the lesson ("What is X? X is..."). State it.
- Numbers with units, names with first names the first time, dates as years. Canadian spelling.
- Neutral on religion and politics: describe what people believe and do, never rank or judge.

## Shape

1. **Why it matters** (2 to 3 sentences). Why someone would care, in their own life or in the news.
   Starts with the topic line `In this lesson: A, B and C.` for the guided picture.
2. **The basic idea.** The one idea to keep if they forget everything else, explained, not listed.
3. **How it works.** The mechanism, then one **worked example** with real names and numbers
   (a real game, a real country, a real price). Start the example with `Example:`.
4. **Watch out for.** The most common mistake or confusion, and how to avoid it.
5. The facts, if any: short lines a learner can scan and come back to.

Length: 400 to 600 words. A lesson that needs more is two lessons.

## Facts and sources

- Every date, name, record and number is checked against an encyclopedia, an official body or the
  primary source, the day it is written.
- List the pages used in the lesson's `sources:` line (`Title => URL ;; Title => URL`). They show
  under the lesson as "Checked against".
- Things that change (records, champions, office holders, season lengths) say when they were true:
  "as of late 2026".

## Questions

- 6 to 9 per lesson, written for that lesson, in the order the lesson teaches.
- Basic: every question has 3 wrong choices that are real, plausible, and from the same topic.
  No typed answers at Basic.
- Every question has a `Why:` line that explains the answer, not one that repeats it.
- At most one written explanation (`Type: explain`), Moderate and Advanced only, worded for the topic:
  "Why does a team pull its goalie?", never "In two to four sentences of your own".
- No trick questions, no "all of the above", no answers that only differ in wording.

## Pictures

- A picture shows the thing being taught: the rink, the map, the painting, the molecule.
  If it's decoration, leave it out; the lesson's diagram is better than a filler photo.
- No photos of identifiable real people (artworks before 1850 are fine). Each photo is used once.
- Credit and licence for every photo, from its Wikimedia Commons page.

## Where hand-written lessons live

- Imported courses: `tools/rewrites/<course>/<lesson id>.md` (survives re-importing).
- World Geography: `tools/geo_intros/<lesson id>.md` (layered onto the generated lessons).
- Other courses: the lesson's own file in `content/<course>/`, or its generator in `tools/`.
