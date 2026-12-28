---
id: core-ideas-iii-3
title: Comparing groups and reading regression output
unit: core-ideas-iii
visuals: photo:Least squares | links
builds_on: core-ideas-iii-2
sources: 11 Introduction: The Chi-Square Distribution, OpenStax Statistics => https://openstax.org/books/statistics/pages/11-introduction ;; 11.3 Chi-Square Test of Independence, Penn State STAT 200 => https://online.stat.psu.edu/stat200/book/export/html/230 ;; 12.3 The Regression Equation, OpenStax Introductory Statistics => https://openstax.org/books/introductory-statistics/pages/12-3-the-regression-equation
---

## Why it matters

In this lesson: two-sample tests, paired data, chi-square tests, ANOVA, regression output, residuals, least squares and multiple regression.

Most real questions compare groups or explain one number with others: does the new ad sell more, did training raise scores, how much does price affect demand once season is accounted for? Picking the right test is half the job, and exams test exactly that choice.

## The basic idea

The kind of data and the design of the study decide the test.

A **two-sample t-test** compares the means of two independent groups, such as customers who saw ad A and those who saw ad B. A **paired** test is used when measurements are linked, such as the same employees before and after training; you analyze the differences, which removes person-to-person variation and makes the test more sensitive. **ANOVA** checks whether three or more group means differ. A **chi-square test** of independence asks whether two categorical variables are associated, by comparing observed counts with the counts you would expect if there were no link.

## How it works

Regression fits a line by **least squares**: it chooses the line that makes the sum of squared **residuals** as small as possible. A residual is observed minus predicted, y - y-hat. **R-squared** is the share of the variation in y explained by the model; for one predictor it equals r squared. **Multiple regression** adds more predictors so you can estimate one variable's effect while holding the others constant.

Example: A store tests a new ad on 200 customers: 120 see the new ad and 80 the old one. Overall 60 of the 200 buy, a 30% rate. If ad and buying were unrelated, the expected number of buyers among the 120 new-ad viewers would be 120 x 60 / 200 = 36. Suppose 45 actually bought. That cell adds (observed - expected) squared / expected = (45 - 36) squared / 36 = 81 / 36 = 2.25 to the chi-square statistic. The test adds such pieces for every cell and compares the total to the chi-square distribution.

## Watch out for

Do not use a two-sample test on paired data. If the same 20 workers are measured before and after training, treating the two columns as separate groups ignores that each worker is compared with themselves, and a real improvement can be lost in the noise between people.

## Questions

Type: short
Q: You measure 25 patients' blood pressure before and after a drug. Which test fits?
A: A paired t-test
Also: paired test ; matched pairs t-test
Choices: A two-sample t-test ; A chi-square test ; ANOVA
Why: The same people are measured twice, so you analyze each person's difference.

Type: short
Q: You compare average sales across four regions. Which test fits?
A: ANOVA
Also: analysis of variance ; one-way ANOVA
Choices: A paired t-test ; A chi-square test ; A one-sample t-test
Why: ANOVA tests whether three or more group means differ.

Type: short
Q: Is gender associated with preferred phone brand? Which test fits?
A: A chi-square test of independence
Also: chi-square ; chi-square test
Choices: A two-sample t-test ; Simple regression ; A paired t-test
Why: Both variables are categorical, so you compare counts.

Type: short
Q: A model predicts 50 for a point whose actual value is 46. What is the residual?
A: -4
Choices: 4 ; 96 ; -46
Why: Residual = observed - predicted = 46 - 50 = -4.

Type: short
Q: What does least squares minimize?
A: The sum of squared residuals
Also: sum of squared errors
Choices: The sum of the x-values ; The number of outliers ; The slope
Why: Squaring stops positive and negative residuals from cancelling out.

Type: short
Q: A simple regression has R-squared = 0.64. What share of the variation in y does it explain?
A: 64%
Also: 0.64 ; 64 percent
Choices: 80% ; 36% ; 8%
Why: R-squared is the share explained; here r would be 0.8 or -0.8.

Type: short
Q: In a chi-square table, 100 of 400 people are in group A and 120 of the 400 said yes. What is the expected count of group A yes answers if there is no association?
A: 30
Choices: 25 ; 120 ; 40
Why: Expected = row total x column total / grand total = 100 x 120 / 400 = 30.

Type: explain
Q: Why would a company use multiple regression instead of simple regression to measure the effect of price on sales?
Model: Sales also depend on things like season and advertising, which may move together with price. Multiple regression includes them, so the price coefficient shows the effect of price with those factors held constant, rather than mixing their effects in.
Why: Holding other variables constant reduces confounding in the estimate.
