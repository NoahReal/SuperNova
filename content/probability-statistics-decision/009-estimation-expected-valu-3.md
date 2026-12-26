---
id: estimation-expected-valu-3
title: Variance, fat tails, the Kelly bet and overfitting
unit: estimation-expected-valu
visuals: cmap:Variance and risk ; Fat tails ; Kelly criterion ; Overfitting ; Bias-variance trade-off | links
builds_on: estimation-expected-valu-2
sources: Black Monday (1987), Wikipedia => https://en.wikipedia.org/wiki/Black_Monday_(1987) ;; Fat-tailed distribution, Wikipedia => https://en.wikipedia.org/wiki/Fat-tailed_distribution ;; Kelly criterion, Wikipedia => https://en.wikipedia.org/wiki/Kelly_criterion ;; Bias–variance tradeoff, Wikipedia => https://en.wikipedia.org/wiki/Bias%E2%80%93variance_tradeoff
---

## Why it matters

In this lesson: variance and risk, fat tails, the Kelly criterion, overfitting and the bias-variance trade-off.

Investors, insurers and data scientists all fight the same enemy: outcomes that swing more than expected. These ideas explain why markets crash more often than textbooks predict, why sensible bettors never go all in, and why a model that fits the past perfectly can fail tomorrow.

## The basic idea

**Variance** is the average squared distance of outcomes from the mean; its square root is the standard deviation. In finance, higher variance means less predictable returns, so investors usually treat it as a measure of risk.

Many models assume a bell curve, where huge moves are almost impossible. Real data often have **fat tails**: extreme events happen far more often than the bell curve predicts. Stock market crashes, pandemics and floods all live in the tails.

The **Kelly criterion** says how much of your money to bet when you have an edge. For a bet paying b to 1 that you win with probability p, bet the fraction p − (1 − p) ÷ b. Bet more and you risk ruin; bet less and you grow slowly. Because you rarely know p exactly, many professionals bet half of Kelly.

In modelling, **overfitting** means a model learns the noise in its training data, not the pattern, so it does badly on new data. The **bias-variance trade-off** describes the balance: a very simple model is biased (it misses real patterns), while a very complex one has high variance (it changes wildly with each new sample). The best model sits in between.

## How it works

Example: On October 19, 1987, Black Monday, the Dow Jones Industrial Average fell about 22.6 percent in a single day. The index's daily moves at the time had a standard deviation of roughly 1 percent. Under a normal model, 22.6 ÷ 1 is a move of more than 20 standard deviations, an event so unlikely it should not happen once in the life of the universe. Yet it happened, along with other huge drops in 1929, 2008 and March 2020. The lesson is not that the market broke the rules of probability. It is that the bell curve was the wrong model for the tails.

## Watch out for

A strategy can have a positive expected value and still wipe you out. If you bet everything on a 60 percent coin flip at even money, you will eventually lose a flip and lose it all. Kelly would have you bet 0.6 − 0.4 ÷ 1 = 20 percent, which survives losing streaks.

## Questions

Type: short
Q: In finance, what does higher variance in returns usually signal?
A: Higher risk
Also: more risk ; less predictable returns
Choices: Higher guaranteed profit ; Lower risk ; A lower average return
Why: Returns that swing widely are harder to predict.

Type: short
Q: What is a fat-tailed distribution?
A: One where extreme events are more likely than a bell curve predicts
Also: extreme events are more common than normal
Choices: One with no extreme values ; One that is perfectly symmetric ; One with a very small variance
Why: Crashes and disasters happen more often than a normal model allows.

Type: short
Q: About how much did the Dow fall on Black Monday in 1987?
A: About 22.6 percent
Also: 22.6% ; about 23 percent ; 22.6 percent
Choices: About 2 percent ; About 50 percent ; About 8 percent
Why: It remains the largest one-day percentage drop in the Dow's history.

Type: short
Q: A bet pays 1 to 1 and you win with probability 0.55. What fraction does Kelly suggest?
A: 10 percent
Also: 10% ; 0.1
Choices: 55 percent ; 45 percent ; 1 percent
Why: 0.55 − 0.45 ÷ 1 = 0.10.

Type: short
Q: Why do many professionals bet only half of the Kelly amount?
A: Because they are unsure of their true edge
Also: uncertainty about the probability ; their edge is uncertain
Choices: Because Kelly always loses money ; Because casinos require it ; Because half Kelly grows faster
Why: Overestimating your edge with full Kelly can lead to heavy losses.

Type: short
Q: What is overfitting?
A: A model learning noise instead of the real pattern
Also: fitting noise ; memorizing the training data
Choices: A model that is too simple ; Using too much data ; Testing on new data
Why: An overfit model looks great on old data and fails on new data.

Type: short
Q: A very simple model that misses real patterns has high what?
A: Bias
Choices: Variance ; Noise ; Power
Why: Simple models are stable but systematically off; complex ones have high variance.
