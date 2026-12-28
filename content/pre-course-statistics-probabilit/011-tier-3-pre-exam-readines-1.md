---
id: tier-3-pre-exam-readines-1
title: Exam readiness: tests, errors, sample size and base rates
unit: tier-3-pre-exam-readines
visuals: cmap:Hypothesis test ; Type I and II errors ; Sample size and error ; Base rate fallacy | links
sources: 9.2 Outcomes and the Type I and Type II Errors, OpenStax Statistics => https://openstax.org/books/statistics/pages/9-2-outcomes-and-the-type-i-and-type-ii-errors ;; 8.1 A Single Population Mean Using the Normal Distribution, OpenStax Statistics => https://openstax.org/books/statistics/pages/8-1-a-single-population-mean-using-the-normal-distribution ;; 6.1 The Standard Normal Distribution, OpenStax Statistics => https://openstax.org/books/statistics/pages/6-1-the-standard-normal-distribution
---

## Why it matters

In this lesson: hypothesis tests, Type I and II errors, sample size and error, and the base rate fallacy.

Interpreting a test result shows up on every statistics exam, usually as a short written answer worth easy marks if you use the right words. The same reasoning is what doctors, auditors and quality inspectors use every day.

## The basic idea

A hypothesis test asks one question: if nothing were going on, how surprising would my data be?

You state a **null hypothesis** H0 (no effect, or the claimed value is right) and an **alternative** Ha. You compute a test statistic and its **p-value**, the probability of data at least this extreme if H0 were true. If p is below alpha, you reject H0; if not, you "fail to reject" it. You never prove H0 true.

A **Type I error** is rejecting a true H0, a false positive, with probability alpha. A **Type II error** is failing to reject a false H0, a false negative. Lowering alpha cuts Type I errors but raises Type II errors, unless you increase the sample size.

## How it works

Bigger samples shrink the standard error, sigma / square root of n, which narrows intervals and raises power. Because of the square root, four times the data halves the error.

The **base rate fallacy** ignores how common something is to begin with. A positive result for a rare condition can still be probably false, because false positives from the large healthy group outnumber true positives from the small sick group.

Example: A cereal maker claims boxes hold a mean of 500 g, with sigma = 4 g. An inspector weighs n = 64 boxes and finds x-bar = 498.8 g. Start from z = (x-bar - claimed mean) / (sigma / square root of n). Standard error: 4 / square root of 64 = 4 / 8 = 0.5 (calculated). z = (498.8 - 500) / 0.5 = -1.2 / 0.5 = -2.4. For a two-sided test, p = 2 x P(Z < -2.4), about 2 x 0.0082 = 0.016. Since 0.016 is below 0.05, reject H0: the boxes appear underfilled.

## Watch out for

"Fail to reject H0" is not "accept H0". A non-significant result may simply mean the sample was too small to detect a real effect, a Type II error. On exams, write the conclusion in context: "There is not enough evidence that the mean differs from 500 g", not "the mean is 500 g".

## Questions

Type: short
Q: A test gives p = 0.08 with alpha = 0.05. What is the correct conclusion?
A: Fail to reject the null hypothesis
Also: fail to reject H0 ; do not reject the null
Choices: Accept the null hypothesis ; Reject the null hypothesis ; The null is proved true
Why: p is above alpha, so the evidence is not strong enough; that does not prove H0.

Type: short
Q: A smoke alarm goes off when there is no fire. If H0 is "no fire", which error is this?
A: A Type I error
Also: Type I ; false positive
Choices: A Type II error ; A sampling error ; No error
Why: The alarm rejected a true "no fire" hypothesis: a false alarm.

Type: short
Q: A quality test fails to detect a batch that really is defective. Which error is this?
A: A Type II error
Also: Type II ; false negative
Choices: A Type I error ; A bias error ; A rounding error
Why: A real problem went undetected: failing to reject a false H0.

Type: short
Q: sigma = 12 and n = 36. What is the standard error of the mean?
A: 2
Choices: 0.33 ; 6 ; 12
Why: SE = 12 / square root of 36 = 12 / 6 = 2.

Type: short
Q: The standard error is 3 with n = 100. What will it be with n = 400?
A: 1.5
Choices: 0.75 ; 3 ; 6
Why: Four times the sample halves the standard error: 3 / 2 = 1.5.

Type: short
Q: Which mistake ignores how common a condition is in the population?
A: The base rate fallacy
Also: base rate neglect
Choices: The gambler's fallacy ; Extrapolation ; Simpson's paradox
Why: Low prevalence means most positives can be false even with a good test.

Type: explain
Q: Why does lowering alpha from 0.05 to 0.01 make a Type II error more likely?
Model: A smaller alpha demands stronger evidence before rejecting H0. That protects against false alarms, but some real effects will no longer clear the higher bar, so more of them go undetected. Only a larger sample can cut both errors at once.
Why: For a fixed sample size, the two error rates trade off.
