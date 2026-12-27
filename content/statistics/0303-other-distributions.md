---
id: other-distributions
title: Binomial, Poisson and skewed distributions
unit: distributions
visuals: photo:Poisson distribution | cmap:Binomial distribution ; Poisson distribution ; Skewed data ; Long tails ; Outliers
photo_from: probability-statistics-decision/deep-dive-more-stats-2
builds_on: z-scores
sources: Binomial distribution, Wikipedia => https://en.wikipedia.org/wiki/Binomial_distribution ;; Poisson distribution, Wikipedia => https://en.wikipedia.org/wiki/Poisson_distribution ;; Ladislaus Bortkiewicz, Wikipedia => https://en.wikipedia.org/wiki/Ladislaus_Bortkiewicz
---

## Why it matters

In this lesson: the binomial distribution, the Poisson distribution, skewed and long-tailed data, and why outliers can be real.

Not all randomness looks like a bell curve. Counting successes, counting rare events and measuring wealth each produce their own typical shape. Recognising the shape tells you which questions you can answer, and which averages you can trust.

## The basic idea

The **binomial distribution** counts successes in a fixed number of independent tries, each with the same chance of success. The number of heads in 10 flips, or defective parts in a batch of 50, are binomial. With n tries and chance p, the mean is n x p. Fifty parts with a 2 percent defect rate give an expected 50 x 0.02 = 1 defect per batch. The chance of exactly 5 heads in 10 fair flips is only about 0.25, even though 5 is the single most likely result.

The **Poisson distribution** counts how many times a rare event happens in a fixed stretch of time or space, when events occur independently at a steady average rate. Calls to a help line per hour, goals per soccer match and typos per page all fit. It needs only one number, the average rate.

## How it works

Once you know the rate, Poisson tells you how often unusual counts should occur. If a call centre averages 4 calls a minute, Poisson says it will get 8 or more in a minute about 5 percent of the time, which helps managers decide how many staff to schedule. Soccer scores fit a Poisson pattern well enough that bookmakers use it to price bets.

Example: In 1898 the Russian-born statistician Ladislaus Bortkiewicz published a famous data set: soldiers in the Prussian cavalry killed by horse kicks. Over 20 years in 10 army corps (200 "corps-years") there were 122 deaths, an average of 0.61 per corps per year. The Poisson formula with that rate predicts about 108.7 corps-years with no deaths, 66.3 with one, 20.2 with two and 4.1 with three. The records showed 109, 65, 22 and 3. Rare, independent events, even grim ones, follow the pattern closely. The same maths now describes radioactive decay and website traffic.

**Skewed** distributions have a long tail on one side. Wealth is extremely right-skewed: a tiny share of people hold a large share of it. In long-tailed data, one extreme value can dominate the total and make the mean almost useless as a summary.

## Watch out for

In a long-tailed distribution, a huge value may be a normal part of the data, not a mistake. Deleting it as an "outlier" can hide the most important feature. One blockbuster film, one giant earthquake or one billionaire is exactly what these distributions produce.

## Questions

Type: short
Q: Which distribution counts successes in a fixed number of independent tries?
A: The binomial distribution
Also: binomial
Choices: The Poisson distribution ; The normal distribution ; The uniform distribution
Why: Fixed n, same chance p each time: binomial.

Type: short
Q: A batch of 50 parts has a 2 percent defect rate per part. How many defects do you expect per batch?
A: 1
Also: one
Choices: 2 ; 25 ; 0.02
Why: The binomial mean is n x p = 50 x 0.02 = 1.

Type: short
Q: Which distribution fits the number of calls a help line gets per hour?
A: The Poisson distribution
Also: Poisson
Choices: The binomial distribution ; The normal distribution ; A uniform distribution
Why: Calls are independent events arriving at a steady average rate.

Type: short
Q: What single number do you need to describe a Poisson distribution?
A: The average rate
Also: the mean ; lambda
Choices: The standard deviation ; The number of tries ; The maximum value
Why: The whole shape follows from the average number of events per interval.

Type: short
Q: What did Bortkiewicz's famous 1898 data set count?
A: Prussian cavalry soldiers killed by horse kicks
Also: deaths by horse kicks ; horse-kick deaths
Choices: Coin flips in a casino ; Births in Berlin hospitals ; Typos in newspapers
Why: The deaths were rare and independent, so they fitted the Poisson formula closely.

Type: short
Q: In Bortkiewicz's data, what was the average number of horse-kick deaths per corps per year?
A: 0.61
Also: about 0.6
Choices: 1.22 ; 6.1 ; 0.122
Why: 122 deaths over 200 corps-years gives 122 / 200 = 0.61.

Type: short
Q: Which kind of data is strongly right-skewed with a long tail?
A: Personal wealth
Also: wealth ; income
Choices: Adult heights ; Coin-flip results ; Days of the week people are born
Why: A few very large fortunes stretch the right tail far out.

Type: explain
Q: Why might deleting the largest value from a data set of film box-office earnings be a mistake?
Model: Box-office earnings are long-tailed, so a handful of blockbusters are a normal and important part of the pattern. Removing the biggest one as an outlier would understate the total and hide how much of the industry's money comes from a few hits.
Why: In long-tailed data the extremes are the story, not errors.
