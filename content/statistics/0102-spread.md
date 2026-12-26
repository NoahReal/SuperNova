---
id: spread
title: Spread: range and standard deviation
unit: data
visuals: photo:Standard deviation | cmap:Range ; Interquartile range ; Standard deviation ; Variance ; Outliers
photo_from: pre-course-statistics-probabilit/tier-1-foundations-1
builds_on: averages
sources: Standard deviation, Wikipedia => https://en.wikipedia.org/wiki/Standard_deviation ;; Interquartile range, Wikipedia => https://en.wikipedia.org/wiki/Interquartile_range ;; Wayne Gretzky, Wikipedia => https://en.wikipedia.org/wiki/Wayne_Gretzky
---

## Why it matters

In this lesson: the range, the interquartile range, variance, standard deviation and outliers.

Two classes can have the same average mark and be completely different: in one everyone scored about 70, in the other marks split between the 40s and the 90s. An average alone hides that. Measures of spread tell you how much you can trust the average to describe a typical case.

## The basic idea

The **range** is the largest value minus the smallest. It is quick, but it depends entirely on the two most extreme values. The **interquartile range (IQR)** is the spread of the middle half of the data: the 75th percentile (third quartile) minus the 25th percentile (first quartile). Because it ignores the top and bottom quarters, one wild value cannot wreck it.

The **standard deviation (SD)** measures roughly how far a typical value sits from the mean. A small SD means values cluster tightly around the mean; a large SD means they are scattered. The **variance** is the SD squared.

## How it works

To find the SD, take each value's distance from the mean, square each distance, average the squares (that is the variance), then take the square root to get back to the original units. For 2, 4, 4, 4, 5, 5, 7 and 9, the mean is 5. The squared distances are 9, 1, 1, 1, 0, 0, 4 and 16, which add to 32. Divided by 8 that gives a variance of 4, so the SD is 2.

Example: Wayne Gretzky's goal totals in his first five NHL seasons (1979-80 to 1983-84) were 51, 55, 92, 71 and 87. They add to 356, so the mean is 71.2 goals. The range is 92 - 51 = 41 goals. The squared distances from 71.2 add to about 1,353; divided by 5 that is a variance of about 271, and the square root gives an SD of about 16 goals. So a "typical" Gretzky season in that stretch was about 71 goals, give or take 16.

**Outliers** are values far from the rest. A common rule flags anything more than 1.5 IQRs below the first quartile or above the third. An outlier might be a typing error, or it might be the most interesting point in the whole data set, so look before you delete.

In finance, SD is the standard measure of risk. A stock whose yearly returns swing from -30 percent to +40 percent has a much larger SD than a bond fund that returns 3 to 5 percent, even if their average returns were similar.

## Watch out for

Never report an average without some measure of spread. Also note that when your data are a sample rather than the whole group, statisticians divide by n - 1 instead of n before taking the square root. For the Gretzky seasons that gives about 18 goals instead of 16, so check which version a calculator or spreadsheet uses.

## Questions

Type: short
Q: What is the range of 3, 8, 12, 15 and 27?
A: 24
Also: twenty-four
Choices: 12 ; 27 ; 30
Why: The range is the largest minus the smallest: 27 - 3 = 24.

Type: short
Q: Why is the interquartile range often a better measure of spread than the range?
A: It uses only the middle half of the data, so extreme values cannot distort it
Also: it ignores outliers ; not affected by extremes
Choices: It always gives a larger number ; It uses every value equally ; It is measured in squared units
Why: The range depends only on the two most extreme values.

Type: short
Q: Two classes both average 70. Class A has an SD of 3 and class B has an SD of 15. Which class has marks bunched closer to 70?
A: Class A
Also: A ; the class with SD 3
Choices: Class B ; Both equally ; You cannot tell without the medians
Why: A smaller SD means values sit closer to the mean.

Type: short
Q: What is the variance of a data set?
A: The average of the squared distances from the mean
Also: the square of the standard deviation ; SD squared
Choices: The largest value minus the smallest ; The middle half of the data ; The square root of the standard deviation
Why: Taking its square root gives the SD, back in the original units.

Type: short
Q: The data 2, 4, 4, 4, 5, 5, 7, 9 have a mean of 5 and a variance of 4. What is the standard deviation?
A: 2
Also: two
Choices: 4 ; 16 ; 5
Why: The SD is the square root of the variance, and the square root of 4 is 2.

Type: short
Q: Gretzky's first five NHL seasons gave goal totals of 51, 55, 92, 71 and 87. What was the range?
A: 41 goals
Also: 41
Choices: 37 goals ; 92 goals ; 21 goals
Why: The best season minus the lowest: 92 - 51 = 41.

Type: short
Q: In finance, what does a large standard deviation of returns usually signal?
A: Higher risk, because returns swing widely
Also: more risk ; volatility
Choices: Higher average returns ; Lower fees ; A guaranteed profit
Why: SD measures how far results stray from the average, which investors treat as risk.
