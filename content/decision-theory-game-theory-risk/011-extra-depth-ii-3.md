---
id: extra-depth-ii-3
title: The Allais and Ellsberg paradoxes, tail risk and diversification
unit: extra-depth-ii
visuals: photo:Allais paradox | links
builds_on: extra-depth-ii-2
sources: Allais paradox, Wikipedia => https://en.wikipedia.org/wiki/Allais_paradox ;; Ellsberg paradox, Wikipedia => https://en.wikipedia.org/wiki/Ellsberg_paradox ;; Tail risk, Wikipedia => https://en.wikipedia.org/wiki/Tail_risk ;; Modern portfolio theory, Wikipedia => https://en.wikipedia.org/wiki/Modern_portfolio_theory
---

## Why it matters

In this lesson: the certainty effect, the Allais and Ellsberg paradoxes, value at risk, tail risk, black swans, diversification and the Kelly criterion.

Standard decision theory says to weigh outcomes by their probabilities. Two famous paradoxes show that real people don't, and the last few decades of financial crises show that markets don't behave as neatly as the models either. Knowing both helps you spot when a calculation is fooling you.

## The basic idea

The **certainty effect** is the extra weight people put on outcomes that are guaranteed. Going from a 99% chance to 100% feels much bigger than going from 50% to 51%, even though both add one point.

The **Allais paradox**, posed by French economist Maurice Allais in 1953, uses that effect to catch people being inconsistent. The **Ellsberg paradox**, from Daniel Ellsberg in 1961, shows **ambiguity aversion**: people prefer a bet with known odds to one with unknown odds, even when the unknown one could be better.

On the finance side, **tail risk** is the chance of extreme outcomes far from the average. **Value at risk** marks a loss threshold, such as "95% of days are better than a $1 million loss", but says nothing about the 5% beyond it. **Black swans** are the rare, huge events living in those tails.

## How it works

Example: Allais offers two choices. In the first, A is $1 million for sure, and B is an 89% chance of $1 million, a 10% chance of $5 million and a 1% chance of nothing. Most people take A. In the second, C is an 11% chance of $1 million, and D is a 10% chance of $5 million. Most people take D. But both pairs differ in exactly the same way: an 89% slice that is the same for both options ($1 million in the first pair, nothing in the second) is removed. Expected utility theory says a shared slice shouldn't matter, so anyone who picks A should pick C. The certainty in A is what pulls people away.

**Diversification** depends on correlation. Two assets that each swing with a standard deviation of 20% give a 50-50 mix a swing of 20% if they move in perfect lockstep, but only about 14% if they are uncorrelated. The **Kelly criterion** then sizes bets for long-run growth; betting more than Kelly raises risk and actually lowers long-run growth.

## Watch out for

Value at risk is not the worst case. A bank with a 99% VaR of $10 million can still lose $100 million on a bad day; the number only says such days should be rare. Normal-curve models often make those tails look thinner than they are.

## Questions

Type: short
Q: Going from a 99% chance to certainty feels bigger than going from 50% to 51%. What is this?
A: The certainty effect
Also: certainty effect
Choices: Ambiguity aversion ; The winner's curse ; Base rate neglect
Why: People overweight outcomes that are guaranteed.

Type: short
Q: Who posed the Allais paradox, and when?
A: Maurice Allais, in 1953
Also: Allais 1953 ; Maurice Allais
Choices: Daniel Ellsberg, in 1961 ; Daniel Bernoulli, in 1738 ; John Kelly, in 1956
Why: Allais used it to challenge expected utility theory.

Type: short
Q: Most people pick a sure $1 million (A) in the first Allais choice. Which option in the second choice is consistent with that?
A: C, the 11% chance of $1 million
Also: C
Choices: D, the 10% chance of $5 million ; Neither option ; Both options equally
Why: Removing the same 89% slice from both A and B leaves C and D, so the preference should carry over.

Type: short
Q: What does the Ellsberg paradox show?
A: People prefer known odds to unknown odds
Also: ambiguity aversion
Choices: People prefer larger prizes ; People ignore probabilities ; People always choose certainty
Why: An urn with a known mix feels safer than one with an unknown mix.

Type: short
Q: Two assets each have a 20% standard deviation and are uncorrelated. Roughly what is the swing of a 50-50 mix?
A: About 14%
Also: 14% ; 14.1%
Choices: 20% ; 10% ; 40%
Why: The square root of (0.25 x 0.04 + 0.25 x 0.04) is about 0.141.

Type: short
Q: A bank's one-day 99% VaR is $10 million. What can it lose on a very bad day?
A: More than $10 million, with no stated limit
Also: much more than $10 million
Choices: At most $10 million ; Exactly $10 million ; At most $11 million
Why: VaR is a threshold for normal days, not a cap on the worst day.

Type: short
Q: What happens to long-run growth if you bet more than the Kelly fraction?
A: It falls while risk rises
Also: it goes down
Choices: It rises without limit ; It stays the same ; It doubles
Why: Overbetting makes big losses so damaging that they outweigh the extra gains.

Type: explain
Q: Why do many people choose A and D in the Allais paradox, even though it breaks expected utility theory?
Model: Option A offers certainty, and people value a guaranteed $1 million far more than a 99% chance of something better. In the second pair nothing is certain, so people simply compare the 10% and 11% chances and go for the bigger prize. Expected utility says the shared 89% slice shouldn't matter, but the certainty effect makes it matter.
Why: The paradox shows how strongly certainty bends choices.
