---
id: tier-2-core-mechanics-1
title: The normal curve, z-scores, conditional probability and correlation
unit: tier-2-core-mechanics
visuals: photo:Standard score | links
photo_from: pre-course-statistics-probabilit/tier-2-core-mechanics-1
sources: 68–95–99.7 rule, Wikipedia => https://en.wikipedia.org/wiki/68%E2%80%9395%E2%80%9399.7_rule ;; Standard score, Wikipedia => https://en.wikipedia.org/wiki/Standard_score ;; Intelligence quotient, Wikipedia => https://en.wikipedia.org/wiki/Intelligence_quotient ;; Pearson correlation coefficient, Wikipedia => https://en.wikipedia.org/wiki/Pearson_correlation_coefficient
---

## Why it matters

In this lesson: the normal distribution, z-scores, conditional probability, the central limit theorem, confidence intervals and correlation.

These are the core mechanics behind percentiles on standardized tests, quality control in factories, and the "±" on every poll. Once you can turn a value into a z-score, you can compare things measured on completely different scales.

## The basic idea

The **normal distribution** is the symmetric bell curve. It follows the **68-95-99.7 rule**: about 68 percent of values lie within 1 standard deviation of the mean, 95 percent within 2 and 99.7 percent within 3.

A **z-score** tells you how many standard deviations a value is from the mean: z = (value − mean) ÷ standard deviation. A z-score of 2 means two standard deviations above average; −1 means one below.

**Conditional probability**, P(A | B), is the chance of A once you know B happened: P(A and B) ÷ P(B).

The **central limit theorem** explains why the normal curve matters so much: averages of many independent observations are close to normal even when the original data are not. That lets us build a **95 percent confidence interval** for a mean, roughly the sample mean plus or minus 2 standard errors. The method captures the true value in about 95 percent of repeated samples.

**Correlation**, r, runs from −1 to +1 and measures how closely two variables follow a straight line. An r of 0.8 is a strong positive linear link, but it says nothing about which causes which.

## How it works

Example: Modern IQ tests such as the Wechsler scales are designed so scores have a mean of 100 and a standard deviation of 15. A score of 130 has z = (130 − 100) ÷ 15 = 2. By the 68-95-99.7 rule, 95 percent of people score between 70 and 130, leaving 5 percent in the two tails, so about 2.5 percent score above 130 (the exact figure is about 2.3 percent). A score of 85 has z = (85 − 100) ÷ 15 = −1, so about 16 percent of people score below it, since 68 percent are within one standard deviation and the remaining 32 percent split evenly between the tails.

## Watch out for

The 68-95-99.7 rule works only for data that are roughly normal. Incomes, house prices and city sizes are strongly skewed, so a z-score of 2 there does not mean the top 2.5 percent. Check the shape of the data before using the rule.

## Questions

Type: short
Q: About what percentage of values in a normal distribution lie within 2 standard deviations of the mean?
A: About 95 percent
Also: 95% ; 95 percent
Choices: About 68 percent ; About 99.7 percent ; About 50 percent
Why: The 68-95-99.7 rule gives 95 percent for two standard deviations.

Type: short
Q: What does a z-score of 2 mean?
A: The value is two standard deviations above the mean
Also: two standard deviations above average
Choices: The value is twice the mean ; The value is in the top 2 percent exactly ; The value is two units above the mean
Why: z counts standard deviations, not raw units.

Type: short
Q: IQ scores have mean 100 and standard deviation 15. What is the z-score of 130?
A: 2
Also: z = 2 ; +2
Choices: 1.3 ; 3 ; 30
Why: (130 − 100) ÷ 15 = 2.

Type: short
Q: About what share of people score below 85 on an IQ test with mean 100 and SD 15?
A: About 16 percent
Also: 16% ; about 16 percent
Choices: About 32 percent ; About 2.5 percent ; About 50 percent
Why: 85 is one SD below the mean, and half of the outside 32 percent is 16 percent.

Type: short
Q: Why are sample means approximately normal even when the data are not?
A: The central limit theorem
Also: central limit theorem ; CLT
Choices: The law of small numbers ; The 68-95-99.7 rule ; Bayes' theorem
Why: Averaging many independent values produces a bell shape.

Type: short
Q: What does a correlation of 0.8 tell you?
A: A strong positive linear relationship
Also: strong positive association
Choices: That one variable causes the other ; That 80 percent of points are identical ; That there is no relationship
Why: Correlation measures linear association, not causation.

Type: explain
Q: How can z-scores let you compare a student's result on two tests with different scales?
Model: A z-score converts each result into the number of standard deviations above or below that test's mean. That removes the units, so a z of 1.5 on one test and 0.8 on another show that the first result was more exceptional relative to other test-takers. Raw scores alone cannot show this when the tests have different averages and spreads.
Why: Standardizing puts different measurements on a common scale.
