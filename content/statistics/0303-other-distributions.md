---
id: other-distributions
title: Binomial, Poisson and skewed distributions
unit: distributions
visuals: photo:Poisson distribution | cmap:Binomial distribution ; Poisson distribution ; Skewed data ; Long tails ; Outliers
photo_from: probability-statistics-decision/deep-dive-more-stats-2
builds_on: z-scores
---

## Why it matters

Not all randomness looks like a bell. Counting successes, counting rare events and measuring wealth each produce characteristic shapes worth recognising.

## The basic idea

The binomial distribution counts successes in a fixed number of independent tries with the same chance each time, such as the number of heads in 10 flips or the number of defective items in a batch of 50. Its mean is n × p.

The Poisson distribution counts how many times a rare event happens in a fixed interval when events occur independently at a steady average rate: calls to a help line per hour, goals per football match, typos per page.

## How it works

If a call centre averages 4 calls a minute, Poisson tells you how often to expect 8 or more, which is how staffing levels are set. Football scores fit a Poisson pattern well, which bookmakers use to price bets.

Skewed distributions have a long tail on one side. Wealth is extremely right-skewed: a small number of people hold a large share. In such data, averages are misleading and single extreme values can dominate.

## A closer look

One of the first uses of the Poisson distribution, by Ladislaus Bortkiewicz in 1898, was the number of Prussian cavalry soldiers killed by horse kicks per corps per year: rare, independent events that fitted the formula closely. It is now used for everything from radioactive decay to website traffic.

## Watch out for

An outlier in a long-tailed distribution may be a normal part of it, not an error; deleting it can hide the most important feature.
## Questions

Type: short
Q: A basketball player makes 80 percent of free throws. How many would you expect her to make out of 20?
A: 16.
Also: 16
Why: Binomial mean = n × p = 20 × 0.8.

Type: recall
Q: What kind of situation does the Poisson distribution describe?
A: Counts of rare, independent events in a fixed interval at a steady average rate.
Why: Calls per hour, goals per match.

Type: recall
Q: Why are averages misleading for wealth data?
A: Wealth is heavily right-skewed, so a few extreme values pull the mean far above the typical person.
Why: Use medians.

Type: recall
Q: What does a binomial distribution count?
A: The number of successes in a fixed number of independent tries with the same probability.
Why: Heads in 10 flips.

Type: explain
Q: In two to four sentences of your own, explain binomial, Poisson and skewed distributions, with one specific example.
Model: The binomial distribution counts successes in a fixed number of independent tries with the same chance each time, such as the number of heads in 10 flips or the number of defective items in a batch of 50. Its mean is n × p.
