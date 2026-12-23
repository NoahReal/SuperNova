# Supernova, Duolingo-style: the design

Week of Jan 4 to 9, 2027. Tried on Hockey first; it goes to every course only if the testers like it.

## The idea in one line

Open the site, tap once, learn something in 10 minutes, see it count. Borrow Duolingo's habit loop; leave out its pressure; make it ours with a night sky that fills in as you learn.

## What we borrow, and what we don't

| Borrow | Leave out |
|---|---|
| One button that starts today's session | A home page that asks you to choose a course |
| Lessons in short cards, a question between them | One long page with the quiz at the end |
| Spaced review every day (1, 3, 7, 30 days) | Hearts or lives that stop you after mistakes |
| A path through each course, checkpoints at the end of units | Leagues and leaderboards (until there are many users) |
| A streak with a free day each week (already forgiving) | Guilt reminders, a nagging mascot, gems and shops |

## The look: from "basic" to professional

Today the site reads as a default template: a grey page, a navy bar, white cards with thin borders, the same radius and shadow on everything, and cream-and-serif reading pages that look like every other AI-made site. The overhaul gives it one identity, taken from the name: an observatory's star atlas.

**Colour** (5 base values, plus each course's own accent, used only inside that course)

| Name | Hex | Used for |
|---|---|---|
| Night | `#0F1B2D` | The top of Today, the night sky on You, the finish screen |
| Paper | `#F6F7F9` | Page background (cool, not cream) |
| Ink | `#1A2230` | Text |
| Slate | `#5B6576` | Secondary text, icons |
| Starlight | `#F4B740` | Only for lit stars, the streak and "done": never for buttons |

Buttons and links use the course accent inside a course and a deep blue (`#2450A6`) elsewhere. Dark mode swaps Paper and Night.

**Type:** Bricolage Grotesque (already bundled) for headings and the interface, with tight tracking at large sizes. Source Serif 4 (already bundled) only for lesson reading text, 19 px with 1.65 line height, never for headings. Numbers use tabular figures.

**Shape and depth:** one radius scale (6 px for inputs and chips, 14 px for cards, full round for buttons and the path's stops); no borders on cards, a single soft shadow only on things you can tap; 8 px spacing grid; dividers only where they separate content.

**Photos:** course covers full-bleed with the title set on a dark gradient at the bottom, all cropped to the same ratio; lesson photos with rounded corners and the credit in small type underneath, never over the picture.

**Icons:** one stroke set, 1.75 px lines, same size everywhere; no emoji.

**Motion:** a card slides when you continue, a star lights up when you finish, the streak ticks over. Nothing moves on its own, and nothing moves with reduced motion on.

**Details that make it look finished:** loading skeletons instead of blank space; empty states that say what to do next; focus rings that match the accent; the same page header on every screen; consistent capitalisation (sentence case); no orphaned footers on short pages.

## The five tabs

Phone: a bottom bar. Computer: a slim left sidebar with the same five, the lesson in the middle and its picture beside it.

| Tab | What it holds | Replaces today's |
|---|---|---|
| **Today** | One big button (next lesson + due reviews, about 10 minutes), the streak, nothing else | Today (`#/`), Day flow (`#/day`) |
| **Learn** | The path of each course you're taking; switch course at the top | My courses, Path (`#/courses`, `#/path`) |
| **Review** | Due reviews from one button; mistakes; flashcards | `#/review`, `#/mistakes`, `#/weak`, `#/cards` |
| **Explore** | The library of all courses and search | Library (`#/library`) |
| **You** | The night sky, the streak, a weekly summary, settings at the bottom | Progress, Settings (`#/progress`, `#/settings`) |

Old addresses keep working and land on the matching tab.

## Screens

```
TODAY (phone)                 LEARN: a course path            A LESSON CARD
+------------------------+    +------------------------+      +------------------------+
| Wednesday     12 days  |    | Hockey          v      |      | x  =====-------  3/6   |
|                        |    |                        |      |                        |
|      (  Start  )       |    |   o  The rink          |      |  [ rink, blue line lit ]|
|   Hockey: Offside      |    |   |                    |      |                        |
|   + 6 reviews, 10 min  |    |   o  Offside           |      |  A player is offside   |
|                        |    |   |                    |      |  when both skates...   |
|  This week  *  *  * .  |    |   @  Icing   <- next   |      |                        |
|                        |    |   |                    |      |  Which one is offside? |
|                        |    |   .  Penalties         |      |  [ A ] [ B ] [ C ]     |
|                        |    |   |                    |      |                        |
|                        |    |  [#] Unit checkpoint   |      |      ( Continue )      |
+------------------------+    +------------------------+      +------------------------+
| Today Learn Rev Expl You|   | Today Learn Rev Expl You|
+------------------------+    +------------------------+

FINISHED                       YOU: the night sky
+------------------------+     +------------------------+
|                        |     |   .  *   .     *  .    |
|        *  (lights up)  |     |  *--*--*    .          |
|  Icing: done           |     |     Hockey  *--*       |
|  5 of 6 right          |     |   .     History        |
|  The miss goes to      |     |  *--*--*--.--.         |
|  your review pile.     |     |  142 stars lit         |
|                        |     |  This week: 9 lessons  |
|  ( Next: Penalties )   |     |  Settings >            |
+------------------------+     +------------------------+
```

## Lessons as cards

- A card is one idea: a short paragraph (40 to 90 words), its picture, and usually one question.
- First version: split at each section heading. A section over 120 words splits at the paragraph nearest the middle.
- Rewritten lessons are split by hand (`tools/cards/<course>/<lesson>.md`), so each card's question tests that card.
- A wrong answer shows why, costs nothing, and goes into the review pile. There's no score until the finish screen.
- The worked example and the "Now you know" recap become their own cards. The full page view stays one tap away ("Read as one page").
- Narration reads the card on screen; recorded lessons jump to the card's spot in the recording.

## Rules

- Never block learning: no lives, no timers, no locked lessons beyond the next one on the path.
- One accent colour, the course's own. Motion only when you do something (a card slides, a star lights up).
- Every screen works with a keyboard and a screen reader, and respects reduced motion.
- Under 2 seconds to the first card on a phone.

## How we'll know

- On Jan 9, at least 3 of 5 testers say they wanted a second session.
- Sessions finished per tester per day goes up compared with this week.
- If neither happens, we keep the parts testers liked and drop the rest.
