---
id: reasoning-puzzles-2
title: Classic puzzles: switches, socks, river crossings and scales
unit: reasoning-puzzles
visuals: photo:Light switch | links
builds_on: reasoning-puzzles-1
sources: Wolf, goat and cabbage problem, Wikipedia => https://en.wikipedia.org/wiki/Wolf,_goat_and_cabbage_problem ;; Propositiones ad Acuendos Juvenes, Wikipedia => https://en.wikipedia.org/wiki/Propositiones_ad_Acuendos_Juvenes ;; River crossing puzzle, Wikipedia => https://en.wikipedia.org/wiki/River_crossing_puzzle
---

## Why it matters

In this lesson: the light switches, the sock drawer, the river crossing, the heavy ball, catch-up problems and age puzzles.

These puzzles are old favourites of interviewers and puzzle books because they cannot be solved by memorizing a formula. Each one hides a single key insight. The river crossing, for example, appears in a collection of maths problems for young students attributed to Alcuin of York, written around the year 800, so people have been training their minds this way for more than 1,200 years.

## The basic idea

Most classic puzzles turn on finding one extra source of information or one worst case.

The light switches: three switches outside a room control one bulb inside, and you may enter once. A bulb is either on or off, which only separates two switches. The extra information is heat. Turn switch A on for ten minutes, turn it off, turn B on and walk in. Lit means B, dark but warm means A, dark and cold means C.

The sock drawer: you have black and white socks and no light. Imagine the worst case. Your first two socks might differ, but the third must match one of them. That is the pigeonhole principle: with more items than boxes, some box holds two.

The river crossing: a farmer can carry one item at a time, but the wolf will eat the goat and the goat will eat the cabbage. The goat is the problem in both pairs, so it crosses first. Then he takes the wolf over and brings the goat back, takes the cabbage over, and finally fetches the goat. That is seven crossings.

## How it works

Set up word problems with one letter for the unknown, then turn each sentence into an equation.

Example: A father is four times as old as his son. In 20 years he will be twice as old. Let the son be s, so the father is 4s. In 20 years: 4s + 20 = 2(s + 20). Expand to 4s + 20 = 2s + 40, so 2s = 20 and s = 10. Check: the son is 10 and the father 40; in 20 years they are 30 and 60, and 60 is twice 30.

Catch-up problems work the same way. A train leaves at 3:00 at 60 km/h. A second leaves from the same place at 4:00 at 90 km/h. At 4:00 the first is 60 km ahead, and the gap closes at 90 - 60 = 30 km/h, so it takes 2 hours: they meet at 6:00.

## Watch out for

Planning for the average case instead of the worst case. "Guarantee" in a puzzle means you must survive the unluckiest possible draw. With the heavy ball among eight, weigh 3 against 3. If they balance, weigh the last 2 against each other; if not, weigh 2 of the heavy 3. Two weighings always work.

## Questions

Type: short
Q: Three switches control one bulb in another room, and you may enter only once. What lets you identify all three switches?
A: The heat of the bulb
Also: heat ; warmth ; whether the bulb is warm
Choices: The brightness of the bulb ; The sound of the switch ; The colour of the light
Why: A bulb that was on and then turned off stays warm, giving a third state.

Type: short
Q: A drawer has 10 black and 10 white socks, and it is dark. How many must you take to guarantee a matching pair?
A: 3
Also: three
Choices: 2 ; 11 ; 4
Why: With only two colours, the third sock must match one of the first two.

Type: short
Q: A farmer must ferry a wolf, a goat and a cabbage, one at a time. What must he take first?
A: The goat
Also: goat
Choices: The wolf ; The cabbage ; Nothing
Why: The goat is in both dangerous pairs, so it cannot be left with either.

Type: short
Q: Eight balls look the same but one is heavier. What is the fewest weighings on a balance scale that always finds it?
A: 2
Also: two
Choices: 3 ; 4 ; 1
Why: Weighing 3 against 3 splits the balls into groups of at most 3, which one more weighing settles.

Type: short
Q: A train leaves at 3:00 at 60 km/h and a second leaves the same place at 4:00 at 90 km/h. When does the second catch up?
A: 6:00
Also: 6 ; six o'clock
Choices: 5:00 ; 7:00 ; 5:30
Why: The 60 km gap closes at 30 km/h, which takes 2 hours from 4:00.

Type: short
Q: A father is four times as old as his son. In 20 years he will be twice as old. How old is the son now?
A: 10
Also: ten
Choices: 20 ; 5 ; 15
Why: Solving 4s + 20 = 2(s + 20) gives s = 10.

Type: order
Q: Put these steps for solving a puzzle in a good order.
Items: Read the whole question ; Restate what is being asked ; Set up the unknowns ; Solve ; Check the answer against the question
Why: Careful setup and a final check prevent most mistakes.

Type: explain
Q: In the river crossing puzzle, why does the farmer have to bring the goat back across the river at one point?
Model: After the goat and then the wolf are on the far side, leaving them together would let the wolf eat the goat. Bringing the goat back lets him swap it for the cabbage, since the wolf and cabbage are safe together. The backward trip is the step most people miss.
Why: Sometimes progress requires undoing an earlier move.
