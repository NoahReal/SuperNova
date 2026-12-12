---
id: base-rates-bayes-2
title: Independent events, Conditional probability and Bayes theorem
unit: base-rates-bayes
visuals: cmap:Independent events ; Conditional probability ; Bayes theorem ; Base rate neglect ; False positives ; Sensitivity vs specificity | links
builds_on: base-rates-bayes-1
---

## Why it matters

In this lesson: Independent events, Conditional probability, Bayes theorem, Base rate neglect, False positives and Sensitivity vs specificity.

## The basic idea

When are two events independent? When knowing one occurred does not change the probability of the other, so P(A and B) = P(A) times P(B).

What does P(A given B) mean? The probability of A once B is known to have occurred.

What does Bayes' theorem do? It updates a prior probability using new evidence: P(H given E) = P(E given H) P(H) / P(E).

What is base rate neglect? Ignoring how common something is when judging probability from specific evidence.

Why do accurate tests for rare conditions yield many false positives? When the base rate is tiny, even a small false positive rate applies to a huge healthy population.

What do sensitivity and specificity measure? Sensitivity is the share of actual positives detected; specificity is the share of actual negatives correctly cleared.

## How it works

Independent events: Multiplying works only if there is no dependency.

Conditional probability: It restricts the sample space to cases where B is true: P(A and B) divided by P(B).

Bayes theorem: The posterior depends on both how likely the evidence is under the hypothesis and the base rate.

Base rate neglect: People focus on the test result and forget the background frequency.

False positives: True positives come from a small group while false positives come from a large one.

Sensitivity vs specificity: They are properties of the test.

## Watch out for

Independent events: People wrongly treat dependent events as independent, as in the gambler's fallacy.

Conditional probability: P(A given B) is not equal to P(B given A), the root of many errors.

Bayes theorem: Ignoring a low prior leads to overconfidence in surprising evidence.

Base rate neglect: A rare disease with an accurate test still gives mostly false positives.

False positives: Positive predictive value depends on prevalence, not just accuracy.

Sensitivity vs specificity: Neither alone tells you how likely a positive result is correct.

## Questions

Type: recall
Q: When are two events independent?
A: When knowing one occurred does not change the probability of the other, so P(A and B) = P(A) times P(B).
Choices: As sample size grows, the sample average approaches the true expected value. ; Each flip is independent, so past outcomes carry no information about the next.
Why: Multiplying works only if there is no dependency. People wrongly treat dependent events as independent, as in the gambler's fallacy.

Type: recall
Q: What does P(A given B) mean?
A: The probability of A once B is known to have occurred.
Choices: When the condition is rare, healthy people vastly outnumber sick ones, so even a small false-positive rate produces many false alarms. ; The number of pairs grows quickly, 253 pairs with 23 people.
Why: It restricts the sample space to cases where B is true: P(A and B) divided by P(B). P(A given B) is not equal to P(B given A), the root of many errors.

Type: recall
Q: What does Bayes' theorem do?
A: It updates a prior probability using new evidence: P(H given E) = P(E given H) P(H) / P(E).
Choices: Start with a prior, observe evidence, apply the likelihood, get the posterior. ; Sensitivity is the share of actual positives detected, specificity is the share of actual negatives correctly cleared.
Why: The posterior depends on both how likely the evidence is under the hypothesis and the base rate. Ignoring a low prior leads to overconfidence in surprising evidence.

Type: recall
Q: What is base rate neglect?
A: Ignoring how common something is when judging probability from specific evidence.
Choices: Each flip is independent, so past outcomes carry no information about the next. ; Sensitivity is the share of actual positives detected, specificity is the share of actual negatives correctly cleared.
Why: People focus on the test result and forget the background frequency. A rare disease with an accurate test still gives mostly false positives.

Type: recall
Q: Why do accurate tests for rare conditions yield many false positives?
A: When the base rate is tiny, even a small false positive rate applies to a huge healthy population.
Choices: Confusing the probability of the evidence given innocence with the probability of innocence given the evidence. ; As sample size grows, the sample average approaches the true expected value.
Why: True positives come from a small group while false positives come from a large one. Positive predictive value depends on prevalence, not just accuracy.

Type: recall
Q: What do sensitivity and specificity measure?
A: Sensitivity is the share of actual positives detected, specificity is the share of actual negatives correctly cleared.
Choices: When the base rate is tiny, even a small false positive rate applies to a huge healthy population. ; The number of pairs grows quickly, 253 pairs with 23 people.
Why: They are properties of the test. Neither alone tells you how likely a positive result is correct.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Independent events, Conditional probability, Bayes theorem, Base rate neglect).
Model: When are two events independent? When knowing one occurred does not change the probability of the other, so P(A and B) = P(A) times P(B). What does P(A given B) mean? The probability of A once B is known to have occurred. What does Bayes' theorem do? It updates a prior probability using new evidence: P(H given E) = P(E given H) P(H) / P(E).

Type: explain
Q: Compare Independent events and Conditional probability. What is each one, and what is the key difference between them?
Model: When are two events independent? When knowing one occurred does not change the probability of the other, so P(A and B) = P(A) times P(B). What does P(A given B) mean? The probability of A once B is known to have occurred.

Type: explain
Q: Compare Bayes theorem and Base rate neglect. What is each one, and what is the key difference between them?
Model: What does Bayes' theorem do? It updates a prior probability using new evidence: P(H given E) = P(E given H) P(H) / P(E). What is base rate neglect? Ignoring how common something is when judging probability from specific evidence.
