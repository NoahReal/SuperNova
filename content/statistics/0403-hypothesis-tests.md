---
id: hypothesis-tests
title: Hypothesis tests and p-values
unit: inference
visuals: cmap:Null hypothesis ; p-value ; Statistical significance ; Type I and II errors ; Effect size
builds_on: margin-of-error
---

## Why it matters

Medical trials, psychology experiments and A/B tests on websites all ask: is this result real, or could it be chance? Hypothesis testing is the standard method, and p-values its most misunderstood number.

## The basic idea

A test starts with a null hypothesis: there is no effect, such as the new drug works no better than a placebo. You then ask how surprising your data would be if the null hypothesis were true.

The p-value is the probability of getting results at least as extreme as yours if the null hypothesis were true. By convention, p < 0.05 is called statistically significant.

## How it works

Two errors are possible. A Type I error, a false positive, finds an effect that is not there; with a 0.05 cut-off, about 1 in 20 tests of true nulls will do this by chance. A Type II error, a false negative, misses a real effect, often because the sample was too small.

Significance is not importance. With a huge sample, a tiny, useless effect can be highly significant. Always look at the effect size: how big is the difference, in real units?

## A closer look

A p-value of 0.03 does not mean there is a 3 percent chance the result is a fluke or a 97 percent chance the drug works. It means: if the drug did nothing, results this strong would turn up about 3 percent of the time. In 2016 the American Statistical Association issued a formal statement warning against exactly these misreadings.

## Watch out for

Not significant does not prove no effect; it may just mean the study was too small to detect it.
## Questions

Type: recall
Q: What is the null hypothesis in a trial of a new drug?
A: That the drug has no effect compared with the placebo or existing treatment.
Why: The test asks how surprising the data are under it.

Type: short
Q: A study finds p = 0.03. Does that mean there is a 97 percent chance the effect is real?
A: No; it means results this extreme would occur about 3 percent of the time if there were no effect.
Also: no
Why: A common misreading.

Type: recall
Q: What is a Type I error?
A: A false positive: concluding there is an effect when there is none.
Why: Type II is a false negative.

Type: recall
Q: Why can a statistically significant result be unimportant?
A: With a large sample, a tiny effect can be significant; the effect size may be too small to matter.
Why: Check effect size.

Type: explain
Q: In two to four sentences of your own, explain hypothesis tests and p-values, with one specific example.
Model: A test starts with a null hypothesis: there is no effect, such as the new drug works no better than a placebo. You then ask how surprising your data would be if the null hypothesis were true.
