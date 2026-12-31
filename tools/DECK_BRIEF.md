# Encyclopedia decks: brief

Goal: someone who plays these games for a few months should know this subject like an encyclopedia, and enjoy it.
Each deck is one text file, tools/decks/<deck>.txt, that feeds these games: Who Am I (clues from hard to easy), Blitz (quick
multiple choice from the fields), Odd One Out, Name Them All (type a whole list against the clock), Put in Order, Position Board.

## Format
```
title: Hockey
group: Sports
course: hockey                      (the matching course id, or leave out)
accent: #1f4e79
blurb: One plain sentence about what you will know.
kinds: player=Players ; team=Teams ; position=Positions ; term=Rules and terms
fields: pos=Position ; team=Best known with ; from=Country ; era=Era
ask: pos=What position did {n} play? ; team=Which team is {n} best known with? ; from=Which country is {n} from?
sources: List of ..., Wikipedia => https://... ;; ...

@ player | Wayne Gretzky | tier: 1 | also: Gretzky, The Great One | pos: Centre | team: Edmonton Oilers | from: Canada | era: 1980s
- (hardest clue: a surprising, specific, checkable fact)
- (hard)
- (medium)
- (easier)
- (easiest: the thing everyone knows)
= One or two sentences for the card back: why this one matters, with a number.

# Stanley Cup champions | cup | Which team won the Stanley Cup in {k}? | ordered
2025 = Florida Panthers
2024 = Florida Panthers | also: Panthers
```
- `@ kind | Name | field: value | ...` starts a card. `tier` 1 = any fan knows, 2 = keen fan, 3 = expert. Aim for about 35 / 40 / 25 percent.
- `also:` lists other accepted answers, separated by commas (the surname if it is unique in the deck, nicknames, short forms).
- Exactly 5 clues for people, 4 or 5 for other kinds. One idea per clue, under 120 characters, a full plain sentence.
  NEVER put the name, surname or a listed `also` in a clue. A clue must fit only this card once the easier clues are read.
- Spell field values exactly the same way every time (always "Defenceman", never also "Defence"): wrong answers are drawn from the
  other values. Every value should be used by at least 2 cards where possible. One value per field; for `team`, the one they are most known with.
- `# Title | id | question with {k} | ordered` starts a list of `key = value` lines, complete with no gaps (all champions, all winners, all teams with
  their city...). Use `ordered` when the keys are years or ranks. Leave the 4th part out otherwise. If a year had no winner write `2005 = No winner (lockout)`.
- `@ position` cards also take `spot: x,y` (percent of the playing area, 0-100, own goal/baseline at the bottom, attacking up the page; one spot per position).

## Rules
- Accuracy beats size. Take lists and careers from pages you fetch or search results (Wikipedia list pages are best); check anything about 2025 or 2026 by
  search (today is December 31, 2026). Drop what you cannot confirm. List every page you used in `sources`.
- Fun matters: prefer clues with a story (a nickname's origin, an odd record, a famous moment) over dry totals.
- Living people: career facts only, nothing private. No gossip, no health, no legal trouble.
- Plain English, Canadian spelling, no emojis, no em dashes, no quotes from songs, poems or books.
- Save as you go (write the file in parts), and run `python3 tools/build_decks.py <deck>`: it prints every problem. Finish with 0 problems.
- Touch only your own deck file. Do not run git, build.py or import_legacy.py.
