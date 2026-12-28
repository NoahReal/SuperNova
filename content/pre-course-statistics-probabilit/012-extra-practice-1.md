---
id: extra-practice-1
title: Extra practice: from the normal curve to regression
unit: extra-practice
visuals: cmap:Normal distribution ; Central limit theorem ; Confidence interval ; P-value ; Correlation vs causation ; Conditional probability ; Regression | links
sources: 7.1 The Central Limit Theorem for Sample Means, OpenStax Statistics => https://openstax.org/books/statistics/pages/7-1-the-central-limit-theorem-for-sample-means-averages ;; 6.1 The Standard Normal Distribution, OpenStax Introductory Statistics => https://openstax.org/books/introductory-statistics/pages/6-1-the-standard-normal-distribution ;; 12.3 The Regression Equation, OpenStax Introductory Statistics => https://openstax.org/books/introductory-statistics/pages/12-3-the-regression-equation
---

## Why it matters

In this lesson: the normal distribution, the central limit theorem, confidence intervals, p-values, correlation vs causation, conditional probability and regression.

This is a review that ties the course together. Each idea leans on the one before: the normal curve gives z-scores, the central limit theorem lets you use them on sample means, and that makes confidence intervals and tests possible.

## The basic idea

Inference works because sample means behave predictably.

In a normal distribution, about 95% of values lie within 2 standard deviations of the mean. The **central limit theorem** says that sample means are approximately normal for large enough samples, whatever the population's shape, centred on the population mean with standard error sigma / square root of n. So you can attach probabilities to a sample mean even when the raw data are skewed.

A **95% confidence interval** comes from a method that captures the true value in 95% of repeated samples. A **p-value** is the probability of data at least this extreme if the null hypothesis is true.

## How it works

Two more tools round out the course. **Conditional probability** is P(A | B) = P(A and B) / P(B). A **regression slope** is the expected change in the outcome for each one-unit change in the predictor. Neither correlation nor a regression slope, on its own, proves cause: a third factor or reverse causation may explain the link. To show cause, you need a randomized experiment, or at least careful control of the obvious confounders.

Example: IQ-style test scores have a population mean of 100 and sigma = 15. You take a random sample of n = 36 people. Start from the standard error, SE = sigma / square root of n = 15 / 6 = 2.5. What is the chance the sample mean is above 105? z = (105 - 100) / 2.5 = 5 / 2.5 = 2. About 95% of sample means fall within 2 standard errors of 100, leaving about 2.5% above 105. One person scoring above 105 is common (z = 5 / 15, about 0.33), but a group of 36 averaging that high is rare: averages vary much less than individuals.

## Watch out for

Keep the two standard deviations apart. Sigma describes how individuals vary; the standard error, sigma / square root of n, describes how sample means vary. Use sigma for one person's z-score, and the standard error for a sample mean's z-score.

## Questions

Type: short
Q: Roughly what share of data lies within two standard deviations of the mean in a normal distribution?
A: About 95%
Also: 95% ; 95 percent
Choices: About 68% ; About 99.7% ; About 50%
Why: The empirical rule gives 68, 95 and 99.7% for 1, 2 and 3 SD.

Type: short
Q: A population has sigma = 20. What is the standard error of the mean for samples of 25?
A: 4
Choices: 0.8 ; 20 ; 5
Why: SE = 20 / square root of 25 = 20 / 5 = 4.

Type: short
Q: What does the central limit theorem say about sample means?
A: They are approximately normal for large samples, whatever the population shape
Also: they become approximately normal
Choices: They always equal the population mean ; They follow the population's shape exactly ; They get more spread out as n grows
Why: This is what lets z-based intervals and tests work on skewed data.

Type: short
Q: If P(A and B) is 0.2 and P(B) is 0.5, what is P(A | B)?
A: 0.4
Also: 40%
Choices: 0.1 ; 0.7 ; 0.25
Why: P(A | B) = 0.2 / 0.5 = 0.4.

Type: short
Q: A p-value is 0.01. What does it mean?
A: Data this extreme would occur 1% of the time if the null were true
Also: 1% chance of data this extreme under the null
Choices: There is a 1% chance the null is true ; The effect is 1% in size ; 99% of the data support the alternative
Why: A p-value assumes H0 and measures how surprising the data are.

Type: short
Q: A regression of salary (in dollars) on years of experience has slope 2,500. What does it mean?
A: Each extra year predicts $2,500 more salary
Also: salary rises $2,500 per year of experience
Choices: Starting salary is $2,500 ; Experience causes a $2,500 raise ; Salaries vary by $2,500
Why: The slope is the predicted change in y per one-unit change in x, not proof of cause.

Type: short
Q: Countries that eat more chocolate win more Nobel Prizes per person. What is the best response?
A: Correlation does not prove causation
Also: a third factor such as wealth may explain it
Choices: Chocolate makes people smarter ; Nobel winners cause chocolate sales ; The data must be fake
Why: National wealth could drive both chocolate eating and research funding.

Type: explain
Q: Why is a sample mean of 36 people much less likely to be extreme than one person's score?
Model: High and low individual scores tend to cancel when you average them, so sample means cluster more tightly around the population mean. Their spread is the standard error, sigma divided by the square root of n, which for n = 36 is one sixth of sigma.
Why: Averages vary less than individuals, which is the heart of the central limit theorem.
