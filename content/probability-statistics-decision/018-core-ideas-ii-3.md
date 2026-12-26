---
id: core-ideas-ii-3
title: Standard error, hypothesis tests, errors and power
unit: core-ideas-ii
visuals: photo:Margin of error | links
builds_on: core-ideas-ii-2
photo_from: pre-course-statistics-probabilit/core-ideas-ii-3
sources: Type I and type II errors, Wikipedia => https://en.wikipedia.org/wiki/Type_I_and_type_II_errors ;; Power (statistics), Wikipedia => https://en.wikipedia.org/wiki/Power_(statistics) ;; Faster-than-light neutrino anomaly, Wikipedia => https://en.wikipedia.org/wiki/Faster-than-light_neutrino_anomaly ;; Higgs boson, Wikipedia => https://en.wikipedia.org/wiki/Higgs_boson
---

## Why it matters

In this lesson: standard error, confidence intervals, margin of error, hypothesis tests, p-values, significance levels, Type I and Type II errors and statistical power.

These ideas decide whether a drug gets approved, whether a factory batch is rejected and whether physicists announce a discovery. They are also the heart of most statistics exams.

## The basic idea

The **standard error** of the mean is σ ÷ √n, the standard deviation of the sample mean. A **confidence interval** is estimate ± margin of error, where the margin is a critical value times the standard error. For 95 percent confidence the critical value is about 1.96. To halve the margin you need about four times the sample, because of the square root.

A **hypothesis test** starts with a **null hypothesis**, the default claim of no effect. The **p-value** is the probability of results at least as extreme as yours if the null were true. If p falls below the **significance level**, often α = 0.05, you reject the null.

Two errors are possible. A **Type I error** rejects a true null, a false alarm; its rate is α. A **Type II error** fails to reject a false null, a missed effect; its rate is β. **Power** is 1 − β, the chance of detecting a real effect. Power rises with a bigger sample, a bigger true effect, less noise or a looser α. Lowering α to cut false alarms raises the chance of misses, unless you collect more data.

## How it works

Fields set α according to the cost of a false alarm.

Example: Particle physicists require "five sigma," a result 5 standard errors from what the null predicts, which corresponds to a one-sided p-value of about 0.0000003, or 1 in 3.5 million. CERN used that standard when it announced the Higgs boson on July 4, 2012. The strict rule exists for a reason. In 2011 the OPERA experiment in Italy reported neutrinos travelling faster than light, at a significance of about six sigma. Months later the team traced the result to a loose fibre-optic cable and a clock problem. Statistics measured chance error correctly; it could not catch a systematic fault in the equipment. A tiny p-value guards against luck, not against a broken setup.

## Watch out for

A 95 percent confidence interval does not mean there is a 95 percent chance the true value is inside this particular interval. The true value is fixed; your interval either contains it or not. The 95 percent describes how often the method works over many samples.

## Questions

Type: short
Q: What is the formula for the standard error of the mean?
A: σ ÷ √n
Also: sigma over root n ; s/√n ; SD divided by the square root of n
Choices: σ × n ; σ ÷ n ; σ²
Why: Averages vary less than single values, by a factor of √n.

Type: short
Q: What is a Type I error?
A: Rejecting a true null hypothesis
Also: a false alarm ; false positive
Choices: Failing to reject a false null ; Using the wrong sample size ; Calculating the p-value incorrectly
Why: You conclude there is an effect when there is none; its rate is α.

Type: short
Q: What is a Type II error?
A: Failing to reject a false null hypothesis
Also: a missed effect ; false negative
Choices: Rejecting a true null ; Rejecting the alternative ; Using α = 0.01
Why: A real effect goes undetected; its rate is β.

Type: short
Q: How is statistical power defined?
A: 1 − β
Also: one minus the Type II error rate ; the chance of detecting a real effect
Choices: α ; 1 − α ; β
Why: Power is the probability of correctly rejecting a false null.

Type: short
Q: What p-value roughly matches the five-sigma standard used for the Higgs boson?
A: About 1 in 3.5 million
Also: 0.0000003 ; about 3 in 10 million
Choices: About 1 in 20 ; About 1 in 1,000 ; About 1 in 100
Why: Physicists demand this level because false discoveries are costly.

Type: short
Q: What actually caused OPERA's faster-than-light neutrino result?
A: A loose fibre-optic cable
Also: a loose cable ; equipment fault ; faulty cable
Choices: Random chance ; A new law of physics ; A computer virus
Why: The error was systematic, which no p-value can detect.

Type: short
Q: Which change increases a test's power without raising the false-alarm rate?
A: A larger sample size
Also: more data ; bigger sample
Choices: A smaller sample ; Lowering α to 0.001 ; Adding more noise
Why: More data shrinks the standard error, making real effects easier to detect.

Type: explain
Q: Why does lowering the significance level from 0.05 to 0.01 make Type II errors more likely?
Model: A lower α demands stronger evidence before rejecting the null, so fewer false alarms happen. But real effects that produce moderate evidence will now fall short of the bar and go undetected. Unless you increase the sample size, you trade false positives for missed effects.
Why: Type I and Type II error rates pull against each other at a fixed sample size.
