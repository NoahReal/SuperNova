---
id: core-ideas-ii-1
title: Parameters, statistics, spread and Anscombe's warning
unit: core-ideas-ii
visuals: photo:68–95–99.7 rule | links
photo_from: pre-course-statistics-probabilit/core-ideas-ii-1
sources: Anscombe's quartet, Wikipedia => https://en.wikipedia.org/wiki/Anscombe%27s_quartet ;; Statistical parameter, Wikipedia => https://en.wikipedia.org/wiki/Statistical_parameter ;; Variance, Wikipedia => https://en.wikipedia.org/wiki/Variance ;; 68–95–99.7 rule, Wikipedia => https://en.wikipedia.org/wiki/68%E2%80%9395%E2%80%9399.7_rule
---

## Why it matters

In this lesson: population versus sample, parameter versus statistic, mean versus median, standard deviation, variance, z-scores, the empirical rule and correlation.

Nearly all of statistics is about using a sample you can see to say something about a population you cannot. These terms are the vocabulary of that move, and mixing them up is one of the most common ways to lose marks on an exam or mislead in a report.

## The basic idea

A **population** is every member of the group you care about; a **sample** is the subset you actually measure. A **parameter** describes a population and is usually unknown, written with Greek letters: μ for the mean, σ for the standard deviation. A **statistic** describes a sample and is computed from data: x̄ for the sample mean, s for the sample standard deviation. Inference uses statistics to estimate parameters.

For centre, the **median** resists outliers and skew; the **mean** uses every value and is better for further calculation. For spread, the **variance** is the average squared deviation from the mean, and the **standard deviation** is its square root, back in the data's own units. Variances of independent variables add, which is why statisticians work with them; standard deviations are easier to interpret.

A **z-score**, (x − mean) ÷ SD, places a value on a common scale. For bell-shaped data, the **empirical rule** says about 68, 95 and 99.7 percent of values fall within 1, 2 and 3 standard deviations. The **correlation** r measures the strength and direction of a linear relationship, from −1 to +1.

## How it works

Summary numbers can hide completely different patterns, which is why you plot before you calculate.

Example: In 1973 the statistician Francis Anscombe published four small data sets, each with 11 points. All four have nearly the same summary statistics: the mean of x is 9, the mean of y is about 7.50, the variance of x is 11, the correlation is about 0.816, and the best-fit line is about y = 3 + 0.5x. Plot them, though, and one is a clean straight-line cloud, one is a smooth curve, one is a perfect line spoiled by a single outlier, and one is a vertical stack of points with one far-off value creating the whole correlation. Same numbers, four different stories. With the line y = 3 + 0.5x, an x of 10 predicts y = 3 + 5 = 8, a forecast that is sensible for the first set and misleading for the others.

## Watch out for

Use n − 1, not n, when computing a sample variance. Dividing by n slightly underestimates the population variance on average, because the sample mean sits closer to the sample's own values than the true mean does. Calculators label the two versions s and σ.

## Questions

Type: short
Q: Which symbol stands for a population mean?
A: μ
Also: mu
Choices: x̄ ; s ; r
Why: Greek letters label parameters; x̄ is the sample mean.

Type: short
Q: Is the average height of 200 students you measured a parameter or a statistic?
A: A statistic
Also: statistic
Choices: A parameter ; A population ; A z-score
Why: It is computed from a sample and used to estimate the population mean.

Type: short
Q: How are variance and standard deviation related?
A: Standard deviation is the square root of variance
Also: SD = √variance ; variance is SD squared
Choices: Variance is half the standard deviation ; They are always equal ; Standard deviation is variance squared
Why: Taking the square root returns spread to the original units.

Type: short
Q: For a bell-shaped distribution, about what percentage of values lie within 3 standard deviations of the mean?
A: About 99.7 percent
Also: 99.7% ; 99.7 percent
Choices: About 95 percent ; About 68 percent ; Exactly 100 percent
Why: The empirical rule gives 68, 95 and 99.7 percent for 1, 2 and 3 SDs.

Type: short
Q: What correlation did all four of Anscombe's data sets share?
A: About 0.816
Also: 0.816 ; about 0.82
Choices: About 0.5 ; Exactly 1 ; About 0
Why: Identical summaries hid very different patterns.

Type: short
Q: When computing a sample variance, what do you divide the sum of squared deviations by?
A: n − 1
Also: n-1 ; n minus 1
Choices: n ; n + 1 ; √n
Why: Dividing by n − 1 corrects the tendency to underestimate the population variance.

Type: explain
Q: What lesson does Anscombe's quartet teach about relying on summary statistics?
Model: Four data sets with the same means, variances, correlation and regression line look completely different when plotted: one linear, one curved, and two driven by outliers. Summary numbers compress the data and can hide patterns or single influential points. You should always graph the data before trusting a correlation or a fitted line.
Why: The numbers describe the data only after you have seen what shape the data take.
