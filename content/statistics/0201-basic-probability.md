---
id: basic-probability
title: The basics of probability
unit: probability
visuals: cmap:Probability scale ; Equally likely outcomes ; Complement ; Independent events ; And and or
builds_on: misleading-graphs
sources: Probability, Wikipedia => https://en.wikipedia.org/wiki/Probability ;; Problem of points, Wikipedia => https://en.wikipedia.org/wiki/Problem_of_points ;; Antoine Gombaud (Chevalier de Méré), Wikipedia => https://en.wikipedia.org/wiki/Antoine_Gombaud
---

## Why it matters

In this lesson: the probability scale, equally likely outcomes, the complement rule, independent events and the addition rule.

Weather forecasts, medical risks, insurance prices and every board game speak the language of probability. A handful of rules lets you work out most everyday chances yourself, and spot when someone else has worked them out wrong.

## The basic idea

A probability is a number from 0 (impossible) to 1 (certain). You can also write it as a percentage, so 0.25 is a 25 percent chance. When every outcome is equally likely, the probability of an event is the number of favourable outcomes divided by the total number of outcomes. A fair die has six faces, so the chance of rolling a 6 is 1/6, about 0.17.

The **complement rule** says the chance something does not happen is 1 minus the chance it does. The chance of not rolling a 6 is 1 - 1/6 = 5/6.

## How it works

Two events are **independent** when one tells you nothing about the other, like two separate coin flips. For independent events, multiply: P(A and B) = P(A) x P(B). Two heads in a row is 1/2 x 1/2 = 1/4, and three in a row is 1/8.

Two events are **mutually exclusive** when they cannot both happen, like rolling a 1 and a 2 on the same throw. For those, add: P(A or B) = P(A) + P(B), so a 1 or a 2 is 2/6. If the events can overlap, add them and then subtract the overlap so you do not count it twice. Drawing a card that is a heart or a king is 13/52 + 4/52 - 1/52 = 16/52, because the king of hearts was in both groups.

The complement rule makes "at least one" questions easy. Instead of listing every way to get at least one success, find the chance of no successes and subtract from 1.

Example: In 1650s France, the gambler Antoine Gombaud, known as the Chevalier de Méré, noticed something odd. Betting on at least one 6 in four rolls of a die won slightly more often than it lost. The chance of no 6 in four rolls is (5/6)^4, about 0.482, so at least one 6 is 1 - 0.482 = 0.518. But his other favourite bet, at least one double 6 in 24 rolls of two dice, lost slightly more often: 1 - (35/36)^24 is about 0.491. Puzzles like his led Blaise Pascal and Pierre de Fermat to exchange letters in 1654 that founded probability theory.

## Watch out for

Independent probabilities multiply; they do not add. Three separate 50 percent chances do not make a 150 percent chance of success. The chance that at least one comes through is 1 - (0.5 x 0.5 x 0.5) = 0.875, and the chance that all three do is only 0.125.

## Questions

Type: short
Q: What is the probability of rolling a 6 on a fair six-sided die?
A: 1/6
Also: one in six ; 0.17
Choices: 1/2 ; 1/3 ; 6/6
Why: One favourable face out of six equally likely faces.

Type: short
Q: The chance of rain tomorrow is 0.3. What is the chance it does not rain?
A: 0.7
Also: 70 percent ; 70%
Choices: 0.3 ; 0.6 ; 1.3
Why: The complement rule: 1 - 0.3 = 0.7.

Type: short
Q: What is the probability of flipping three heads in a row with a fair coin?
A: 1/8
Also: 0.125 ; one in eight
Choices: 1/6 ; 3/2 ; 1/3
Why: Independent events multiply: 1/2 x 1/2 x 1/2 = 1/8.

Type: short
Q: What is the probability of rolling a 1 or a 2 on one throw of a die?
A: 2/6
Also: 1/3 ; one in three
Choices: 1/36 ; 1/6 ; 1/12
Why: The outcomes cannot both happen, so you add: 1/6 + 1/6.

Type: short
Q: What is the chance of drawing a heart or a king from a standard 52-card deck?
A: 16/52
Also: 4/13 ; about 0.31
Choices: 17/52 ; 13/52 ; 4/52
Why: 13 hearts plus 4 kings, minus the king of hearts counted twice.

Type: short
Q: About what is the chance of at least one 6 in four rolls of a die?
A: About 0.52
Also: 52 percent ; 0.518
Choices: About 0.67 ; About 0.48 ; Exactly 0.5
Why: 1 - (5/6)^4 is about 0.518, which is why de Méré's bet slightly favoured him.

Type: short
Q: Which two mathematicians founded probability theory in letters exchanged in 1654?
A: Blaise Pascal and Pierre de Fermat
Also: Pascal and Fermat
Choices: Isaac Newton and Gottfried Leibniz ; René Descartes and Galileo Galilei ; Leonhard Euler and Carl Friedrich Gauss
Why: Their letters worked out how to split the stakes of an unfinished game fairly.
