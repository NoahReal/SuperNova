---
id: slope
title: Slope and average rate of change
unit: change
visuals: photo:Slope | cmap:Slope ; Rise over run ; Average rate of change ; Linear functions ; Units of a rate
photo_from: pre-course-calculus-linear-algeb/extended-core-1
sources: Slope, Wikipedia => https://en.wikipedia.org/wiki/Slope ;; Secant line, Wikipedia => https://en.wikipedia.org/wiki/Secant_line ;; 2021 Canadian census, Wikipedia => https://en.wikipedia.org/wiki/2021_Canadian_census
---

## Why it matters

In this lesson: slope, rise over run, average rate of change, linear functions and the units of a rate.

Calculus is the mathematics of change, and every idea in it grows from one simple question: how fast is something changing? Before you can measure change at a single instant, which is what calculus does, you need to be fluent with change on average, and that is just slope.

## The basic idea

The slope of a straight line is rise over run: the change in y divided by the change in x. Between two points (x₁, y₁) and (x₂, y₂), slope = (y₂ − y₁) ÷ (x₂ − x₁). The line through (1, 4) and (3, 10) has slope (10 − 4) ÷ (3 − 1) = 6 ÷ 2 = 3.

A linear function y = mx + b has the same slope m everywhere. In y = 3x + 2, every step of 1 to the right goes up 3. A positive slope rises from left to right, a negative slope falls, and a slope of 0 is flat.

For any function f, not only lines, the average rate of change between x = a and x = b is the slope of the straight line, called a secant line, joining the two points on the graph: (f(b) − f(a)) ÷ (b − a).

## How it works

Take the curve f(x) = x². From x = 1 to x = 3, the average rate of change is (9 − 1) ÷ (3 − 1) = 8 ÷ 2 = 4. From x = 3 to x = 5 it is (25 − 9) ÷ 2 = 8. On a curve the answer depends on which two points you pick, because the steepness keeps changing. That is exactly the problem the rest of this course solves.

A rate always carries units: the units of y divided by the units of x. The slope of a distance-time graph is a speed in km/h. The slope of a cost-quantity graph is dollars per item. A slope with no units has lost half its meaning.

Example: Statistics Canada's census counted 35,151,728 people in 2016 and 36,991,981 in 2021. The average rate of change of Canada's population over those five years is (36,991,981 − 35,151,728) ÷ (2021 − 2016) = 1,840,253 ÷ 5, about 368,000 people per year. That single number is honest but incomplete. It cannot tell you whether growth sped up or slowed within the period, for example during 2020, when border closures cut immigration. To see change at a moment, you need the derivative.

## Watch out for

The most common confusion is between a value and a rate. Slope compares changes, not sizes: a company with enormous revenue can have a negative slope if that revenue is shrinking, and a tiny town can have a steep positive slope if it is booming. Also keep the order consistent: subtract both y values and both x values in the same direction.

## Questions

Type: short
Q: What is the slope of the line through (1, 4) and (3, 10)?
A: 3
Choices: 6 ; 2 ; 1/3
Why: (10 − 4) ÷ (3 − 1) = 6 ÷ 2 = 3.

Type: short
Q: What is the slope of y = 3x + 2?
A: 3
Choices: 2 ; 5 ; 3x
Why: In y = mx + b, the slope is m, the number multiplying x.

Type: short
Q: For f(x) = x², what is the average rate of change from x = 1 to x = 3?
A: 4
Choices: 8 ; 2 ; 9
Why: (9 − 1) ÷ (3 − 1) = 8 ÷ 2 = 4.

Type: short
Q: What is the line joining two points on a curve called?
A: A secant line
Also: secant
Choices: A tangent line ; An asymptote ; A normal line
Why: Its slope is the average rate of change between the two points.

Type: short
Q: A town grew from 20,000 people in 2000 to 26,000 in 2015. What was its average rate of change?
A: 400 people per year
Also: 400 ; 400 per year
Choices: 6,000 people per year ; 1,300 people per year ; 4,000 people per year
Why: 6,000 people ÷ 15 years = 400 people per year.

Type: short
Q: The line through (2, 8) and (5, 2) has what slope?
A: −2
Also: -2
Choices: 2 ; −1/2 ; −6
Why: (2 − 8) ÷ (5 − 2) = −6 ÷ 3 = −2, so the line falls.

Type: short
Q: The slope of a distance (km) versus time (h) graph has which units?
A: Kilometres per hour
Also: km/h ; km per hour
Choices: Hours per kilometre ; Kilometres ; Kilometre-hours
Why: Units of a rate are units of y divided by units of x.

Type: short
Q: Canada grew by 1,840,253 people from 2016 to 2021. About what was the average yearly change?
A: About 368,000 people per year
Also: 368,000 ; 368050 ; about 368,000
Choices: About 1.84 million per year ; About 184,000 per year ; About 920,000 per year
Why: 1,840,253 ÷ 5 years is about 368,050 people per year.
