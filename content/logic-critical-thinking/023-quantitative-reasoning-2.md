---
id: quantitative-reasoning-2
title: Probability, percent change and mixtures
unit: quantitative-reasoning
visuals: cmap:At least one head ; Dice sum ; Percent change ; Percent drop ; Unit rate ; Mixture ; Age ratio | links
builds_on: quantitative-reasoning-1
photo_from: logic-iq-training/quantitative-reasoning-2
sources: Problem of points, Wikipedia => https://en.wikipedia.org/wiki/Problem_of_points ;; Antoine Gombaud, Wikipedia => https://en.wikipedia.org/wiki/Antoine_Gombaud ;; Complementary event, Wikipedia => https://en.wikipedia.org/wiki/Complementary_event ;; Percentage, Wikipedia => https://en.wikipedia.org/wiki/Percentage
---

## Why it matters

In this lesson: "at least one" probability, dice sums, percent increase and decrease, unit rates, mixtures and age ratios.

Probability started with gamblers asking how to bet, and the same math now runs insurance, medicine and games. The other skills here, percent changes and mixtures, are the everyday arithmetic of prices, recipes and discounts.

## The basic idea

For **"at least one"** questions, use the complement: work out the chance of none, then subtract from 1. The chance of at least one head in two flips is 1 minus the chance of two tails: 1 − 1/4 = 3/4.

**Dice sums**: two dice have 6 × 6 = 36 equally likely outcomes. Six of them sum to 7 (1+6, 2+5, 3+4, 4+3, 5+2, 6+1), so the chance is 6/36 = 1/6, the most likely sum.

**Percent change** is the change divided by the starting value. From 80 to 100 is a rise of 20 on a base of 80: 25 percent. From 100 back to 80 is a fall of 20 on a base of 100: only 20 percent. Same gap, different bases.

**Unit rate**: if 6 apples cost $4, one costs 4/6 of a dollar, so 15 cost 15 × 4/6 = $10. **Mixtures**: track the part that doesn't change. 10 litres of 20 percent juice holds 2 litres of pure juice. To make a 10 percent mix, those 2 litres must be 10 percent of the total, so the total is 20 litres: add 10 litres of water. **Age ratios**: Ann is twice Ben's age; five years ago she was three times his. With Ben b: 2b − 5 = 3(b − 5), so b = 10. Subtract the five years from both ages.

## How it works

Example: In 1654, the French writer Antoine Gombaud, known as the Chevalier de Méré, brought a gambling puzzle to Blaise Pascal, who worked on it in letters with Pierre de Fermat. Their exchange helped found probability theory. De Méré had noticed that betting on at least one six in 4 rolls of one die paid off slightly more than half the time, but betting on at least one double six in 24 rolls of two dice lost slightly more often than it won. The complement rule explains it. No six in 4 rolls: (5/6)⁴ ≈ 0.482, so at least one six ≈ 0.518. No double six in 24 rolls: (35/36)²⁴ ≈ 0.509, so at least one ≈ 0.491. The bets look equivalent by rough reasoning, but one is just above 50 percent and the other just below.

## Watch out for

Don't add probabilities for "at least one". Adding 1/2 + 1/2 for two flips gives 1, a certainty, which is clearly wrong, since two tails can happen. Adding double-counts the case where both events occur.

## Questions

Type: short
Q: What is the probability of at least one head in two fair coin flips?
A: 3/4
Also: 0.75 ; 75 percent
Choices: 1/2 ; 1 ; 1/4
Why: The only way to fail is two tails, with probability 1/4.

Type: short
Q: What is the probability that two dice sum to 7?
A: 1/6
Also: 6/36
Choices: 1/12 ; 1/36 ; 7/36
Why: Six of the 36 equally likely outcomes sum to 7.

Type: short
Q: What percent increase takes 80 to 100?
A: 25 percent
Also: 25%
Choices: 20 percent ; 80 percent ; 15 percent
Why: The change of 20 divided by the starting 80 is 0.25.

Type: short
Q: What percent decrease takes 100 to 80?
A: 20 percent
Also: 20%
Choices: 25 percent ; 80 percent ; 18 percent
Why: The change of 20 divided by the starting 100 is 0.2.

Type: short
Q: If 6 apples cost $4, what do 15 apples cost?
A: $10
Also: 10 ; 10 dollars
Choices: $8 ; $12 ; $15
Why: One apple costs 4/6 of a dollar, and 15 × 4/6 = 10.

Type: short
Q: How much water must be added to 10 litres of 20 percent juice to make a 10 percent mix?
A: 10 litres
Also: 10 ; 10 L
Choices: 2 litres ; 5 litres ; 20 litres
Why: The 2 litres of juice must be 10 percent of 20 litres total.

Type: explain
Q: Why did de Méré's two bets turn out differently even though they seemed equivalent?
Model: Using the complement, the chance of no six in 4 rolls is (5/6)⁴, about 0.482, so at least one six is about 0.518. The chance of no double six in 24 rolls of two dice is (35/36)²⁴, about 0.509, so at least one is about 0.491. Simple proportional reasoning suggests they match, but the exact calculation puts one just above even odds and one just below.
Why: The complement rule gives exact answers where intuition only gives rough ones.
