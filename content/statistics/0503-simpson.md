---
id: simpson
title: Simpson's paradox and confounders
unit: relationships
visuals: photo:Simpson's paradox | cmap:Simpson's paradox ; Confounding variables ; Stratifying ; Aggregation ; Lurking variables
photo_from: probability-statistics-decision/sampling-correlation-cau-1
builds_on: regression
---

## Why it matters

A treatment can be better in every group and worse overall. Simpson's paradox shows why you must look at how data is grouped before drawing conclusions.

## The basic idea

Simpson's paradox happens when a trend in several groups reverses when the groups are combined. It is caused by a confounding variable that is unevenly spread across the groups.

The fix is to stratify: compare like with like within each group, and think carefully about which grouping reflects the real causal story.

## How it works

In a famous 1986 kidney stone study, treatment A had higher success than B for small stones and for large stones separately, yet B looked better overall. Why? Doctors used A mostly for the harder large stones, which have lower success rates whatever the treatment. Stone size was the confounder.

Combining the groups mixed a difficulty effect into the treatment comparison.

## A closer look

In 1973 the University of California, Berkeley seemed to admit men to graduate school at a higher rate than women. Analysed department by department, most departments admitted women at similar or higher rates. Women had applied more often to highly competitive departments with low admission rates for everyone. The aggregate hid the real pattern.

## Watch out for

Simpson's paradox does not mean the overall number is always wrong; the right comparison depends on the causal question being asked.
## Questions

Type: recall
Q: What is Simpson's paradox?
A: A trend that appears in each of several groups reverses when the groups are combined.
Why: Caused by a confounder.

Type: recall
Q: In the kidney stone study, why did treatment B look better overall even though A was better in each group?
A: A was used more for large stones, which are harder to treat, so stone size confounded the comparison.
Why: Unequal mix.

Type: recall
Q: What explained Berkeley's 1973 admissions numbers?
A: Women applied more to very competitive departments; department by department, women were admitted at similar or higher rates.
Why: Aggregation hid it.

Type: recall
Q: How do you guard against Simpson's paradox?
A: Stratify: compare like with like within groups, considering the confounding variable.
Why: Check the groupings.

Type: explain
Q: In two to four sentences of your own, explain simpson's paradox and confounders, with one specific example.
Model: Simpson's paradox happens when a trend in several groups reverses when the groups are combined. It is caused by a confounding variable that is unevenly spread across the groups.
