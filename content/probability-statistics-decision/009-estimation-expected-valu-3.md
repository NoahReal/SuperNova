---
id: estimation-expected-valu-3
title: Variance and risk, Fat tails and Kelly criterion
unit: estimation-expected-valu
visuals: cmap:Variance and risk ; Fat tails ; Kelly criterion ; Overfitting ; Bias-variance trade-off | links
builds_on: estimation-expected-valu-2
---

## Why it matters

In this lesson: Variance and risk, Fat tails, Kelly criterion, Overfitting and Bias-variance trade-off.

## The basic idea

Why do investors care about variance? It measures how widely outcomes vary, a common proxy for risk.

What are fat tails? Distributions where extreme events are far more likely than a normal curve predicts.

What does the Kelly criterion suggest? Bet a fraction of your bankroll proportional to your edge to maximize long-run growth.

What is overfitting? A model fits noise in the training data and performs worse on new data.

What is the bias-variance trade-off? Simple models have high bias but low variance; complex models have low bias but high variance.

## How it works

Variance and risk: Higher variance means less predictable returns.

Fat tails: Rare big shocks dominate outcomes.

Kelly criterion: It balances growth against the risk of ruin.

Overfitting: Complex models can memorize rather than generalize.

Bias-variance trade-off: Total error combines both plus noise.

## Watch out for

Variance and risk: Variance treats upside and downside surprises alike.

Fat tails: Models assuming normality underprice crashes.

Kelly criterion: It requires accurate probability estimates; errors make full Kelly too aggressive.

Overfitting: Cross-validation and simpler models reduce it.

Bias-variance trade-off: The best model balances them for the data size at hand.

## Questions

Type: recall
Q: Why do investors care about variance?
A: It measures how widely outcomes vary, a common proxy for risk.
Choices: The probability-weighted average of all possible outcomes. ; The distribution of sample means approaches a normal distribution as sample size grows, regardless of the original shape.
Why: Higher variance means less predictable returns. Variance treats upside and downside surprises alike.

Type: recall
Q: What are fat tails?
A: Distributions where extreme events are far more likely than a normal curve predicts.
Choices: When data are skewed or have outliers, because the median is not pulled by extremes. ; A model fits noise in the training data and performs worse on new data.
Why: Rare big shocks dominate outcomes. Models assuming normality underprice crashes.

Type: recall
Q: What does the Kelly criterion suggest?
A: Bet a fraction of your bankroll proportional to your edge to maximize long-run growth.
Choices: When data are skewed or have outliers, because the median is not pulled by extremes. ; Bet the fraction of bankroll equal to edge divided by odds, maximising long-run growth.
Why: It balances growth against the risk of ruin. It requires accurate probability estimates, errors make full Kelly too aggressive.

Type: recall
Q: What is overfitting?
A: A model fits noise in the training data and performs worse on new data.
Choices: Multiply each outcome by its probability and sum. ; Bet a fraction of your bankroll proportional to your edge to maximize long-run growth.
Why: Complex models can memorize rather than generalize. Cross-validation and simpler models reduce it.

Type: recall
Q: What is the bias-variance trade-off?
A: Simple models have high bias but low variance, complex models have low bias but high variance.
Choices: Bet the fraction of bankroll equal to edge divided by odds, maximising long-run growth. ; Break a question into factors you can roughly estimate and multiply them, errors tend to cancel.
Why: Total error combines both plus noise. The best model balances them for the data size at hand.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Variance and risk, Fat tails, Kelly criterion, Overfitting).
Model: Why do investors care about variance? It measures how widely outcomes vary, a common proxy for risk. What are fat tails? Distributions where extreme events are far more likely than a normal curve predicts. What does the Kelly criterion suggest? Bet a fraction of your bankroll proportional to your edge to maximize long-run growth.

Type: explain
Q: Compare Variance and risk and Fat tails. What is each one, and what is the key difference between them?
Model: Why do investors care about variance? It measures how widely outcomes vary, a common proxy for risk. What are fat tails? Distributions where extreme events are far more likely than a normal curve predicts.

Type: explain
Q: Compare Kelly criterion and Overfitting. What is each one, and what is the key difference between them?
Model: What does the Kelly criterion suggest? Bet a fraction of your bankroll proportional to your edge to maximize long-run growth. What is overfitting? A model fits noise in the training data and performs worse on new data.
