---
id: regression
title: Regression: fitting a line
unit: relationships
visuals: photo:Least squares | cmap:Linear regression ; Least squares ; Slope ; Prediction ; Extrapolation
photo_from: pre-course-statistics-probabilit/core-ideas-iii-3
builds_on: correlation
---

## Why it matters

Regression is the workhorse of economics, medicine and machine learning: it finds the best line through scattered data and uses it to predict.

## The basic idea

Linear regression fits a straight line y = a + bx through a scatter of points. The slope b says how much y changes, on average, for each one-unit increase in x.

The line is chosen by least squares: it minimises the sum of the squared vertical distances between the points and the line, a method developed by Legendre and Gauss around 1805.

## How it works

If a regression of house price on floor area gives price = 50,000 + 3,000 × square metres, each extra square metre is associated with 3,000 dollars more, and a 100 m² home is predicted at 350,000 dollars.

Multiple regression uses several variables at once, such as area, location and age, letting you estimate each one's association while holding the others fixed, a partial answer to confounding.

## A closer look

Extrapolation, predicting far outside the data, is dangerous. A line fitted to a child's growth from ages 2 to 10 would predict a 40-year-old 3 metres tall. In 2004 a paper in Nature, half in jest, extrapolated Olympic 100 m times to predict that women would outrun men by 2156.

## Watch out for

R-squared tells you the share of variation in y explained by the line; a low value means the line predicts individual cases poorly even if the slope is real.
## Questions

Type: short
Q: A regression gives sales = 200 + 15 × ad spending (in thousands). What sales are predicted for 10 thousand in ad spending?
A: 350.
Also: 350
Why: 200 + 15 × 10.

Type: recall
Q: What does the least squares method minimise?
A: The sum of the squared vertical distances between the data points and the line.
Why: Legendre and Gauss.

Type: recall
Q: What does the slope in a regression tell you?
A: How much y changes on average for each one-unit increase in x.
Why: An association, not necessarily a cause.

Type: recall
Q: Why is extrapolation risky?
A: The relationship may not hold outside the range of the data, giving absurd predictions.
Why: Growth does not continue forever.

Type: explain
Q: In two to four sentences of your own, explain regression: fitting a line, with one specific example.
Model: Linear regression fits a straight line y = a + bx through a scatter of points. The slope b says how much y changes, on average, for each one-unit increase in x.
