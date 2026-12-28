---
id: deep-dive-techniques-1
title: Permutations, combinations, pigeonhole and induction in practice
unit: deep-dive-techniques
visuals: cmap:Permutations ; Combinations ; Pigeonhole ; Induction ; Graph | links
sources: Poker probability, Wikipedia => https://en.wikipedia.org/wiki/Poker_probability ;; Pigeonhole principle, Wikipedia => https://en.wikipedia.org/wiki/Pigeonhole_principle ;; Mathematical induction, Wikipedia => https://en.wikipedia.org/wiki/Mathematical_induction
---

## Why it matters

In this lesson: permutations, combinations, the pigeonhole principle, induction and graphs.

Knowing the definitions is one thing; choosing the right tool for a fresh problem is the real skill. Card games, passwords, sports schedules and network design all come down to deciding whether order matters, whether repeats are allowed, and whether you need a count or just a proof that something exists.

## The basic idea

Before you calculate, classify the problem.

If order matters and nothing repeats, it is a **permutation**: 5 distinct items in a line give 5! = 120 arrangements, and the first r places out of n give n!/(n − r)!. If order does not matter, it is a **combination**: C(n, r) = n!/(r!(n − r)!), because each group of r was counted r! times as an ordered list. Choosing 2 from 5 gives 10.

If you only need to show that something must happen, think **pigeonhole**: more than n items in n boxes forces a shared box. If you need a rule true for every whole number, think **induction**: prove a base case, then prove that the statement for n implies it for n + 1. And if the problem is about connections, such as roads, friends or links, draw a **graph**: vertices for the things, edges for the connections.

## How it works

Example: A standard deck has 52 cards in 4 suits of 13. How many five-card poker hands are there? Order of dealing does not matter, so use combinations: C(52, 5) = (52 × 51 × 50 × 49 × 48) ÷ 5! = 311,875,200 ÷ 120 = 2,598,960 hands. Had you used permutations, you would get 311,875,200, which counts every hand 120 times. Now apply the pigeonhole principle to the same hand: 5 cards fall into only 4 suits, so at least two cards must share a suit, whatever you are dealt. Counting tells you how many hands exist; pigeonhole tells you something true about every one of them.

Induction fits a different kind of question. The number of handshakes when n people each shake hands once with everyone else is n(n − 1)/2. It holds for 2 people (1 handshake), and when person n + 1 arrives they add n new handshakes, which keeps the formula true.

## Watch out for

The classic error is a hidden order. "Choose a president and a treasurer from 10 members" sounds like a combination, but the two roles are different, so it is a permutation: 10 × 9 = 90, not C(10, 2) = 45. Whenever the chosen items get different labels, order matters.

## Questions

Type: short
Q: How many ways can 5 distinct items be arranged in a line?
A: 120
Choices: 25 ; 60 ; 3,125
Why: 5! = 120.

Type: short
Q: How many five-card hands can be dealt from a 52-card deck?
A: 2,598,960
Also: 2598960
Choices: 311,875,200 ; 380,204,032 ; 1,326
Why: C(52, 5) divides the ordered count by 5! = 120.

Type: short
Q: Why must any five-card hand contain two cards of the same suit?
A: There are 5 cards but only 4 suits
Also: pigeonhole principle
Choices: Decks always have extra hearts ; Dealers shuffle by suit ; Five is an odd number
Why: Five items in four boxes force a shared box.

Type: short
Q: A club of 10 chooses a president and a treasurer. How many ways?
A: 90
Choices: 45 ; 20 ; 100
Why: The roles differ, so order matters: 10 × 9 = 90.

Type: short
Q: How many handshakes happen if 6 people each shake hands once with everyone else?
A: 15
Choices: 30 ; 36 ; 12
Why: 6 × 5 ÷ 2 = 15, since each handshake involves two people.

Type: short
Q: Which method proves a formula true for every whole number?
A: Mathematical induction
Also: induction
Choices: The pigeonhole principle ; Inclusion-exclusion ; Checking the first ten cases
Why: Induction covers all cases through a base case and an inductive step.

Type: short
Q: When modelling friendships as a graph, what do the edges represent?
A: Friendships between pairs of people
Also: friendships ; connections
Choices: The people themselves ; Each person's age ; The number of friends
Why: Vertices are the people; edges are the connections between them.

Type: explain
Q: Why does "choose 3 students to receive identical prizes" use combinations, while "choose 3 students for first, second and third prize" uses permutations?
Model: With identical prizes, the same three students form the same outcome however you list them, so you count groups with C(n, 3). With ranked prizes, swapping two students changes who wins what, so each ordering is a different outcome. That multiplies the count by 3! = 6.
Why: Labels on the chosen items are what make order matter.
