---
id: z-scores
title: Z-scores: how unusual is it?
unit: distributions
visuals: photo:Standard score | cmap:Standard score ; Comparing across scales ; Percentiles ; Standardising ; Grading on a curve
photo_from: pre-course-statistics-probabilit/tier-2-core-mechanics-1
builds_on: normal
sources: Standard score, Wikipedia => https://en.wikipedia.org/wiki/Standard_score ;; Stanford–Binet Intelligence Scales, Wikipedia => https://en.wikipedia.org/wiki/Stanford%E2%80%93Binet_Intelligence_Scales ;; Statistical process control, Wikipedia => https://en.wikipedia.org/wiki/Statistical_process_control
---

## Why it matters

In this lesson: the z-score formula, comparing different scales, converting z to a percentile, and control limits.

Is 85 percent on a hard exam better than 92 percent on an easy one? Raw numbers cannot tell you, because each exam has its own average and its own spread. A z-score puts both results on the same ruler: how many standard deviations each sits from its own group's mean.

## The basic idea

A **z-score** is z = (value - mean) / standard deviation. A z of 0 is exactly average, +2 is two standard deviations above the mean, and -1 is one below. Because z-scores have no units, you can compare things measured on completely different scales: a height with a test mark, or this year's exam with last year's.

## How it works

Take exam A, with a mean of 70 and an SD of 10. A score of 85 gives z = (85 - 70) / 10 = 1.5. Exam B has a mean of 88 and an SD of 2, so a 92 gives z = (92 - 88) / 2 = 2.0. The 92 is the more impressive result, because fewer classmates came close to it, even though the exam was easier.

When the data are roughly normal, a z-score converts straight into a percentile. A z of 1 is about the 84th percentile, z = 2 about the 97.7th, z = -1 about the 16th and z = 0 the 50th. Tables or a spreadsheet function such as NORM.S.DIST give the exact value.

Example: IQ tests have not always used the same scale. The Wechsler tests set the mean at 100 and the SD at 15. The fourth edition of the Stanford-Binet, published in 1986, used a mean of 100 and an SD of 16. So a score of 130 on the Wechsler gives z = 30 / 15 = 2.0, and a score of 132 on the old Stanford-Binet gives z = 32 / 16 = 2.0 as well. Different numbers, same standing: both people scored higher than about 97.7 percent of the population. The fifth edition of the Stanford-Binet, from 2003, switched to an SD of 15, partly to make scores easier to compare.

Factories use the same idea in **statistical process control**. A machine making bolts has a target length and a known SD. Any bolt more than 3 SD from the target (|z| > 3) is flagged, because if nothing has gone wrong that should happen only about 3 times in 1,000.

## Watch out for

A z-score describes position within one group, not absolute quality. The top student in a weak class can have a higher z-score than a strong student in a brilliant class. And the percentile conversion only works if the data are close to normal; for skewed data, a z of 2 can be much more or much less rare than 2.3 percent.

## Questions

Type: short
Q: What is the formula for a z-score?
A: (value - mean) / standard deviation
Also: value minus mean, divided by SD
Choices: (value - mean) x standard deviation ; value / mean ; (mean - value) / range
Why: It counts how many SDs a value is from the mean.

Type: short
Q: An exam has a mean of 70 and an SD of 10. What is the z-score of a mark of 85?
A: 1.5
Also: +1.5
Choices: 15 ; 0.85 ; 2.5
Why: (85 - 70) / 10 = 1.5.

Type: short
Q: An exam has a mean of 88 and an SD of 2. What is the z-score of a mark of 92?
A: 2
Also: 2.0 ; +2
Choices: 4 ; 0.5 ; 1.04
Why: (92 - 88) / 2 = 2, so it beats the 85 from the harder exam.

Type: short
Q: A z-score of 0 means the value is where?
A: Exactly at the mean
Also: average ; at the mean
Choices: At the minimum ; One SD below the mean ; At the 0th percentile
Why: The value minus the mean is zero.

Type: short
Q: For roughly normal data, a z-score of 1 is about which percentile?
A: The 84th
Also: 84 ; 84th percentile
Choices: The 68th ; The 95th ; The 51st
Why: Half the data lie below the mean, plus about 34 percent between 0 and 1 SD.

Type: short
Q: The 1986 Stanford-Binet used a mean of 100 and an SD of 16. What z-score is a 132?
A: 2
Also: 2.0 ; +2
Choices: 1.32 ; 3.2 ; 2.13
Why: (132 - 100) / 16 = 2, the same standing as 130 on a test with an SD of 15.

Type: short
Q: In process control, about how often should a part fall more than 3 SD from the target by chance alone?
A: About 3 times in 1,000
Also: 0.3 percent ; 0.27 percent
Choices: About 5 times in 100 ; About 1 time in 100 ; Never
Why: About 99.7 percent of normal data lie within 3 SD.

Type: explain
Q: A student is top of a weak class with z = 2.5. Why might that not make them a stronger student than someone with z = 1 in another class?
Model: A z-score only measures position within its own group. If the second class is far stronger, a z of 1 there could reflect a higher absolute level of skill than a z of 2.5 in the weak class.
Why: Z-scores compare people to their own group, not to a common standard.
