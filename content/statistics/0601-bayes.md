---
id: bayes
title: Base rates and Bayes' theorem
unit: decisions
visuals: photo:False positives and false negatives | cmap:Base rate ; False positives ; Bayes' theorem ; Prior and posterior ; Updating beliefs
photo_from: probability-statistics-decision/base-rates-bayes-2
builds_on: experiments
---

## Why it matters

A test that is 99 percent accurate says you have a rare disease. The chance you actually have it may be under 10 percent. Understanding why is one of the most useful things statistics can teach.

## The basic idea

The base rate is how common something is before any test. When a condition is rare, even an accurate test produces more false positives than true positives, because there are so many more healthy people to be wrong about.

Bayes' theorem, from the 18th-century minister Thomas Bayes, says how to update a belief with new evidence: the posterior (after) depends on the prior (before) and how much more likely the evidence is if the belief is true.

## How it works

Work it with counts. A disease affects 1 in 1,000 people. A test catches 99 percent of cases and wrongly flags 1 percent of healthy people. Test 100,000 people: 100 have the disease, and 99 test positive. Of 99,900 healthy people, 999 also test positive. So of 1,098 positives, only 99 are real: about 9 percent.

That is why screening for rare conditions is followed by a second, different test, and why doctors care about who is being tested: in people with symptoms, the base rate is far higher.

## A closer look

Ignoring base rates has wrecked lives in court. In the 1999 case of Sally Clark in England, an expert claimed the chance of two cot deaths in one family was 1 in 73 million, wrongly treating them as independent and ignoring how rare double murder is too. She was convicted of murder; the conviction was overturned in 2003, and the Royal Statistical Society publicly criticised the evidence.

## Watch out for

Thinking in natural frequencies, '99 out of 1,098', instead of percentages makes Bayes problems far easier for almost everyone.
## Questions

Type: recall
Q: A disease affects 1 in 100 people. A test catches 90 percent of cases and falsely flags 10 percent of healthy people. Out of 1,000 people tested, how many true positives and false positives would you expect?
A: About 9 true positives and 99 false positives.
Why: 10 sick × 0.9 = 9; 990 healthy × 0.1 = 99.

Type: short
Q: Using those numbers (9 true and 99 false positives), roughly what is the chance a positive result is correct?
A: About 8 percent (9 out of 108).
Also: about 8% ; 8 percent ; 9/108
Why: The base rate dominates.

Type: recall
Q: What is a base rate?
A: How common something is in the population before considering specific evidence.
Why: The prior.

Type: recall
Q: Why do screening programmes follow a positive result with a second test?
A: For rare conditions, most first-test positives are false, so a different test confirms them.
Why: Base rates.

Type: explain
Q: In two to four sentences of your own, explain base rates and Bayes' theorem, with one specific example.
Model: The base rate is how common something is before any test. When a condition is rare, even an accurate test produces more false positives than true positives, because there are so many more healthy people to be wrong about.
