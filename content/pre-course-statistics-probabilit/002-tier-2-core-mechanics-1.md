---
id: tier-2-core-mechanics-1
title: The normal curve, z-scores and conditional probability
unit: tier-2-core-mechanics
visuals: photo:Standard score | links
sources: 6.1 The Standard Normal Distribution, OpenStax Introductory Statistics => https://openstax.org/books/introductory-statistics/pages/6-1-the-standard-normal-distribution ;; 7.1 The Central Limit Theorem for Sample Means, OpenStax Statistics => https://openstax.org/books/statistics/pages/7-1-the-central-limit-theorem-for-sample-means-averages ;; 3.2 Independent and Mutually Exclusive Events, OpenStax Introductory Statistics => https://openstax.org/books/introductory-statistics/pages/3-2-independent-and-mutually-exclusive-events
---

## Why it matters

In this lesson: the normal distribution, z-scores, conditional probability, the central limit theorem, confidence intervals and correlation.

These are the working tools of a first statistics course. The normal curve and z-scores let you compare a test score, a height or a stock return against everyone else's, and they are the basis of the confidence intervals reported with every poll.

## The basic idea

Many measurements pile up in a symmetric bell shape, the **normal distribution**, described by just two numbers: its mean and standard deviation.

The **68-95-99.7 rule** says that in a normal distribution about 68% of values lie within 1 standard deviation of the mean, about 95% within 2 and about 99.7% within 3. A **z-score** tells you how many standard deviations a value sits from the mean: z = (value - mean) / standard deviation. A z-score of 2 means two standard deviations above average.

## How it works

The **central limit theorem** explains why the normal curve shows up so often. Averages of many independent observations tend toward a normal shape, even when the individual values do not. That is what makes a **95% confidence interval** work: the method, repeated on many samples, would capture the true value about 95% of the time.

**Conditional probability**, written P(A | B), is the chance of A once you know B happened: P(A | B) = P(A and B) / P(B). Knowing B shrinks the world you are counting in.

**Correlation**, r, runs from -1 to +1 and measures the strength and direction of a straight-line relationship. An r of 0.8 means a strong positive link, but not that one causes the other.

Example: An exam has a mean of 70 and a standard deviation of 8, and scores are roughly normal. You score 86. Start from z = (value - mean) / SD: z = (86 - 70) / 8 = 16 / 8 = 2. About 95% of scores lie within 2 SD of the mean, leaving 5% outside, split evenly: so only about 2.5% scored higher than you. For conditional probability, take a standard 52-card deck. There are 12 face cards, 4 of them kings. Given that a card is a face card, P(king | face card) = 4 / 12 = 1/3.

## Watch out for

P(A | B) is not the same as P(B | A). The chance a king is a face card is 1, but the chance a face card is a king is only 1/3. Mixing them up is one of the most common errors in probability, in exams and in courtrooms.

## Questions

Type: short
Q: In a normal distribution, about what percentage of values lie within 1 standard deviation of the mean?
A: 68%
Also: 68 ; about 68 percent
Choices: 50% ; 95% ; 99.7%
Why: The rule is 68% within 1 SD, 95% within 2 and 99.7% within 3.

Type: short
Q: Heights have a mean of 170 cm and a standard deviation of 10 cm. What is the z-score of a person 155 cm tall?
A: -1.5
Choices: 1.5 ; -15 ; 0.15
Why: z = (155 - 170) / 10 = -15 / 10 = -1.5, so 1.5 SD below the mean.

Type: short
Q: What does a z-score of 2 tell you?
A: The value is 2 standard deviations above the mean
Also: two standard deviations above the mean
Choices: The value is twice the mean ; The value is in the top 2% ; The value is 2 units above the mean
Why: A z-score counts standard deviations, not units or percent.

Type: short
Q: A card drawn from a standard deck is a heart. What is the probability it is the queen of hearts?
A: 1/13
Choices: 1/52 ; 1/4 ; 4/13
Why: Knowing it is a heart leaves 13 possible cards, one of them the queen.

Type: short
Q: What does the central limit theorem say about sample means?
A: They are approximately normal for large samples
Also: they become normal ; approximately normally distributed
Choices: They always equal the population mean ; They are always skewed right ; They never vary
Why: This holds whatever the shape of the original data, once samples are large enough.

Type: short
Q: How should you read a 95% confidence interval?
A: The method captures the true value in about 95% of repeated samples
Also: 95% of such intervals contain the true value
Choices: 95% of the data fall inside it ; There is a 95% chance the sample mean is inside it ; 5% of people disagree with it
Why: The 95% describes the long-run success rate of the method.

Type: short
Q: Two variables have a correlation of 0.8. What can you conclude?
A: A strong positive linear relationship
Also: strong positive association
Choices: One causes the other ; A weak negative relationship ; 80% of y is caused by x
Why: Correlation measures linear association, never cause.
