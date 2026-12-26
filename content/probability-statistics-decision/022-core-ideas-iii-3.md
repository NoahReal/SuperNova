---
id: core-ideas-iii-3
title: Two-sample and paired tests, chi-square, ANOVA and regression output
unit: core-ideas-iii
visuals: photo:Least squares | links
builds_on: core-ideas-iii-2
photo_from: pre-course-statistics-probabilit/core-ideas-iii-3
sources: Student's t-test, Wikipedia => https://en.wikipedia.org/wiki/Student%27s_t-test ;; Chi-squared test, Wikipedia => https://en.wikipedia.org/wiki/Chi-squared_test ;; Analysis of variance, Wikipedia => https://en.wikipedia.org/wiki/Analysis_of_variance ;; Coefficient of determination, Wikipedia => https://en.wikipedia.org/wiki/Coefficient_of_determination
---

## Why it matters

In this lesson: two-sample tests, paired data, chi-square, ANOVA, regression output, residuals, least squares and multiple regression.

Choosing the right test is half the battle on a statistics exam and in real analysis. The same numbers can give a clear answer with one test and a muddled one with another, so you need to match the test to how the data were collected.

## The basic idea

A **two-sample t test** compares the means of two separate groups, such as customers who saw ad A and those who saw ad B. A **paired t test** is for linked measurements, such as before and after on the same people; it works on the differences, which removes the variation between individuals. **ANOVA** tests whether three or more group means differ, in one test, instead of running many t tests and inflating false positives. A **chi-square test** checks for an association between categorical variables by comparing observed counts with the counts expected if there were no association.

**Least squares** regression picks the line that minimizes the sum of squared **residuals**, where a residual is observed minus predicted. A residual plot with a pattern, like a curve or a funnel, signals a poor fit. In regression output, **R²** is the share of the variation in y explained by the model. **Multiple regression** uses several predictors at once, so each slope estimates the effect of one variable while holding the others constant, which helps control for confounders.

## How it works

Example: In 1908 William Gosset ("Student") illustrated his new test with a sleep study by Arthur Cushny and Alvin Peebles. Ten patients each took two sleeping drugs on different nights, and the extra hours of sleep were recorded. On average the second drug gave about 1.58 more hours than the first. Treat the data wrongly, as two separate groups of 10, and a two-sample t test gives t ≈ 1.86, with p ≈ 0.08: not significant at 0.05. Treat it correctly, as 10 paired differences, and the paired t test gives t ≈ 4.06, with p ≈ 0.003. Pairing removed the large differences between patients, some of whom simply slept more than others, leaving the drug effect clearly visible.

## Watch out for

R² does not tell you whether a model is right or whether x causes y. A curved relationship forced into a straight line can still have a decent R², and a high R² from observational data can come from a confounder. Check the residual plot and the study design.

## Questions

Type: short
Q: Which test compares the means of two separate, unrelated groups?
A: A two-sample t test
Also: two-sample t test ; independent samples t test
Choices: A paired t test ; A chi-square test ; Simple regression
Why: Separate groups call for the two-sample version.

Type: short
Q: When should you use a paired t test?
A: When measurements are linked, such as before and after on the same subjects
Also: before and after ; matched pairs ; same subjects measured twice
Choices: When the groups are independent ; When data are categorical ; When there are three groups
Why: Pairing analyses the differences and removes variation between subjects.

Type: short
Q: What does a chi-square test assess?
A: Association between categorical variables
Also: whether categorical variables are related
Choices: Differences between two means ; The slope of a line ; The spread of one variable
Why: It compares observed counts with those expected under no association.

Type: short
Q: Why use ANOVA instead of many t tests for four groups?
A: To avoid inflating the false-positive rate
Also: multiple comparisons ; to keep the Type I error rate at α
Choices: Because t tests need categorical data ; Because ANOVA needs fewer data ; Because t tests cannot use means
Why: Six separate t tests would raise the chance of a false alarm well above 5 percent.

Type: short
Q: What does least squares regression minimize?
A: The sum of squared residuals
Also: sum of squared errors ; squared residuals
Choices: The sum of the residuals ; The correlation ; The number of outliers
Why: Squaring stops positive and negative errors from cancelling.

Type: short
Q: In the sleep data, what p-value did the correct paired test give?
A: About 0.003
Also: 0.003 ; about 0.0028
Choices: About 0.08 ; About 0.5 ; About 0.03
Why: Pairing removed patient-to-patient variation, making the drug effect clear.

Type: short
Q: A model has R² = 0.64. What does that mean?
A: It explains 64 percent of the variation in y
Also: 64% of variation explained
Choices: It is correct 64 percent of the time ; The slope is 0.64 ; 64 percent of x causes y
Why: R² is the share of variance in the response accounted for by the model.

Type: explain
Q: Why did the sleep study give such different results with a paired test and a two-sample test?
Model: Patients varied a lot in how much they slept, and that variation swamps the drug difference when the two drugs are compared as separate groups. The paired test looks at each patient's own difference between drugs, cancelling out who is a long or short sleeper. With that noise removed, the consistent extra sleep from the second drug stands out.
Why: Matching the test to the design uses information the wrong test throws away.
