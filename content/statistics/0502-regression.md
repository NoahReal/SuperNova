---
id: regression
title: Regression: fitting a line
unit: relationships
visuals: photo:Least squares | cmap:Linear regression ; Least squares ; Slope ; Prediction ; Extrapolation
photo_from: pre-course-statistics-probabilit/core-ideas-iii-3
builds_on: correlation
sources: Linear regression, Wikipedia => https://en.wikipedia.org/wiki/Linear_regression ;; Least squares, Wikipedia => https://en.wikipedia.org/wiki/Least_squares ;; Momentous sprint at the 2156 Olympics?, Nature => https://www.nature.com/articles/431525a ;; Coefficient of determination, Wikipedia => https://en.wikipedia.org/wiki/Coefficient_of_determination
---

## Why it matters

In this lesson: the regression line, slope and intercept, least squares, multiple regression, R-squared and extrapolation.

Regression is the workhorse of economics, medicine and machine learning. It finds the best straight line through scattered data, tells you how much one thing changes with another, and lets you make predictions. Knowing how it can go wrong is just as useful.

## The basic idea

**Linear regression** fits a line y = a + bx through a scatter of points. The **intercept** a is the predicted y when x is zero. The **slope** b says how much y changes, on average, for each one-unit increase in x.

The line is chosen by **least squares**: it makes the sum of the squared vertical distances from the points to the line as small as possible. Adrien-Marie Legendre published the method in 1805, and Carl Friedrich Gauss said he had used it since 1795 to track the orbits of planets and asteroids.

## How it works

Suppose a regression of house price on floor area gives price = $50,000 + $3,000 x square metres. Each extra square metre is associated with $3,000 more on average, and a 100 square metre home is predicted at $50,000 + $300,000 = $350,000. A 150 square metre home is predicted at $500,000.

**Multiple regression** uses several predictors at once, such as area, location and age of the house. Each slope then estimates the link with one variable while holding the others fixed, which is a partial answer to confounding. Only a partial one: it cannot control for factors nobody measured.

**R-squared** is the share of the variation in y that the line explains, from 0 to 1. A slope can be real but an R-squared of 0.1 means the line predicts individual cases poorly.

Example: In 2004 Andrew Tatem and colleagues published a short paper in Nature titled "Momentous sprint at the 2156 Olympics?". They fitted straight lines to the winning Olympic 100-metre times for men and for women since the early 1900s. Women's times were falling faster, so the two lines crossed: projected forward, women would beat men in 2156, with women at about 8.08 seconds and men at about 8.10. Even the authors' own uncertainty range ran from 2064 to 2788. Carry the same lines further and they eventually predict times below zero, which is impossible.

## Watch out for

**Extrapolation**, predicting far outside the range of your data, is the classic regression mistake. A line fitted to a child's height from age 2 to 10 grows about 6 centimetres a year; extend it to age 40 and it predicts a person over 2.5 metres tall. Real relationships bend, level off or stop, and the line cannot know that.

## Questions

Type: short
Q: In the line y = a + bx, what does the slope b tell you?
A: How much y changes on average for each one-unit increase in x
Also: change in y per unit of x
Choices: The value of y when x is zero ; The share of variation explained ; The largest value of y
Why: The slope is the rate of change of the line.

Type: short
Q: Price = $50,000 + $3,000 x square metres. What is the predicted price of a 100 square metre home?
A: $350,000
Also: 350,000 ; 350000
Choices: $300,000 ; $3,050,000 ; $53,000
Why: 50,000 + 3,000 x 100 = 50,000 + 300,000.

Type: short
Q: What does the least-squares method minimise?
A: The sum of the squared vertical distances from the points to the line
Also: sum of squared residuals ; squared errors
Choices: The number of points off the line ; The slope of the line ; The largest distance from the line
Why: Squaring stops positive and negative misses from cancelling out.

Type: short
Q: Who published the method of least squares in 1805?
A: Adrien-Marie Legendre
Also: Legendre
Choices: Isaac Newton ; Blaise Pascal ; Florence Nightingale
Why: Gauss later said he had used it since 1795 for astronomy.

Type: short
Q: A regression has R-squared = 0.1. What does that mean?
A: The line explains only about 10 percent of the variation in y
Also: 10 percent explained ; weak predictions
Choices: The slope is 0.1 ; The line is 10 percent too steep ; 90 percent of points are on the line
Why: R-squared is the share of variation the line accounts for.

Type: short
Q: The 2004 Nature paper extrapolated Olympic 100 m times to predict women would beat men in which year?
A: 2156
Also: the 2156 Olympics
Choices: 2036 ; 2100 ; 2252
Why: Women's times were falling faster, so the fitted lines crossed in 2156.

Type: explain
Q: Why is it unsafe to use the Olympic 100 m regression lines to predict winning times in the year 3000?
Model: The lines were fitted to about a century of data and assume times keep falling at a constant rate forever. Far outside that range they predict impossible results, even times below zero, because real human performance levels off.
Why: Extrapolation assumes a pattern continues where you have no data to check it.
