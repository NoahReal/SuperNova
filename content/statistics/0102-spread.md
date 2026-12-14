---
id: spread
title: Spread: range and standard deviation
unit: data
visuals: photo:Standard deviation | cmap:Range ; Interquartile range ; Standard deviation ; Variance ; Outliers
photo_from: pre-course-statistics-probabilit/tier-1-foundations-1
builds_on: averages
---

## Why it matters

Two classes can have the same average mark and be completely different: one where everyone got about 70, another split between 40s and 100s. Measures of spread capture that difference.

## The basic idea

The range is the largest value minus the smallest; it is simple but depends entirely on two extreme values. The interquartile range (IQR) is the spread of the middle half of the data, from the 25th to the 75th percentile, and ignores extremes.

The standard deviation (SD) measures roughly how far a typical value lies from the mean. Small SD means values cluster tightly; large SD means they are spread out.

## How it works

To compute the SD: find each value's distance from the mean, square those distances, average the squares (that average is the variance), then take the square root. For 2, 4, 4, 4, 5, 5, 7, 9 the mean is 5 and the SD is 2.

Outliers are values far from the rest, often defined as more than 1.5 IQRs beyond the quartiles. They may be errors, or the most interesting points in the data.

## A closer look

In investing, standard deviation is used as a measure of risk: a stock whose yearly returns swing between minus 30 and plus 40 percent has a much larger SD than a bond fund returning 3 to 5 percent, even if their average returns were similar.

## Watch out for

Always report spread with an average: an average without spread hides whether the typical case is close to it.
## Questions

Type: short
Q: What is the range of 3, 8, 12, 15 and 27?
A: 24.
Also: 24
Why: 27 minus 3.

Type: recall
Q: Why is the interquartile range often better than the range?
A: It covers the middle half of the data, so it is not distorted by extreme values.
Why: The range depends only on the two extremes.

Type: recall
Q: Two classes both average 70. One has an SD of 3, the other 15. What does that tell you?
A: Marks in the first class cluster closely around 70; in the second they are much more spread out.
Why: SD measures spread.

Type: recall
Q: What is the variance?
A: The average of the squared distances from the mean; its square root is the standard deviation.
Why: SD is in the original units.

Type: explain
Q: In two to four sentences of your own, explain spread: range and standard deviation, with one specific example.
Model: The range is the largest value minus the smallest; it is simple but depends entirely on two extreme values. The interquartile range (IQR) is the spread of the middle half of the data, from the 25th to the 75th percentile, and ignores extremes.
