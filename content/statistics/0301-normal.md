---
id: normal
title: The normal distribution
unit: distributions
visuals: photo:68–95–99.7 rule | cmap:Bell curve ; Mean and SD ; 68-95-99.7 rule ; Central limit theorem ; Heights and test scores
photo_from: pre-course-statistics-probabilit/core-ideas-ii-1
builds_on: large-numbers
sources: Normal distribution, Wikipedia => https://en.wikipedia.org/wiki/Normal_distribution ;; 68–95–99.7 rule, Wikipedia => https://en.wikipedia.org/wiki/68%E2%80%9395%E2%80%9399.7_rule ;; Central limit theorem, Wikipedia => https://en.wikipedia.org/wiki/Central_limit_theorem ;; Galton board, Wikipedia => https://en.wikipedia.org/wiki/Galton_board
---

## Why it matters

In this lesson: the bell curve, mean and standard deviation, the 68-95-99.7 rule, the central limit theorem and long tails.

Heights, measurement errors, test scores and countless other things pile up in the same bell shape. Once you know its properties, two numbers, the mean and the standard deviation, tell you how unusual any value is.

## The basic idea

A **normal distribution** is a smooth, symmetric, bell-shaped curve. Its peak sits at the mean, and because it is symmetric, the mean, median and mode are all equal. The standard deviation (SD) sets the width: a small SD gives a tall, narrow bell, a large SD a low, wide one.

The **68-95-99.7 rule** is the shortcut worth memorising. About 68 percent of values fall within 1 SD of the mean, about 95 percent within 2 SD, and about 99.7 percent within 3 SD. So a value more than 3 SD from the mean turns up only about 3 times in 1,000.

## How it works

The bell appears so often because of the **central limit theorem**: when many small, independent random effects add up, their total tends toward a normal shape, whatever the shape of each effect on its own. Your height is the sum of many genes plus diet and health; a measurement error is the sum of many tiny disturbances. The Victorian scientist Francis Galton showed this with his "bean machine", a board where balls bounce left or right off rows of pins and pile up in a bell shape at the bottom.

The theorem also says that averages of samples are close to normally distributed, even when the data themselves are not. That is what makes margins of error in polls and limits in factory quality control possible.

Example: IQ tests such as the Wechsler scales are built so that scores follow a normal distribution with a mean of 100 and an SD of 15. So about 68 percent of people score between 85 and 115, and about 95 percent between 70 and 130. A score of 130 is 2 SD above the mean. Half of the 5 percent outside the 70-130 band is above it, so 130 beats about 97.5 percent of people. A score of 145, 3 SD up, beats about 99.9 percent.

## Watch out for

Not everything is normal. Incomes, wealth, city sizes and stock-market crashes have **long tails**, where extreme values are far more common than a bell curve predicts. Using the 68-95-99.7 rule on such data badly underestimates the chance of something extreme, a mistake that has burned banks and insurers.

## Questions

Type: short
Q: In a normal distribution, how do the mean, median and mode compare?
A: They are all equal
Also: equal ; the same
Choices: The mean is largest ; The median is largest ; The mode is smallest
Why: The curve is symmetric, so its centre is all three at once.

Type: short
Q: About what share of values in a normal distribution fall within 2 SD of the mean?
A: About 95 percent
Also: 95% ; 95
Choices: About 68 percent ; About 99.7 percent ; About 50 percent
Why: The 68-95-99.7 rule: 1, 2 and 3 SD.

Type: short
Q: IQ scores have a mean of 100 and an SD of 15. About what share of people score between 85 and 115?
A: About 68 percent
Also: 68% ; two-thirds
Choices: About 95 percent ; About 50 percent ; About 34 percent
Why: 85 and 115 are 1 SD either side of the mean.

Type: short
Q: An IQ score of 130 is higher than about what share of people?
A: About 97.5 percent
Also: 97.5% ; 98 percent
Choices: About 95 percent ; About 84 percent ; About 99.7 percent
Why: 95 percent are within 2 SD, and half of the other 5 percent are below 70, so 50 + 47.5 = 97.5.

Type: short
Q: Which result explains why sums of many small random effects form a bell curve?
A: The central limit theorem
Also: central limit theorem ; CLT
Choices: The law of large numbers ; Bayes' theorem ; The gambler's fallacy
Why: It says sums and averages of independent effects tend toward normal.

Type: short
Q: Which of these is badly described by a normal distribution?
A: Personal wealth
Also: wealth ; incomes
Choices: Adult heights ; Small measurement errors ; Scores on a well-designed IQ test
Why: Wealth has a long right tail with a few enormous values.

Type: explain
Q: Why is it dangerous to use the 68-95-99.7 rule for stock-market daily returns?
Model: Market returns have long tails, so big crashes happen far more often than a normal curve predicts. If you assume normality you will judge a huge drop as nearly impossible and hold too little protection against it.
Why: The rule only works for data that really are close to normal.
