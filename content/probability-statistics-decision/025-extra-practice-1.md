---
id: extra-practice-1
title: Extra practice: is normal body temperature really 37 degrees?
unit: extra-practice
visuals: cmap:Normal distribution ; Central limit theorem ; Confidence interval ; P-value ; Correlation vs causation ; Conditional probability ; Regression | links
photo_from: pre-course-statistics-probabilit/extra-practice-1
sources: Human body temperature, Wikipedia => https://en.wikipedia.org/wiki/Human_body_temperature ;; Carl Reinhold August Wunderlich, Wikipedia => https://en.wikipedia.org/wiki/Carl_Reinhold_August_Wunderlich ;; Confidence interval, Wikipedia => https://en.wikipedia.org/wiki/Confidence_interval ;; Central limit theorem, Wikipedia => https://en.wikipedia.org/wiki/Central_limit_theorem
---

## Why it matters

In this lesson: the normal distribution, the central limit theorem, confidence intervals, p-values, correlation versus causation, conditional probability and regression.

This lesson pulls the core tools together on one real question. Working a full problem from start to finish is the best preparation for an exam, and it shows how these ideas fit into a single argument.

## The basic idea

For roughly normal data, about 95 percent of values lie within 2 standard deviations of the mean. The **central limit theorem** says sample means are approximately normal for large samples, whatever the population's shape, so we can build a **95 percent confidence interval** as x̄ ± 1.96 × s ÷ √n. The method captures the true mean in about 95 percent of repeated samples. A **p-value** tells you how surprising the data would be if a claimed value were true.

Three more tools round out the kit. **Conditional probability** is P(A | B) = P(A and B) ÷ P(B); if P(A and B) = 0.2 and P(B) = 0.5, then P(A | B) = 0.4. A **regression slope** gives the expected change in y for each one-unit change in x. And **correlation does not prove causation**: a third factor or reverse causation may explain a link.

## How it works

Example: In 1868 the German physician Carl Wunderlich published conclusions from about a million armpit readings and set normal body temperature at 37.0 °C (98.6 °F). In 1992 a team led by Philip Mackowiak measured healthy adults with modern thermometers and found an average closer to 36.8 °C. A widely used teaching data set based on that study has 130 adults with a mean of about 98.25 °F, or 36.81 °C, and a standard deviation of about 0.41 °C. The standard error is 0.41 ÷ √130 = 0.41 ÷ 11.4 ≈ 0.036. The 95 percent interval is 36.81 ± 1.96 × 0.036 = 36.81 ± 0.07, or about 36.74 to 36.88 °C. The value 37.0 lies far outside it: it is (37.0 − 36.81) ÷ 0.036 ≈ 5.3 standard errors away, so the p-value for "the true mean is 37.0" is tiny. The data point to a mean slightly below the textbook number.

## Watch out for

The confidence interval is about the average, not about individuals. Plenty of healthy people have a temperature of 37.0 °C or higher; with a standard deviation of 0.41, about 95 percent of individuals fall between roughly 36.0 and 37.6 °C. Confusing the spread of the data with the precision of the mean is one of the most common exam mistakes.

## Questions

Type: short
Q: About what share of data lies within two standard deviations of the mean in a normal distribution?
A: About 95 percent
Also: 95% ; 95 percent
Choices: About 68 percent ; About 99.7 percent ; About 50 percent
Why: This is the middle value of the 68-95-99.7 rule.

Type: short
Q: If P(A and B) = 0.2 and P(B) = 0.5, what is P(A | B)?
A: 0.4
Also: 40%
Choices: 0.1 ; 0.7 ; 2.5
Why: P(A | B) = 0.2 ÷ 0.5 = 0.4.

Type: short
Q: For 130 adults with standard deviation 0.41 °C, what is the standard error of the mean?
A: About 0.036 °C
Also: 0.036 ; about 0.04
Choices: About 0.41 ; About 0.0032 ; About 1.96
Why: 0.41 ÷ √130 = 0.41 ÷ 11.4 ≈ 0.036.

Type: short
Q: What was the 95 percent confidence interval for mean body temperature in the example?
A: About 36.74 to 36.88 °C
Also: 36.74 to 36.88 ; 36.81 ± 0.07
Choices: About 36.0 to 37.6 °C ; About 36.9 to 37.1 °C ; About 36.4 to 37.2 °C
Why: 36.81 ± 1.96 × 0.036 gives about 36.74 to 36.88.

Type: short
Q: Who set normal body temperature at 37.0 °C in 1868?
A: Carl Wunderlich
Also: Wunderlich
Choices: Louis Pasteur ; Daniel Fahrenheit ; Anders Celsius
Why: His armpit readings became the textbook standard for over a century.

Type: short
Q: What does a regression slope of 2.5 mean?
A: y is expected to rise 2.5 units for each one-unit increase in x
Also: 2.5 more y per unit of x
Choices: x causes y to rise 2.5 times ; The correlation is 2.5 ; y equals 2.5 when x is zero
Why: The slope is the predicted change in the response per unit of the predictor.

Type: explain
Q: Why does the interval of 36.74 to 36.88 °C not mean a temperature of 37.0 °C is unhealthy?
Model: The confidence interval describes where the population average probably lies, using the standard error, which is small because n is large. Individual temperatures vary much more, with a standard deviation of about 0.41 °C, so many healthy people sit at 37.0 or above. The interval tells you about the mean, not the range of normal individuals.
Why: Standard error measures the precision of the mean; standard deviation measures the spread of people.
