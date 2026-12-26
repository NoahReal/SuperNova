---
id: core-ideas-ii-2
title: Regression slopes, extrapolation and why random design matters
unit: core-ideas-ii
visuals: photo:Linear regression | links
builds_on: core-ideas-ii-1
photo_from: pre-course-statistics-probabilit/core-ideas-ii-2
sources: Momentous sprint at the 2156 Olympics?, Nature => https://www.nature.com/articles/431525a ;; Extrapolation, Wikipedia => https://en.wikipedia.org/wiki/Extrapolation ;; Sampling distribution, Wikipedia => https://en.wikipedia.org/wiki/Sampling_distribution ;; Random assignment, Wikipedia => https://en.wikipedia.org/wiki/Random_assignment
---

## Why it matters

In this lesson: correlation versus causation, the regression slope, extrapolation, sampling bias, random sampling, random assignment, sampling distributions and the central limit theorem.

Managers forecast sales with regression lines, and governments project costs decades ahead. Used well, these tools are powerful. Used carelessly, they produce confident nonsense. This lesson is about knowing which is which.

## The basic idea

The **slope** of a simple regression line is the predicted change in y for each one-unit increase in x. If y = 20 + 3x relates advertising (in $1,000s) to sales (in $1,000s), each extra $1,000 of ads goes with about $3,000 more sales. But a slope from observational data shows association, not cause. A hidden third variable, or causation running the other way, can produce the same line.

**Extrapolation** means using the line outside the range of x values you observed. Inside that range the pattern is supported by data; outside it, the pattern may bend or break.

Two kinds of randomness do two different jobs. **Random sampling**, where every member has a known chance of selection, makes the sample represent the population and lets you measure chance error; it supports generalizing. **Random assignment**, where chance decides who gets a treatment, balances other factors across groups; it supports cause-and-effect claims. **Sampling bias** is any method that systematically over- or under-represents part of the population.

A **sampling distribution** is the distribution of a statistic, such as the sample mean, over all possible samples of the same size. The **central limit theorem** says that for large enough samples, it is approximately normal, whatever the population looks like.

## How it works

Example: In 2004 a team led by Andrew Tatem published a short paper in Nature fitting straight lines to Olympic 100-metre winning times since 1900. Women's times had been falling faster than men's. Extending both lines forward, they found the lines would cross at the 2156 Olympics, when the women's winner would run faster than the men's, at around 8.1 seconds. The authors flagged the obvious problem: by the same lines, winning times would eventually reach zero and then go negative, which is impossible. Human speed has physical limits, so the lines must flatten. The paper became a famous lesson in how a good fit inside the data says nothing about centuries beyond it.

## Watch out for

Random sampling and random assignment are easy to confuse on exams. A study that randomly samples adults but lets them choose whether to exercise can generalize to all adults, but cannot prove exercise causes anything. A study that randomly assigns volunteers to exercise or not can show cause, but only for people like the volunteers.

## Questions

Type: short
Q: In y = 20 + 3x, what does the 3 represent?
A: The predicted change in y for each one-unit increase in x
Also: the slope ; change in y per unit of x
Choices: The value of y when x is zero ; The correlation ; The average of y
Why: The slope is the rate of change; 20 is the intercept.

Type: short
Q: What is extrapolation?
A: Using a model to predict outside the range of observed data
Also: predicting beyond the data ; going outside the data range
Choices: Predicting inside the observed range ; Removing outliers ; Adding more variables to a model
Why: The pattern may not continue where you have no data.

Type: short
Q: In which Olympics did the 2004 Nature paper's lines predict women would outrun men in the 100 metres?
A: 2156
Also: the 2156 Olympics
Choices: 2024 ; 2056 ; 2256
Why: The straight lines crossed in 2156, a deliberate warning about extrapolation.

Type: short
Q: Which design feature supports a cause-and-effect conclusion?
A: Random assignment
Choices: Random sampling ; A large sample ; A high correlation
Why: Assigning treatment by chance balances other factors between groups.

Type: short
Q: Which design feature supports generalizing results to a population?
A: Random sampling
Choices: Random assignment ; Blinding ; A placebo
Why: A random sample represents the population, so results extend to it.

Type: short
Q: What is a sampling distribution?
A: The distribution of a statistic over all possible samples of the same size
Also: the distribution of a sample statistic across samples
Choices: The distribution of the raw data ; The list of people sampled ; The population's distribution
Why: It shows how much a statistic like x̄ varies from sample to sample.

Type: explain
Q: Why can a regression line that fits the data well still give a terrible forecast?
Model: The line only describes the pattern within the range of x values that were observed. Outside that range the true relationship may curve, level off or hit physical limits, as with sprint times that cannot fall to zero. A good fit is evidence about the past data, not a guarantee about new conditions.
Why: Fit and forecast validity are different questions.
