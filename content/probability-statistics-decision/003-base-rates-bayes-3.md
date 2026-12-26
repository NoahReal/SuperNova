---
id: base-rates-bayes-3
title: The law of large numbers, the birthday problem and Bayesian updating
unit: base-rates-bayes
visuals: photo:Law of large numbers | links
builds_on: base-rates-bayes-2
sources: Birthday problem, Wikipedia => https://en.wikipedia.org/wiki/Birthday_problem ;; Law of large numbers, Wikipedia => https://en.wikipedia.org/wiki/Law_of_large_numbers ;; Bayesian inference, Wikipedia => https://en.wikipedia.org/wiki/Bayesian_inference
---

## Why it matters

In this lesson: the law of large numbers, the birthday problem, Bayesian updating, the 1-in-1,000 medical test and reasoning about streaks.

These puzzles show how often gut feelings about chance are wrong. Casinos, insurers and lottery operators make money because the law of large numbers works for them. Coincidences that feel spooky are often close to certain once you count properly.

## The basic idea

The **law of large numbers** says that as you repeat a random process more times, the average result gets closer to the true expected value. Flip a fair coin 10 times and you might get 7 heads. Flip it 10,000 times and you will almost surely get close to 50 percent heads. It does not say that a short run of heads must be "corrected" by tails. The extra flips simply swamp the early ones.

**Bayesian updating** is how a careful thinker learns. Start with a prior belief, see evidence, ask how likely that evidence would be under each possibility, and arrive at an updated belief, the posterior. A bad prior leads to a bad posterior, so the starting point matters.

Apply it to a classic test. A disease affects 1 in 1,000 people, and the test is 99 percent accurate both ways. In 1,000 people, about 1 is sick and tests positive. Of the 999 healthy people, 1 percent, about 10, also test positive. That gives 1 true positive among 11, about 9 percent, not 99 percent.

## How it works

The **birthday problem** asks how many people you need in a room for an even chance that two share a birthday. Most people guess around 183, half of 365. The answer is 23.

Example: The trick is to count pairs, not people. In a group of 23 there are 23 × 22 ÷ 2 = 253 possible pairs, and each pair is a chance for a match. It is easier to find the chance that nobody matches. The second person avoids the first person's birthday with chance 364/365, the third avoids both with 363/365, and so on down to 343/365 for the 23rd person. Multiply all 22 fractions together and you get about 0.493. So the chance of at least one shared birthday is 1 − 0.493 = 0.507, just over half. With 70 people it is above 99.9 percent.

## Watch out for

A streak does not change the odds of the next independent event. After a roulette wheel lands on red ten times, black is no more likely than before. What the law of large numbers does promise is that over thousands of spins, the share of reds will settle near its true value.

## Questions

Type: short
Q: What does the law of large numbers say about the average of many trials?
A: It gets closer to the expected value
Also: approaches the true average ; converges to the expected value
Choices: It swings further from the expected value ; It must balance out every streak ; It stays exactly the same as the first trial
Why: More trials dilute random swings, so the average settles near the true value.

Type: short
Q: How many people are needed for about a 50 percent chance that two share a birthday?
A: 23
Choices: 183 ; 57 ; 365
Why: With 23 people there are 253 pairs, so a match is likely.

Type: short
Q: How many pairs of people are there in a group of 23?
A: 253
Choices: 23 ; 46 ; 529
Why: 23 × 22 ÷ 2 = 253; each pair is counted once.

Type: short
Q: A disease affects 1 in 1,000 people and a test is 99 percent accurate both ways. If you test positive, about how likely is it that you have the disease?
A: About 9 percent
Also: 9% ; about 1 in 11 ; 1 in 11
Choices: About 99 percent ; About 50 percent ; About 1 percent
Why: Among 1,000 people there is about 1 true positive and about 10 false ones.

Type: order
Q: Put the steps of Bayesian updating in order.
Items: Start with a prior belief ; Observe new evidence ; Weigh how likely the evidence is under each possibility ; Arrive at the posterior belief
Why: The posterior from one round becomes the prior for the next.

Type: short
Q: A roulette wheel has landed on red ten times. What happens to the chance of black on the next spin?
A: It stays the same
Also: no change ; unchanged ; it does not change
Choices: It rises because black is due ; It falls because red is hot ; It becomes exactly 50 percent
Why: Each spin is independent; believing black is due is the gambler's fallacy.

Type: short
Q: In a group of 70 people, roughly how likely is a shared birthday?
A: Above 99.9 percent
Also: almost certain ; over 99 percent ; 99.9%
Choices: About 50 percent ; About 19 percent ; About 75 percent
Why: The number of pairs, 2,415, makes a match nearly certain.
