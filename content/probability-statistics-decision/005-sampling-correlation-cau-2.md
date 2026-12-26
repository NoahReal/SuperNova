---
id: sampling-correlation-cau-2
title: Margins of error, confidence intervals and p-hacking
unit: sampling-correlation-cau
visuals: cmap:Margin of error ; Confidence interval ; p-value ; Statistical significance ; Multiple comparisons ; p-hacking ; Correlation vs causation ; Confounding | links
builds_on: sampling-correlation-cau-1
sources: Margin of error, Wikipedia => https://en.wikipedia.org/wiki/Margin_of_error ;; Confidence interval, Wikipedia => https://en.wikipedia.org/wiki/Confidence_interval ;; Multiple comparisons problem, Wikipedia => https://en.wikipedia.org/wiki/Multiple_comparisons_problem ;; Data dredging, Wikipedia => https://en.wikipedia.org/wiki/Data_dredging
---

## Why it matters

In this lesson: margin of error, confidence intervals, p-values, statistical significance, multiple comparisons, p-hacking, correlation versus causation and confounding.

Canadian poll reports end with a line like "accurate to within 3.1 percentage points, 19 times out of 20." Science news says a result is "significant." These phrases have exact meanings, and knowing them tells you when to trust a headline and when to shrug.

## The basic idea

A sample never matches the population exactly. The **margin of error** gives the range within which the true value probably lies, because of random sampling alone. A **95 percent confidence interval** is the estimate plus or minus that margin. The "95 percent" describes the method: if you repeated the poll many times, about 95 percent of the intervals would contain the true value. That is what "19 times out of 20" means.

A **p-value** is the chance of seeing data at least this extreme if there were no real effect. Results with p below 0.05 are usually called **statistically significant**. Significant does not mean big or important. With a huge sample, a tiny, useless difference can be significant.

Test enough things and something will look significant by luck. That is the **multiple comparisons** problem. **P-hacking** is doing it on purpose or carelessly: trying many analyses and reporting only the one that "worked." Remember too that a correlation may come from a **confounder**, a third factor that drives both variables.

## How it works

Example: A poll asks 1,000 Canadians a yes-or-no question. The margin of error at 95 percent confidence is about 1.96 × √(0.5 × 0.5 ÷ 1,000) = 1.96 × 0.0158 ≈ 0.031, or 3.1 percentage points. If 52 percent say yes, the interval runs from 48.9 to 55.1 percent, so the poll cannot tell you whether a majority really agrees. To cut the margin in half, to about 1.55 points, you need four times the sample, 4,000 people, because the margin shrinks with the square root of the sample size.

Now multiple comparisons. If you run 20 independent tests at the 5 percent level and nothing is real, the chance of at least one false "discovery" is 1 − 0.95²⁰ ≈ 0.64, about two in three.

## Watch out for

The margin of error covers only random sampling error. It says nothing about a badly worded question, people who refuse to answer, or a sample drawn from the wrong lists. A poll can be precise and still wrong.

## Questions

Type: short
Q: What does "19 times out of 20" mean in a Canadian poll report?
A: 95 percent confidence
Also: 95% confidence ; a 95 percent confidence level
Choices: 19 people out of 20 agreed ; A 5 percent margin of error ; The poll was repeated 20 times
Why: About 19 of every 20 intervals built this way would contain the true value.

Type: short
Q: About what is the margin of error for a poll of 1,000 people?
A: About 3.1 percentage points
Also: 3.1 points ; about 3 points ; 3.1%
Choices: About 1 point ; About 10 points ; About 0.3 points
Why: 1.96 × √(0.25 ÷ 1,000) ≈ 0.031.

Type: short
Q: How many people would you need to halve a poll's margin of error from 1,000?
A: 4,000
Also: four times as many ; 4000
Choices: 2,000 ; 1,500 ; 10,000
Why: The margin shrinks with the square root of sample size, and √4 = 2.

Type: short
Q: What does statistical significance NOT tell you?
A: How big or important the effect is
Also: the size of the effect ; practical importance
Choices: Whether the data are surprising under no effect ; Whether p is below 0.05 ; Whether a test was run
Why: Large samples can make tiny effects significant.

Type: short
Q: If you run 20 tests at the 5 percent level and no effect is real, about how likely is at least one false positive?
A: About 64 percent
Also: 64% ; about two in three
Choices: About 5 percent ; About 20 percent ; About 100 percent
Why: 1 − 0.95²⁰ ≈ 0.64.

Type: short
Q: What is it called to try many analyses and report only the one that comes out significant?
A: P-hacking
Also: p hacking ; data dredging
Choices: Preregistration ; Replication ; Random sampling
Why: Flexible choices inflate false positives; preregistering the plan prevents it.

Type: short
Q: What is a confounding variable?
A: A third factor that affects both the supposed cause and the effect
Also: a third factor driving both ; a hidden common cause
Choices: The variable you randomly assign ; An error in measuring the outcome ; The sample size
Why: Confounders create associations that are not causal.
