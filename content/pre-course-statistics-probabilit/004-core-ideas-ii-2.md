---
id: core-ideas-ii-2
title: Correlation, regression and how samples go wrong
unit: core-ideas-ii
visuals: photo:Linear regression | links
builds_on: core-ideas-ii-1
sources: The Literary Digest, Wikipedia => https://en.wikipedia.org/wiki/The_Literary_Digest ;; 12.3 The Regression Equation, OpenStax Introductory Statistics => https://openstax.org/books/introductory-statistics/pages/12-3-the-regression-equation ;; 1.4 Experimental Design and Ethics, OpenStax Statistics => https://openstax.org/books/statistics/pages/1-4-experimental-design-and-ethics ;; 7.1 The Central Limit Theorem for Sample Means, OpenStax Statistics => https://openstax.org/books/statistics/pages/7-1-the-central-limit-theorem-for-sample-means-averages
---

## Why it matters

In this lesson: correlation vs causation, the regression slope, extrapolation, sampling bias, random sampling, random assignment, sampling distributions and the central limit theorem.

Businesses and governments make costly decisions from data. If the sample is biased or a correlation is mistaken for a cause, the money is wasted no matter how good the arithmetic is. This lesson is about getting the data and the reasoning right before the math.

## The basic idea

How data are collected decides what they can prove.

A **correlation** between two variables does not show that one causes the other: a third variable may drive both, or the cause may run the other way. Ice cream sales and drownings rise together because both rise in hot weather. Only a well-designed **experiment**, with **random assignment** of subjects to groups, spreads other factors evenly so a difference can be pinned on the treatment.

**Random sampling** gives every member of the population a known chance of selection, so the sample tends to look like the population and chance error can be measured. **Sampling bias** happens when the method systematically over- or under-represents part of the population. A bigger sample does not fix it.

## How it works

A regression line, y-hat = a + b x, predicts y from x. The **slope** b is the predicted change in y for each one-unit increase in x. **Extrapolation**, predicting beyond the range of x you observed, is risky because the straight-line pattern may not continue.

A **sampling distribution** is the distribution of a statistic, such as the sample mean, across all possible samples of the same size. The **central limit theorem** says that for large enough samples it is approximately normal, whatever the population's shape.

Example: In 1936 the magazine The Literary Digest mailed about 10 million ballots and got about 2.4 million back. It predicted that Alf Landon would beat President Franklin Roosevelt. Roosevelt won 46 of the 48 states. The Digest drew names largely from lists such as telephone and car owners, groups that leaned wealthier in the Depression, and the people who chose to reply differed from those who did not. George Gallup, polling far fewer people chosen more carefully, called the winner.

## Watch out for

A regression of weekly sales on advertising, y-hat = 20 + 3x (sales in thousands, x in thousands of dollars), fitted on budgets from $1,000 to $10,000, predicts 20 + 3 x 5 = 35 thousand in sales at $5,000. Plugging in $100,000 gives 320 thousand, but nothing in the data says the line holds that far out.

## Questions

Type: short
Q: Towns with more firefighters have more fire damage. What best explains this?
A: Bigger fires bring more firefighters
Also: reverse causation ; a third variable such as fire size
Choices: Firefighters cause damage ; It is a random coincidence ; The data must be wrong
Why: Fire size drives both, so the correlation says nothing about firefighters causing harm.

Type: short
Q: A regression line is y-hat = 20 + 3x. What does the 3 mean?
A: Each one-unit increase in x raises predicted y by 3
Also: the slope ; y rises 3 per unit of x
Choices: y is always 3 ; x is 3 times y ; The line starts at 3
Why: The slope is the predicted change in y per one-unit change in x.

Type: short
Q: Why was the 1936 Literary Digest poll wrong despite 2.4 million replies?
A: Its sample was biased
Also: sampling bias ; biased sample ; nonresponse bias
Choices: Its sample was too small ; Its arithmetic was wrong ; Voters changed their minds on election day
Why: A huge but unrepresentative sample still gives a biased answer.

Type: short
Q: What does random assignment do in an experiment?
A: Spreads other factors evenly across groups
Also: balances confounding factors ; makes groups comparable
Choices: Makes the sample represent the population ; Increases the sample size ; Removes the need for a control group
Why: Balanced groups let you credit the difference to the treatment.

Type: short
Q: Using y-hat = 20 + 3x, what is the predicted y when x = 5?
A: 35
Choices: 23 ; 100 ; 15
Why: 20 + 3 x 5 = 20 + 15 = 35.

Type: short
Q: What is a sampling distribution?
A: The distribution of a statistic across all possible samples of one size
Also: distribution of a sample statistic
Choices: The distribution of the raw data ; The list of people sampled ; The population's distribution
Why: It describes how a statistic like x-bar varies from sample to sample.

Type: explain
Q: Why doesn't collecting a larger sample fix sampling bias?
Model: Bias is a systematic error in who gets measured, so adding more people chosen the same way just repeats the same lean with more confidence. Only changing the method, such as using random sampling, removes it.
Why: The Literary Digest had millions of replies and was still badly wrong.
