---
id: core-ideas-iii-1
title: Data types, histograms, boxplots and the 1.5 × IQR rule
unit: core-ideas-iii
visuals: photo:Data type | links
photo_from: pre-course-statistics-probabilit/core-ideas-iii-1
sources: Box plot, Wikipedia => https://en.wikipedia.org/wiki/Box_plot ;; Interquartile range, Wikipedia => https://en.wikipedia.org/wiki/Interquartile_range ;; Old Faithful, Wikipedia => https://en.wikipedia.org/wiki/Old_Faithful ;; Skewness, Wikipedia => https://en.wikipedia.org/wiki/Skewness
---

## Why it matters

In this lesson: data types, histograms, boxplots, skewness, outliers, the interquartile range, percentiles and the normal curve.

Before any test or model, you need to know what kind of data you have and what shape it takes. The wrong graph or the wrong summary can hide the most important feature of a data set, and the type of data decides which methods are even allowed.

## The basic idea

**Categorical** data put cases into groups, like province or favourite brand. **Quantitative** data are numbers that measure an amount, like price or height. Bar charts and chi-square tests suit categorical data; histograms, means and t tests suit quantitative data.

A **histogram** shows how quantitative data are distributed by counting values in bins. A **boxplot** shows five numbers: minimum, first quartile (Q1), median, third quartile (Q3) and maximum, with outliers often drawn as dots. The **interquartile range**, IQR = Q3 − Q1, is the spread of the middle half of the data. It resists outliers, unlike the range or standard deviation.

**Right skew** means a long tail on the high side, as with incomes; the mean sits above the median. Left skew is the reverse. An **outlier** is a value far from the rest. A **percentile** gives relative standing: the 90th percentile is the value with 90 percent of the data at or below it. The **normal curve** is symmetric and bell-shaped, fully described by its mean and standard deviation.

## How it works

The common outlier rule flags any value below Q1 − 1.5 × IQR or above Q3 + 1.5 × IQR.

Example: Suppose the waits between eruptions of a geyser, in minutes, have Q1 = 58 and Q3 = 82. The IQR is 82 − 58 = 24, and 1.5 × 24 = 36. The fences are 58 − 36 = 22 and 82 + 36 = 118, so a wait of 125 minutes would be flagged as an outlier. Those quartiles are in the range of real data from Old Faithful in Yellowstone National Park, whose eruption waits are a classic teaching data set. A histogram of Old Faithful's waits shows two humps, one near 55 minutes and one near 80, because short eruptions are followed by short waits and long eruptions by long waits. A boxplot of the same data hides those two humps completely; only the histogram reveals them.

## Watch out for

A boxplot cannot show whether data have one peak or two. Two very different data sets can have identical boxplots. When the shape matters, look at a histogram too.

## Questions

Type: short
Q: Is "province of residence" categorical or quantitative?
A: Categorical
Choices: Quantitative ; Continuous ; Discrete numeric
Why: It labels groups rather than measuring an amount.

Type: short
Q: Which five numbers does a boxplot display?
A: Minimum, Q1, median, Q3 and maximum
Also: the five-number summary ; five-number summary
Choices: Mean, SD, minimum, maximum and mode ; Mean, median, mode, range and IQR ; Q1, Q2, Q3, Q4 and mean
Why: Outliers are often shown as separate points beyond the whiskers.

Type: short
Q: Q1 is 58 and Q3 is 82. What is the IQR?
A: 24
Choices: 70 ; 140 ; 36
Why: IQR = Q3 − Q1 = 82 − 58.

Type: short
Q: With Q1 = 58 and Q3 = 82, what is the upper fence for outliers?
A: 118
Choices: 106 ; 100 ; 124
Why: Q3 + 1.5 × IQR = 82 + 36 = 118.

Type: short
Q: In a right-skewed distribution, where is the mean compared with the median?
A: Above the median
Also: higher ; greater than the median
Choices: Below the median ; Equal to the median ; Always at the minimum
Why: The long high tail pulls the mean upward.

Type: short
Q: What does the 90th percentile mean?
A: 90 percent of values are at or below it
Also: 90% fall at or below it
Choices: It is 90 percent of the maximum ; 90 percent of values are above it ; It is the 90th value in the list
Why: Percentiles describe relative standing.

Type: explain
Q: Why would a histogram reveal something about Old Faithful's eruption waits that a boxplot hides?
Model: The waits form two clusters, around 55 and 80 minutes, because eruption length affects the next wait. A histogram shows those two peaks directly. A boxplot only reports five summary numbers, which look like one spread-out group and give no hint of the gap between the clusters.
Why: Choosing the right graph is part of understanding the data.
