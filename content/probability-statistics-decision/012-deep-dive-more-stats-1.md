---
id: deep-dive-more-stats-1
title: Outliers, sample size, hypothesis tests and effect size
unit: deep-dive-more-stats
visuals: photo:Outlier | links
sources: Randomized controlled trial, Wikipedia => https://en.wikipedia.org/wiki/Randomized_controlled_trial ;; Effect size, Wikipedia => https://en.wikipedia.org/wiki/Effect_size ;; Outlier, Wikipedia => https://en.wikipedia.org/wiki/Outlier ;; Null hypothesis, Wikipedia => https://en.wikipedia.org/wiki/Null_hypothesis
---

## Why it matters

In this lesson: sampling bias, Bayes in practice, outliers, variance, sample size, hypothesis testing, multiple comparisons and effect size.

A study can be "significant" and still not matter to you, or fail to find an effect that is real. These ideas let you ask the follow-up questions that separate a solid finding from a headline.

## The basic idea

Start with the data. **Sampling bias** means the sample does not represent the population, and a bigger biased sample is still biased. **Outliers**, values far from the rest, pull the mean but barely move the median, so it is good practice to report both. **Variance** is the average squared distance from the mean; it measures spread. A larger **sample size** reduces random error, though not bias.

Then the test. A **hypothesis test** starts from a null hypothesis, usually "no effect," and asks whether the data are surprising enough to reject it. Failing to reject the null does not prove it true; it means the evidence was not strong enough. Absence of evidence is not evidence of absence. If you run many tests, some will look significant by chance, the **multiple comparisons** problem, so careful researchers raise the bar, for example by dividing 0.05 by the number of tests.

Finally, **effect size** tells you how big a difference is, which a p-value cannot. And apply **Bayes in practice**: a surprising positive result on a rare condition is often a false alarm, because the base rate is low.

## How it works

A result can be extremely significant and still small in absolute terms.

Example: The Physicians' Health Study in the United States gave about 22,000 male doctors either aspirin or a placebo every other day. In 1988 it was stopped early because the result was so clear. About 104 of roughly 11,000 aspirin takers had heart attacks, compared with about 189 of roughly 11,000 on placebo. That is about 0.94 percent versus 1.71 percent. The relative reduction was large, about 44 percent, and the p-value was tiny. But the absolute difference was 1.71 − 0.94 = 0.77 percentage points, so roughly 130 people had to take aspirin for about five years to prevent one heart attack. Both numbers are true; they answer different questions.

## Watch out for

"Not statistically significant" does not mean "no effect." A small study may simply lack the power to detect a real effect. Look at the confidence interval: if it runs from a big benefit to a small harm, the honest conclusion is "we don't know yet."

## Questions

Type: short
Q: An outlier is added to a data set. Which summary moves more, the mean or the median?
A: The mean
Choices: The median ; Neither moves ; Both move equally
Why: The mean uses every value's size; the median depends only on the middle position.

Type: short
Q: What does failing to reject the null hypothesis mean?
A: The evidence was not strong enough
Also: insufficient evidence ; not enough evidence
Choices: The null is proven true ; The effect is large ; The study was biased
Why: Absence of evidence is not evidence of absence.

Type: short
Q: What does increasing the sample size fix?
A: Random error
Also: sampling error ; random variation
Choices: Sampling bias ; Badly worded questions ; Confounding in observational data
Why: More data averages out chance, but a biased method stays biased.

Type: short
Q: If you run 10 tests, what threshold does the Bonferroni correction use instead of 0.05?
A: 0.005
Also: 0.05/10
Choices: 0.5 ; 0.05 ; 0.0005
Why: Dividing 0.05 by the number of tests keeps the overall false-positive risk near 5 percent.

Type: short
Q: In the Physicians' Health Study, what was the absolute difference in heart-attack rates?
A: About 0.77 percentage points
Also: 0.77 points ; about 0.8 percentage points
Choices: About 44 percentage points ; About 7.7 percentage points ; About 0.077 percentage points
Why: 1.71 percent minus 0.94 percent is 0.77 points, even though the relative drop was about 44 percent.

Type: short
Q: What does effect size tell you that a p-value does not?
A: How big the effect is
Also: the size of the effect ; magnitude
Choices: Whether the result is surprising ; Whether the sample was random ; How many tests were run
Why: Large samples can make tiny effects significant, so size must be reported separately.

Type: explain
Q: Why can a very large study find a "highly significant" effect that hardly matters in practice?
Model: With a huge sample, even a tiny difference is unlikely to be due to chance, so the p-value becomes very small. But the p-value only measures how surprising the data are, not how big the difference is. You need the effect size, ideally in absolute terms, to judge whether it is worth acting on.
Why: Significance answers "is it real?" while effect size answers "does it matter?"
