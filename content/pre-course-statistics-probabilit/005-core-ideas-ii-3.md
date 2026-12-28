---
id: core-ideas-ii-3
title: Standard error, confidence intervals and hypothesis tests
unit: core-ideas-ii
visuals: photo:Margin of error | links
builds_on: core-ideas-ii-2
sources: 8.1 A Single Population Mean Using the Normal Distribution, OpenStax Statistics => https://openstax.org/books/statistics/pages/8-1-a-single-population-mean-using-the-normal-distribution ;; 9.2 Outcomes and the Type I and Type II Errors, OpenStax Statistics => https://openstax.org/books/statistics/pages/9-2-outcomes-and-the-type-i-and-type-ii-errors ;; 7.1 The Central Limit Theorem for Sample Means, OpenStax Statistics => https://openstax.org/books/statistics/pages/7-1-the-central-limit-theorem-for-sample-means-averages
---

## Why it matters

In this lesson: standard error, confidence intervals, margin of error, hypothesis tests, p-values, the significance level, Type I and II errors and statistical power.

Every poll, drug trial and A/B test you read about rests on these ideas. When a news story says a poll is "accurate within 3 percentage points, 19 times out of 20", it is reporting a confidence interval, and this lesson shows where that number comes from.

## The basic idea

An estimate is only useful with a measure of its uncertainty.

The **standard error** is the standard deviation of a statistic from sample to sample. For a mean it is SE = sigma / square root of n, and for a proportion it is the square root of p(1 - p) / n. Because n sits under a square root, you must quadruple the sample to halve the error.

A **confidence interval** is estimate plus or minus **margin of error**, where the margin is a critical value times the standard error (1.96 for 95%). A 95% interval comes from a method that captures the true value in about 95% of repeated samples.

## How it works

A **hypothesis test** starts with a **null hypothesis**: no effect, no difference. The **p-value** is the probability of results at least as extreme as yours if the null were true. If p is below the **significance level** alpha, often 0.05, you reject the null.

Two errors are possible. A **Type I error** rejects a true null, a false alarm; its chance is alpha. A **Type II error** fails to reject a false null, a missed effect; its chance is beta. **Power** = 1 - beta, the chance of detecting a real effect. Larger samples raise power.

Example: A national poll surveys n = 1,000 people, and support is near 50%. Start from SE = square root of p(1 - p) / n. Here p = 0.5 (given), so SE = square root of 0.25 / 1,000 = square root of 0.00025, about 0.0158. Then margin = 1.96 x 0.0158, about 0.031, or 3.1 percentage points. That is why many Canadian polls of about 1,000 people report "plus or minus 3.1 points, 19 times out of 20". To cut the margin in half, to about 1.5 points, the pollster needs about 4,000 people.

## Watch out for

A p-value is not the probability that the null hypothesis is true. It assumes the null is true and asks how surprising your data would be. A p of 0.03 means "data this extreme would happen 3% of the time if there were no effect", nothing more.

## Questions

Type: short
Q: A population has sigma = 20. What is the standard error of the mean for samples of n = 100?
A: 2
Choices: 0.2 ; 20 ; 10
Why: SE = sigma / square root of n = 20 / 10 = 2.

Type: short
Q: A survey's margin of error is 4 points with n = 500. About how many people are needed for a 2-point margin?
A: 2,000
Also: 2000 ; about 2,000
Choices: 1,000 ; 250 ; 4,000
Why: Halving the margin needs four times the sample: 4 x 500 = 2,000.

Type: short
Q: A sample mean is 72 and the margin of error is 3. What is the confidence interval?
A: 69 to 75
Also: (69, 75) ; 69-75
Choices: 72 to 75 ; 66 to 78 ; 70.5 to 73.5
Why: Estimate plus or minus margin: 72 - 3 = 69 and 72 + 3 = 75.

Type: short
Q: A test gives p = 0.02 with alpha = 0.05. What do you decide?
A: Reject the null hypothesis
Also: reject the null ; reject H0
Choices: Accept the null hypothesis ; Fail to reject the null ; Increase alpha
Why: The p-value is below alpha, so the result counts as significant.

Type: short
Q: A trial concludes a drug works when it actually does nothing. Which error is this?
A: A Type I error
Also: Type I ; false positive
Choices: A Type II error ; A sampling error ; No error
Why: Rejecting a true null hypothesis is a Type I error, a false alarm.

Type: short
Q: A study's Type II error rate is 0.2. What is its power?
A: 0.8
Also: 80% ; 80 percent
Choices: 0.2 ; 0.05 ; 0.95
Why: Power = 1 - beta = 1 - 0.2 = 0.8.

Type: explain
Q: Why does a 99% confidence interval come out wider than a 95% interval from the same data?
Model: To be more confident of catching the true value, the method needs a bigger net. The critical value rises from 1.96 to about 2.58, so the margin of error, critical value times standard error, gets larger.
Why: Higher confidence costs precision unless you collect more data.
