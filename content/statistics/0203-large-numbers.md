---
id: large-numbers
title: The law of large numbers and the gambler's fallacy
unit: probability
visuals: photo:Law of large numbers | cmap:Law of large numbers ; Gambler's fallacy ; Regression to the mean ; Streaks ; Small samples
photo_from: probability-statistics-decision/base-rates-bayes-3
builds_on: expected-value
sources: Law of large numbers, Wikipedia => https://en.wikipedia.org/wiki/Law_of_large_numbers ;; Gambler's fallacy, Wikipedia => https://en.wikipedia.org/wiki/Gambler%27s_fallacy ;; Regression toward the mean, Wikipedia => https://en.wikipedia.org/wiki/Regression_toward_the_mean
---

## Why it matters

In this lesson: the law of large numbers, the gambler's fallacy, small samples and regression to the mean.

Coins and dice have no memory, but people act as if they do. Knowing what the law of large numbers promises, and what it does not, saves money at the casino and stops you drawing big conclusions from a handful of cases.

## The basic idea

The **law of large numbers** says that as you repeat a random experiment more and more times, the proportion of each outcome settles closer and closer to its true probability. Flip a fair coin 10 times and 7 heads is quite ordinary. Flip it 10,000 times and you will almost certainly land within about one percentage point of 50 percent heads.

The **gambler's fallacy** is the belief that past results change the odds of future independent events. After five reds in a row on a roulette wheel, black is not "due". The wheel does not know what it did last spin.

## How it works

The law works by dilution, not correction. Nothing pushes the results back toward the average; early streaks simply become a tiny share of a growing total. Say you start with 7 heads in 10 flips (70 percent). If the next 990 flips are exactly half heads, you have 7 + 495 = 502 heads in 1,000, or 50.2 percent. The extra two heads never went away; they just stopped mattering.

Small samples swing wildly for the same reason. In the United States, the counties with the very highest rates of kidney cancer tend to be small and rural, and so do the counties with the very lowest rates. Small populations produce extreme rates by chance in both directions.

**Regression to the mean** follows from this. An extreme result usually includes some luck, and luck does not repeat on demand, so the next result tends to be more ordinary. A student who scores far above their usual level on one test will probably score closer to their usual level on the next.

Example: On August 18, 1913, at the Monte Carlo Casino, a roulette wheel landed on black 26 times in a row. Gamblers lost millions of francs betting on red, convinced it was overdue. On a single-zero wheel the chance of black on one spin is 18/37, so 26 blacks in a row has a probability of (18/37)^26, about 1 in 137 million. That is very rare, but with thousands of wheels spinning for over a century, rare streaks happen somewhere. And on spin 27, the chance of red was still just 18/37.

## Watch out for

Regression to the mean fools people into seeing causes. The "Sports Illustrated cover jinx", where athletes slump after appearing on the cover, is mostly this effect: they made the cover after an unusually good run, and an ordinary stretch followed.

## Questions

Type: short
Q: What does the law of large numbers say?
A: With many repetitions, the proportion of outcomes gets closer to the true probability
Also: results approach the true probability
Choices: Streaks always even out within a few trials ; Rare events never happen in large samples ; Each trial gets more predictable
Why: The share settles down as the number of trials grows.

Type: short
Q: A roulette wheel has landed on red five times in a row. What is the chance of black on the next spin?
A: The same as always
Also: unchanged ; 18/37 on a single-zero wheel
Choices: Higher, because black is due ; Lower, because red is on a streak ; Exactly 50 percent
Why: Spins are independent; believing otherwise is the gambler's fallacy.

Type: short
Q: You get 7 heads in 10 flips, then exactly 495 heads in the next 990. What share of all 1,000 flips were heads?
A: 50.2 percent
Also: 502 out of 1,000 ; 0.502
Choices: 50.0 percent ; 70.0 percent ; 49.8 percent
Why: 7 + 495 = 502; the early surplus was diluted, not cancelled.

Type: short
Q: Why do the highest and lowest disease rates often both turn up in small counties?
A: Small populations produce extreme rates by chance
Also: small samples vary more
Choices: Small counties have worse hospitals ; Rural air causes illness ; Large counties hide their data
Why: A few cases more or less shift a small county's rate a lot.

Type: short
Q: How many times in a row did black come up at Monte Carlo in 1913?
A: 26
Also: twenty-six
Choices: 13 ; 17 ; 40
Why: The run on August 18, 1913, cost gamblers betting on red heavily.

Type: short
Q: A team has a record-breaking season, then an average one. What is the likeliest explanation?
A: Regression to the mean
Also: regression toward the mean ; luck evened out
Choices: The gambler's fallacy ; The law of small numbers in reverse ; A curse on champions
Why: Extreme seasons usually include good luck that does not repeat.

Type: short
Q: Why do athletes often slump after appearing on a magazine cover?
A: They made the cover after an unusually good run, and ordinary results followed
Also: regression to the mean
Choices: The cover makes them overconfident ; Magazines pick injured players ; Opponents study the cover photo
Why: Selecting on an extreme performance sets up the drop by itself.
