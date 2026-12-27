---
id: correlation
title: Correlation is not causation
unit: relationships
visuals: cmap:Correlation ; Correlation coefficient ; Confounding ; Reverse causation ; Coincidence
builds_on: p-hacking
sources: Correlation does not imply causation, Wikipedia => https://en.wikipedia.org/wiki/Correlation_does_not_imply_causation ;; Pearson correlation coefficient, Wikipedia => https://en.wikipedia.org/wiki/Pearson_correlation_coefficient ;; Chocolate Consumption, Cognitive Function, and Nobel Laureates, New England Journal of Medicine => https://www.nejm.org/doi/full/10.1056/NEJMon1211064 ;; Women's Health Initiative, Wikipedia => https://en.wikipedia.org/wiki/Women%27s_Health_Initiative
---

## Why it matters

In this lesson: the correlation coefficient r, confounders, reverse causation, coincidence and curved relationships.

Ice cream sales rise and fall with drownings. Countries that eat more chocolate win more Nobel Prizes. Correlations are everywhere, and treating them as causes is one of the most common reasoning errors in news, medicine and business.

## The basic idea

**Correlation** measures how closely two variables move together in a straight line. The **correlation coefficient r** runs from -1 (a perfect downward line) through 0 (no straight-line pattern) to +1 (a perfect upward line). Height and weight in adults have a moderate positive correlation: taller people tend to be heavier, with plenty of exceptions.

A correlation, even a strong one, can appear without one thing causing the other. There are three main ways that happens.

## How it works

A **confounder** is a third factor that drives both variables. Hot weather sends ice cream sales up and also sends more people swimming, so drownings rise too. Ice cream does not cause drowning.

**Reverse causation** means the arrow runs the other way. Poor sleep and stress are linked, but stress may cause poor sleep rather than the reverse, or both.

**Coincidence** is the third. Compare enough variables and some will line up by chance, like a US state's margarine consumption tracking its divorce rate.

Correlation also only measures straight-line patterns. For the points (-2, 4), (-1, 1), (0, 0), (1, 1) and (2, 4), y is exactly x squared, a perfect relationship, yet r = 0, because the curve goes down and then up.

Example: In 2012 the cardiologist Franz Messerli published a note in the New England Journal of Medicine comparing chocolate eaten per person with Nobel laureates per 10 million people in 23 countries. He found r = 0.791, with Switzerland near the top on both. Squaring r gives about 0.63, so chocolate "explained" about 63 percent of the variation in Nobel counts. Messerli wrote it half in jest. The likely confounder is national wealth: rich countries both buy more chocolate and fund more research.

The stakes can be real. For decades, observational studies found that women taking hormone replacement therapy had fewer heart attacks. Those women also tended to be wealthier and healthier. When the Women's Health Initiative, a large randomised trial, reported in 2002, the therapy did not prevent heart disease and slightly raised some risks.

## Watch out for

"Correlation is not causation" is not the same as "correlation means nothing". A correlation is evidence worth investigating. The link between smoking and lung cancer began as a correlation and was confirmed by many independent kinds of evidence, including dose-response patterns and laboratory studies.

## Questions

Type: short
Q: What does a correlation coefficient of r = -1 mean?
A: A perfect downward straight-line relationship
Also: perfect negative correlation
Choices: No relationship at all ; A perfect upward line ; A weak downward trend
Why: r runs from -1 to +1, and the sign gives the direction.

Type: short
Q: Ice cream sales and drownings rise together. What is the most likely explanation?
A: A confounder, hot weather, drives both
Also: confounding ; hot weather ; a third variable
Choices: Ice cream causes drowning ; Drowning causes ice cream sales ; Pure coincidence
Why: Summer heat raises both swimming and ice cream eating.

Type: short
Q: What is reverse causation?
A: When the supposed effect actually causes the supposed cause
Also: the arrow runs the other way
Choices: When two variables are unrelated ; When a third factor drives both ; When the correlation is negative
Why: The direction of cause is the opposite of what was assumed.

Type: short
Q: In Messerli's 2012 study, what was the correlation between chocolate eaten and Nobel laureates?
A: About 0.79
Also: 0.791 ; r = 0.79
Choices: About 0.19 ; About -0.79 ; Exactly 1
Why: A strong correlation, most likely driven by national wealth.

Type: short
Q: If r = 0.79, about what share of the variation does the straight line explain?
A: About 63 percent
Also: 63% ; 0.63
Choices: About 79 percent ; About 89 percent ; About 40 percent
Why: The share explained is r squared: 0.79 x 0.79 is about 0.63.

Type: short
Q: Data follow y = x squared from x = -2 to 2. What is r?
A: 0
Also: zero
Choices: 1 ; -1 ; 0.5
Why: r only detects straight lines, and this curve falls and then rises.

Type: short
Q: Which 2002 randomised trial showed hormone therapy did not prevent heart disease?
A: The Women's Health Initiative
Also: WHI ; Women's Health Initiative
Choices: The Framingham Heart Study ; The Nurses' Health Study ; The Human Genome Project
Why: Randomisation removed the wealth and health differences that had fooled earlier observational studies.

Type: explain
Q: Why do researchers believe smoking causes lung cancer even though it began as a correlation?
Model: Many independent kinds of evidence point the same way: risk rises with the amount smoked, falls after quitting, and tobacco chemicals damage DNA in the lab. A confounder would have to explain all of those patterns at once, which is implausible.
Why: Causation is built from several converging lines of evidence, not a single correlation.
