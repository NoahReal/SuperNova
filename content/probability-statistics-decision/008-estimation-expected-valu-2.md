---
id: estimation-expected-valu-2
title: Standard deviation, the bell curve and the central limit theorem
unit: estimation-expected-valu
visuals: cmap:Standard deviation ; Normal distribution ; Central limit theorem ; Standard error ; Expected value ; Risk vs uncertainty | links
builds_on: estimation-expected-valu-1
sources: Central limit theorem, Wikipedia => https://en.wikipedia.org/wiki/Central_limit_theorem ;; Standard error, Wikipedia => https://en.wikipedia.org/wiki/Standard_error ;; Galton board, Wikipedia => https://en.wikipedia.org/wiki/Galton_board ;; Knightian uncertainty, Wikipedia => https://en.wikipedia.org/wiki/Knightian_uncertainty
---

## Why it matters

In this lesson: standard deviation, the normal distribution, the central limit theorem, standard error, expected value, and risk versus uncertainty.

Test scores, manufacturing tolerances, polls and investment returns are all described with these ideas. If you know what a standard deviation is and why averages behave so nicely, you can read most statistics in the news without a formula sheet.

## The basic idea

The **expected value**, or mean, tells you the centre. The **standard deviation** tells you how spread out the values are around it. A class where everyone scores between 70 and 80 has a small standard deviation; one with scores from 30 to 100 has a large one.

The **normal distribution** is the bell curve: symmetric, with most values near the middle and fewer far out. It shows up so often because of the **central limit theorem**: when you add up or average many independent random effects, the result is close to normal, whatever shape each single effect had.

The **standard error** is the standard deviation of a sample average, not of the data. It equals the standard deviation divided by the square root of the sample size, so averages from bigger samples bounce around less.

Finally, the economist Frank Knight in 1921 split **risk**, where you know the odds (a dice game), from **uncertainty**, where you cannot know them (whether a new technology will catch on). Expected value works well for risk but can give false confidence under uncertainty.

## How it works

Example: Roll one fair die. Every face from 1 to 6 is equally likely, so the distribution is flat, not a bell. The mean is 3.5 and the standard deviation is about 1.71. Now roll 30 dice and average them, again and again. Those averages pile up in a bell shape around 3.5. Their spread is the standard error: 1.71 ÷ √30 = 1.71 ÷ 5.48 ≈ 0.31. So about 95 percent of the 30-dice averages land within 2 × 0.31 of 3.5, roughly between 2.9 and 4.1. Francis Galton showed the same effect in the 1870s with his "bean machine": balls bounce left or right off rows of pins, and the pile at the bottom forms a bell curve.

## Watch out for

Don't confuse standard deviation with standard error. The standard deviation of people's heights does not shrink if you measure more people; the standard error of the average height does. If a report gives a tiny "±" value, check which one it is.

## Questions

Type: short
Q: What does standard deviation measure?
A: How spread out values are around the mean
Also: spread ; variability of the data
Choices: The centre of the data ; The most common value ; The chance the mean is correct
Why: A small standard deviation means values cluster close to the mean.

Type: short
Q: What does the central limit theorem say about averages of many independent values?
A: Their distribution is close to normal
Also: they form a bell curve ; approximately normal
Choices: They are always exactly equal to the mean ; They follow the shape of the original data ; They become more spread out
Why: Averaging smooths out the original shape into a bell curve.

Type: short
Q: How do you calculate the standard error of a mean?
A: Standard deviation divided by the square root of n
Also: SD / √n ; s / √n
Choices: Standard deviation times n ; Standard deviation divided by n squared ; Mean divided by n
Why: Larger samples give more stable averages, shrinking with √n.

Type: short
Q: A die has a standard deviation of about 1.71. What is the standard error of the average of 30 dice?
A: About 0.31
Also: 0.31
Choices: About 1.71 ; About 0.06 ; About 5.48
Why: 1.71 ÷ √30 = 1.71 ÷ 5.48 ≈ 0.31.

Type: short
Q: Which economist distinguished risk from uncertainty in 1921?
A: Frank Knight
Also: Knight
Choices: John Maynard Keynes ; Milton Friedman ; Adam Smith
Why: Knight argued profit comes from bearing uncertainty that cannot be measured.

Type: short
Q: Betting on a fair coin involves which: risk or uncertainty?
A: Risk
Choices: Uncertainty ; Neither ; Both equally
Why: The probabilities are known exactly, which is Knight's definition of risk.

Type: short
Q: What device did Francis Galton build to show a bell curve forming?
A: A bean machine
Also: Galton board ; quincunx
Choices: A slot machine ; A roulette wheel ; An abacus
Why: Balls bouncing off rows of pins pile up in a bell shape.
