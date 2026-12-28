---
id: core-ideas-iii-1
title: Data types, histograms, boxplots and outliers
unit: core-ideas-iii
visuals: photo:Data type | links
sources: 2.4 Box Plots, OpenStax Statistics => https://openstax.org/books/statistics/pages/2-4-box-plots ;; 1.2 Data, Sampling, and Variation in Data and Sampling, OpenStax Statistics => https://openstax.org/books/statistics/pages/1-2-data-sampling-and-variation-in-data-and-sampling ;; 2.7 Measures of the Spread of the Data, OpenStax Statistics => https://openstax.org/books/statistics/pages/2-7-measures-of-the-spread-of-the-data
---

## Why it matters

In this lesson: data types, histograms, boxplots, skewness, outliers, the interquartile range, percentiles and the normal curve.

The type and shape of your data decide which method you are allowed to use. A mean of postal codes is meaningless, and a t-test on wildly skewed data with a few outliers can mislead. Looking at the data first is the habit that separates careful analysts from button-pushers.

## The basic idea

First ask what kind of data you have, then look at its shape before you summarize it.

**Categorical** data put things into groups: province, blood type, yes or no. **Quantitative** data are numbers that measure an amount: income, height, minutes. Quantitative data can be **discrete** (counts, such as number of children) or **continuous** (measurements, such as weight).

A **histogram** shows quantitative data as bars over bins, revealing shape. In a **right-skewed** distribution, a long tail stretches to the high side, and the mean sits above the median; incomes are the classic case. In a **left-skewed** one, the tail runs low and the mean falls below the median. The **normal curve** is symmetric and bell-shaped, fully described by its mean and standard deviation.

## How it works

A **boxplot** draws the five-number summary: minimum, first quartile Q1, median, third quartile Q3 and maximum. The box covers the middle 50% of the data, and its width is the **interquartile range**, IQR = Q3 - Q1. The **pth percentile** is the value at or below which p% of data fall; Q1 is the 25th percentile and Q3 the 75th.

An **outlier** is a value far from the rest. The common rule flags any value below Q1 - 1.5 x IQR or above Q3 + 1.5 x IQR.

Example: Eleven employees' commutes in minutes: 5, 8, 10, 12, 14, 15, 17, 20, 22, 25, 70. The median is the 6th value, 15. Q1 is the median of the lower five (5, 8, 10, 12, 14), which is 10. Q3 is the median of the upper five (17, 20, 22, 25, 70), which is 22. IQR = 22 - 10 = 12, and 1.5 x 12 = 18. Upper fence = 22 + 18 = 40; lower fence = 10 - 18 = -8. The 70-minute commute is above 40, so it is an outlier, and the data are right-skewed.

## Watch out for

Numbers are not always quantitative. Postal codes, jersey numbers and student IDs are categorical labels written with digits; averaging them makes no sense. Ask whether arithmetic on the values means anything.

## Questions

Type: short
Q: Which of these is categorical data?
A: Blood type
Choices: Height in centimetres ; Number of siblings ; Annual income
Why: Blood type sorts people into groups; the others measure amounts.

Type: short
Q: In a right-skewed distribution, how do the mean and median usually compare?
A: The mean is greater than the median
Also: mean above median ; mean is larger
Choices: The mean is less than the median ; They are equal ; The median is always zero
Why: The long high tail pulls the mean up more than the median.

Type: short
Q: Q1 is 30 and Q3 is 50. What is the IQR?
A: 20
Choices: 40 ; 80 ; 10
Why: IQR = Q3 - Q1 = 50 - 30 = 20.

Type: short
Q: Q1 = 30 and Q3 = 50. Above what value is a data point flagged as an outlier?
A: 80
Choices: 70 ; 60 ; 100
Why: IQR = 20, 1.5 x 20 = 30, and 50 + 30 = 80.

Type: short
Q: A score is at the 90th percentile. What does that mean?
A: 90% of scores are at or below it
Also: it is at or above 90% of scores
Choices: The score is 90% correct ; 90% of scores are above it ; It is 90 points above the mean
Why: Percentiles describe position in the data, not percent correct.

Type: short
Q: Which graph shows the five-number summary?
A: A boxplot
Also: box plot ; box-and-whisker plot
Choices: A histogram ; A pie chart ; A scatterplot
Why: The box and whiskers mark min, Q1, median, Q3 and max.

Type: short
Q: Which kind of quantitative data is "number of cars in a household"?
A: Discrete
Choices: Continuous ; Categorical ; Ordinal
Why: It is a count with gaps between possible values.

Type: explain
Q: Why should you check a histogram before reporting a mean and standard deviation?
Model: The mean and standard deviation describe symmetric, roughly bell-shaped data well. If the histogram shows strong skew or outliers, both numbers get pulled toward the tail, so the median and IQR give a fairer picture.
Why: Shape decides which summary is honest.
