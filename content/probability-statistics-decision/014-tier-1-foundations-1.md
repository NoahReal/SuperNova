---
id: tier-1-foundations-1
title: Mean, median, mode, standard deviation and the first rules of probability
unit: tier-1-foundations
visuals: photo:Standard deviation | links
photo_from: pre-course-statistics-probabilit/tier-1-foundations-1
sources: Canadian Income Survey, 2024, Statistics Canada => https://www150.statcan.gc.ca/n1/daily-quotidien/260429/dq260429a-eng.htm ;; Median, Wikipedia => https://en.wikipedia.org/wiki/Median ;; Standard deviation, Wikipedia => https://en.wikipedia.org/wiki/Standard_deviation ;; Independence (probability theory), Wikipedia => https://en.wikipedia.org/wiki/Independence_(probability_theory)
---

## Why it matters

In this lesson: mean, median and mode, standard deviation, population versus sample, probability basics and independence.

These are the building blocks of every statistics course and every data story in the news. Choosing the right average and reading spread correctly are skills you will use on exams, in business reports and when comparing prices or salaries.

## The basic idea

There are three common averages. The **mean** adds all values and divides by how many there are. The **median** is the middle value when the data are sorted. The **mode** is the most common value. When data are skewed or have outliers, the median is usually the better summary, because extreme values pull the mean toward them.

The **standard deviation** is the typical distance of values from the mean. To find it for a sample, subtract the mean from each value, square the differences, add them, divide by n − 1, and take the square root.

A **population** is the whole group you care about; a **sample** is the subset you measure to estimate it. A number describing a population is a parameter; one from a sample is a statistic.

For **probability**, every chance is between 0 and 1, and P(not A) = 1 − P(A). For "A or B," add the two chances and subtract the overlap: P(A or B) = P(A) + P(B) − P(A and B). Two events are **independent** when one does not change the chance of the other; only then does P(A and B) = P(A) × P(B).

## How it works

Example: Statistics Canada reported that the median after-tax income of Canadian families and unattached individuals was $75,500 in 2024. It leads with the median because incomes are skewed: a small number of very high earners pull the mean up, so the mean would make the typical household look richer than it is. To see spread in action, take five weekly incomes: $600, $700, $800, $900 and $1,000. The mean is $800. The differences from the mean are −200, −100, 0, 100 and 200; their squares add to 40,000 + 10,000 + 0 + 10,000 + 40,000 = 100,000. Divide by n − 1 = 4 to get 25,000, and the square root is about $158. That is the sample standard deviation.

## Watch out for

Don't add probabilities for "or" without checking for overlap. The chance of drawing a heart or a face card from a deck is not 13/52 + 12/52, because three face cards are hearts. The right answer is 13/52 + 12/52 − 3/52 = 22/52.

## Questions

Type: short
Q: When is the median a better summary than the mean?
A: When data are skewed or have outliers
Also: skewed data ; when there are outliers
Choices: When all values are equal ; When the sample is very large ; When data are perfectly symmetric
Why: The median resists extreme values that pull the mean.

Type: short
Q: What was the median after-tax income of Canadian families and unattached individuals in 2024?
A: $75,500
Also: 75,500 ; about $75,500
Choices: $41,000 ; $108,900 ; $55,000
Why: Statistics Canada reported $75,500; $108,900 was families only and $41,000 unattached individuals.

Type: short
Q: What is the sample standard deviation of 600, 700, 800, 900 and 1,000?
A: About 158
Also: 158 ; about $158
Choices: About 100 ; About 200 ; About 25,000
Why: The squared differences sum to 100,000; divide by 4 and take the square root.

Type: short
Q: A number that describes a whole population is called what?
A: A parameter
Also: parameter
Choices: A statistic ; A sample ; A variable
Why: Parameters describe populations; statistics describe samples.

Type: short
Q: If P(A) = 0.35, what is P(not A)?
A: 0.65
Also: 65%
Choices: 0.35 ; 1.35 ; 0.035
Why: The complement rule says P(not A) = 1 − P(A).

Type: short
Q: What is the chance of drawing a heart or a face card from a standard deck?
A: 22/52
Also: 11/26 ; about 0.42
Choices: 25/52 ; 13/52 ; 3/52
Why: 13/52 + 12/52 − 3/52 removes the double-counted face hearts.

Type: explain
Q: Why does Statistics Canada lead with the median income rather than the mean?
Model: Income is skewed to the right, with a few very high earners. Those earners pull the mean upward, so it overstates what a typical household earns. The median is the middle household, so it better describes the typical case.
Why: The right average depends on the shape of the data.
