---
id: core-ideas-ii-1
title: Samples, parameters, spread and the empirical rule
unit: core-ideas-ii
visuals: photo:68–95–99.7 rule | links
sources: 1.2 Data, Sampling, and Variation in Data and Sampling, OpenStax Statistics => https://openstax.org/books/statistics/pages/1-2-data-sampling-and-variation-in-data-and-sampling ;; 2.7 Measures of the Spread of the Data, OpenStax Statistics => https://openstax.org/books/statistics/pages/2-7-measures-of-the-spread-of-the-data ;; 6.1 The Standard Normal Distribution, OpenStax Statistics => https://openstax.org/books/statistics/pages/6-1-the-standard-normal-distribution
---

## Why it matters

In this lesson: population vs sample, parameter vs statistic, mean vs median, standard deviation and variance, z-scores, the empirical rule and correlation.

Nearly all of statistics is about using a sample you can measure to say something about a population you cannot. Getting the vocabulary straight now saves you from losing marks later, when formulas switch between Greek letters and Latin ones.

## The basic idea

You compute **statistics** from a sample in order to estimate **parameters** of a population.

A **population** is every member of the group you care about; a **sample** is the subset you actually measure. A **parameter** describes the population and is usually unknown, written with Greek letters: mu for the mean, sigma for the standard deviation. A **statistic** describes the sample and is calculated, written with Latin letters: x-bar for the mean, s for the standard deviation.

For centre, the **median** resists outliers and skew; the **mean** uses every value and is pulled by extremes. For spread, the **variance** is the average squared distance from the mean, and the **standard deviation** is its square root, which brings the answer back to the data's own units.

## How it works

A **z-score**, z = (x - mean) / SD, puts any value on a common scale. For bell-shaped data, the **empirical rule** says about 68% of values fall within 1 SD, 95% within 2 and 99.7% within 3. The **correlation coefficient** r measures the strength and direction of a straight-line relationship, from -1 to +1.

Example: Eight values: 2, 4, 4, 4, 5, 5, 7, 9. Mean = 40 / 8 = 5. Squared distances from 5: 9, 1, 1, 1, 0, 0, 4, 16, which add to 32. If these eight are the whole population, variance = 32 / 8 = 4 and sigma = 2. If they are a sample, divide by n - 1 instead: s squared = 32 / 7, about 4.57, so s is about 2.14. Using sigma = 2, the value 9 has z = (9 - 5) / 2 = 2.

## Watch out for

Sample standard deviation divides by n - 1, not n. A sample tends to sit closer to its own mean than to the true population mean, so dividing by n would underestimate the spread. With large samples the difference is tiny; with small ones it matters. On an exam, check whether the question calls the data a sample or the whole population before you divide.

## Questions

Type: short
Q: A poll finds 52% support among 1,000 voters surveyed. Is 52% a parameter or a statistic?
A: A statistic
Also: statistic
Choices: A parameter ; A population ; A census
Why: It is calculated from the sample, so it is a statistic estimating the population parameter.

Type: short
Q: Which symbol stands for a population mean?
A: mu
Also: the Greek letter mu
Choices: x-bar ; s ; r
Why: Greek letters mark population parameters; x-bar is the sample mean.

Type: short
Q: A data set has a variance of 25 square units. What is its standard deviation?
A: 5
Also: 5 units
Choices: 625 ; 12.5 ; 25
Why: Standard deviation is the square root of variance: the square root of 25 is 5.

Type: short
Q: Sample data are 3, 5 and 7. What is the sample variance?
A: 4
Choices: 2.67 ; 2 ; 8
Why: Mean is 5; squared distances 4, 0, 4 add to 8; divide by n - 1 = 2 to get 4.

Type: short
Q: Bell-shaped data have a mean of 50 and SD of 5. About what share of values fall between 40 and 60?
A: 95%
Also: about 95 percent ; 95
Choices: 68% ; 99.7% ; 50%
Why: 40 and 60 are 2 SD from the mean, so about 95% lie between them.

Type: short
Q: Which correlation shows the strongest linear relationship?
A: r = -0.9
Also: -0.9
Choices: r = 0.5 ; r = 0.1 ; r = -0.3
Why: Strength is the distance from 0; the sign only gives direction.

Type: explain
Q: Why does the sample standard deviation divide by n - 1 rather than n?
Model: A sample's values sit closer to their own sample mean than to the unknown population mean, so squared distances from x-bar run a little small. Dividing by n - 1 makes the estimate slightly larger and corrects that underestimate on average.
Why: The n - 1 correction makes the sample variance an unbiased estimate of the population variance.
