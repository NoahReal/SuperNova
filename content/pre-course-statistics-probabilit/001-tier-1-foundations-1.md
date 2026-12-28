---
id: tier-1-foundations-1
title: Centre, spread, samples and the first rules of probability
unit: tier-1-foundations
visuals: photo:Standard deviation | links
sources: 2.5 Measures of the Center of the Data, OpenStax Introductory Statistics 2e => https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data ;; 2.7 Measures of the Spread of the Data, OpenStax Statistics => https://openstax.org/books/statistics/pages/2-7-measures-of-the-spread-of-the-data ;; 3.2 Independent and Mutually Exclusive Events, OpenStax Statistics => https://openstax.org/books/statistics/pages/3-2-independent-and-mutually-exclusive-events
---

## Why it matters

In this lesson: mean, median and mode, standard deviation, population vs sample, probability basics and independence.

Every statistics course starts here, and every later idea, z-scores, confidence intervals and tests, is built from these pieces. They also help you read the news: "average income" and "median income" can tell very different stories about the same people.

## The basic idea

Before you can analyze data, you need two numbers: where the middle is, and how spread out the values are.

The **mean** is the total divided by the count. The **median** is the middle value once the data are sorted. The **mode** is the most common value. When data are skewed or have outliers, the median is the better summary, because one extreme value can drag the mean a long way but barely moves the middle.

The **standard deviation** measures spread: roughly, the typical distance of values from the mean, in the data's own units. A small standard deviation means values cluster tightly; a large one means they are scattered.

## How it works

A **population** is the whole group you care about, such as every student at a university. A **sample** is the part you actually measure, such as 200 students you survey. You use the sample to estimate facts about the population.

Probability runs from 0 (impossible) to 1 (certain). The **complement rule** says P(not A) = 1 - P(A). Two events are **independent** if one happening does not change the chance of the other. Then, and only then, P(A and B) = P(A) x P(B).

Example: Five houses on a street sell for $300,000, $320,000, $350,000, $380,000 and $2,100,000. The mean is the total, $3,450,000, divided by 5, which is $690,000. The median is the middle value, $350,000. Four of the five houses sold for far less than the "average", so the median describes this street better. Now roll a fair six-sided die. P(six) = 1/6, so P(not six) = 1 - 1/6 = 5/6. Roll two dice: they are independent, so P(two sixes) = 1/6 x 1/6 = 1/36.

## Watch out for

Do not multiply probabilities unless the events are independent. Drawing two cards from one deck without putting the first back is not independent: after you draw an ace, only 3 aces remain among 51 cards, so the chance of a second ace drops from 4/52 to 3/51.

## Questions

Type: short
Q: Five values are 2, 3, 3, 8 and 9. What is the median?
A: 3
Choices: 5 ; 8 ; 2
Why: Sorted, the middle (third) value is 3; the mean would be 25 / 5 = 5.

Type: short
Q: A street's house prices include one mansion far above the rest. Which measure of centre best describes a typical house?
A: The median
Also: median
Choices: The mean ; The range ; The standard deviation
Why: The median resists outliers; the mansion pulls the mean up.

Type: short
Q: What does the standard deviation measure?
A: How spread out values are around the mean
Also: spread ; typical distance from the mean
Choices: The middle value ; The most common value ; The total of all values
Why: It is roughly the typical distance of a value from the mean.

Type: short
Q: A researcher surveys 200 of a university's 15,000 students. What are the 200 students?
A: A sample
Also: sample
Choices: The population ; A parameter ; A census
Why: The 15,000 are the population; the 200 measured are the sample.

Type: short
Q: The chance of rain tomorrow is 0.3. What is the chance it does not rain?
A: 0.7
Also: 70% ; 7/10
Choices: 0.3 ; 0.6 ; 1.3
Why: By the complement rule, 1 - 0.3 = 0.7.

Type: short
Q: You flip a fair coin and roll a fair die. What is the probability of heads and a six?
A: 1/12
Also: 0.083 ; 1 in 12
Choices: 1/6 ; 1/8 ; 2/3
Why: The coin and die are independent: 1/2 x 1/6 = 1/12.

Type: short
Q: When can you find P(A and B) by multiplying P(A) by P(B)?
A: When A and B are independent
Also: independent events ; when they are independent
Choices: When A and B are mutually exclusive ; Always ; When P(A) is larger than P(B)
Why: Multiplication works only if one event does not change the other's chance.
