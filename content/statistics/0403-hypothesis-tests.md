---
id: hypothesis-tests
title: Hypothesis tests and p-values
unit: inference
visuals: cmap:Null hypothesis ; p-value ; Statistical significance ; Type I and II errors ; Effect size
builds_on: margin-of-error
sources: Statistical hypothesis testing, Wikipedia => https://en.wikipedia.org/wiki/Statistical_hypothesis_testing ;; Lady tasting tea, Wikipedia => https://en.wikipedia.org/wiki/Lady_tasting_tea ;; p-value, Wikipedia => https://en.wikipedia.org/wiki/P-value
---

## Why it matters

In this lesson: the null hypothesis, the p-value, statistical significance, Type I and Type II errors, and effect size.

Drug trials, psychology experiments and website A/B tests all face the same question: is this result real, or could it be chance? Hypothesis testing is the standard way to answer, and the p-value is probably the most misunderstood number in science.

## The basic idea

A test starts with a **null hypothesis**: the boring claim that there is no effect. The new drug works no better than a placebo; the new button gets no more clicks. You then ask how surprising your data would be if the null hypothesis were true.

The **p-value** is the probability of getting results at least as extreme as yours if the null hypothesis were true. A small p-value means your data would be unusual in a world with no effect. By convention, p < 0.05 is called **statistically significant**, though the 0.05 cut-off is a habit, not a law of nature.

## How it works

Example: In the 1920s the statistician Ronald Fisher met a colleague, Muriel Bristol, who said she could taste whether milk had been poured into the cup before or after the tea. In his 1935 book The Design of Experiments, Fisher set out the test: 8 cups, 4 of each kind, in random order, and she must pick the 4 milk-first cups. The null hypothesis is that she is guessing. There are 70 ways to choose 4 cups from 8, and only one is fully correct, so a guesser gets all 4 right with probability 1/70, about 0.014. If she names all 4, the p-value is 0.014, below 0.05, and you reject the idea that she was guessing. By most accounts she did get them all right.

Two kinds of error are possible. A **Type I error** is a false positive: you declare an effect that is not there. With a 0.05 cut-off, about 1 in 20 tests of a true null hypothesis will do this by chance. A **Type II error** is a false negative: you miss a real effect, often because the sample was too small.

Significance is not importance. With a huge sample, a tiny, useless effect can be highly significant. Always ask for the **effect size**: how big is the difference, in real units? A diet that lowers weight by 200 grams after a year can be "significant" in a study of 50,000 people.

## Watch out for

A p-value of 0.03 does not mean there is a 3 percent chance the result is a fluke, or a 97 percent chance the drug works. It means that if the drug did nothing, results this strong would turn up about 3 percent of the time. In 2016 the American Statistical Association published a formal statement warning against exactly these misreadings. And "not significant" does not prove there is no effect; the study may just have been too small to see it.

## Questions

Type: short
Q: What does the null hypothesis usually claim?
A: That there is no effect
Also: no effect ; no difference
Choices: That the effect is large ; That the study is biased ; That the sample is random
Why: The test asks how surprising the data would be if nothing were going on.

Type: short
Q: What is a p-value?
A: The chance of results at least this extreme if the null hypothesis were true
Also: probability of data this extreme under the null
Choices: The chance the null hypothesis is true ; The chance the result is important ; The size of the effect
Why: It is calculated assuming no effect, so it cannot be the chance of no effect.

Type: short
Q: In Fisher's tea test with 8 cups, what is the chance a guesser picks all 4 milk-first cups?
A: 1/70
Also: about 0.014 ; 1 in 70
Choices: 1/16 ; 1/8 ; 1/2
Why: There are 70 ways to choose 4 cups from 8, and only one is right.

Type: short
Q: What is a Type I error?
A: A false positive: finding an effect that is not there
Also: false positive
Choices: A false negative ; A typing mistake in the data ; Using the wrong sample size
Why: Rejecting a true null hypothesis is a false alarm.

Type: short
Q: A study is too small and misses a drug's real benefit. What kind of error is that?
A: A Type II error
Also: Type II ; false negative
Choices: A Type I error ; A sampling bias ; A rounding error
Why: Missing a real effect is a false negative.

Type: short
Q: With a 0.05 cut-off, about how many of 20 tests of true null hypotheses will look significant by chance?
A: About 1
Also: one
Choices: About 5 ; None ; About 10
Why: 20 x 0.05 = 1 false positive expected.

Type: short
Q: Which organisation issued a formal statement on p-values in 2016?
A: The American Statistical Association
Also: ASA ; American Statistical Association
Choices: The World Health Organization ; The Royal Society ; Statistics Canada
Why: It warned that p-values do not measure the probability that a hypothesis is true.

Type: explain
Q: A study of 50,000 people finds a diet lowers weight by 200 grams with p = 0.001. Why might that not matter?
Model: The tiny p-value only says the effect is unlikely to be pure chance, and a huge sample can detect very small effects. The effect size, 200 grams over a year, is too small to make any practical difference to anyone's health.
Why: Statistical significance and practical importance are different questions.
