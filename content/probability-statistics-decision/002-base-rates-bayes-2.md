---
id: base-rates-bayes-2
title: Conditional probability, Bayes' theorem and reading a medical test
unit: base-rates-bayes
visuals: photo:False positives and false negatives | links
builds_on: base-rates-bayes-1
sources: Sensitivity and specificity, Wikipedia => https://en.wikipedia.org/wiki/Sensitivity_and_specificity ;; Bayes' theorem, Wikipedia => https://en.wikipedia.org/wiki/Bayes%27_theorem ;; Conditional probability, Wikipedia => https://en.wikipedia.org/wiki/Conditional_probability ;; Positive and negative predictive values, Wikipedia => https://en.wikipedia.org/wiki/Positive_and_negative_predictive_values
---

## Why it matters

In this lesson: independent events, conditional probability, Bayes' theorem, base rate neglect, false positives, and sensitivity versus specificity.

Sooner or later you or someone you love will get a surprising test result. Knowing how to read it, calmly and correctly, matters more than almost any formula in a statistics course. The same reasoning applies to spam filters, airport screening and fraud alerts.

## The basic idea

Two events are **independent** when knowing one happened does not change the chance of the other. Only then can you multiply: P(A and B) = P(A) × P(B). Two dice are independent; rain and carrying an umbrella are not.

**Conditional probability**, written P(A | B), is the chance of A once you know B happened. You shrink your world to the cases where B is true: P(A | B) = P(A and B) ÷ P(B). The big trap is that P(A | B) is not the same as P(B | A). The chance that a person who has measles has a fever is high; the chance that a person with a fever has measles is low.

A test has two accuracy numbers. **Sensitivity** is the share of sick people it correctly flags. **Specificity** is the share of healthy people it correctly clears. Neither tells you directly what you want to know: if I test positive, how likely am I to be sick? That answer, the positive predictive value, depends on how common the condition is. **Bayes' theorem** links them: P(sick | positive) = P(positive | sick) × P(sick) ÷ P(positive).

## How it works

The easiest way to use Bayes is to count imaginary people instead of juggling formulas.

Example: The psychologist Gerd Gigerenzer gave doctors a screening problem like this. A condition affects 1 percent of people. The test has 90 percent sensitivity and a 9 percent false positive rate. Picture 1,000 people. Ten are sick, and the test catches 9 of them. Of the 990 healthy people, 9 percent, about 89, also test positive. So 9 + 89 = 98 people test positive, and only 9 of them are sick: 9 ÷ 98 is about 9 percent. Many doctors guessed 80 or 90 percent. When the same numbers were given as counts of people, far more answered correctly.

## Watch out for

A false positive is not a broken test. It is what happens when a small error rate is applied to a huge healthy group. That is why a positive screening result usually leads to a second, different test, not straight to treatment.

## Questions

Type: short
Q: When can you multiply P(A) × P(B) to get the chance that both happen?
A: When A and B are independent
Also: independent ; if they are independent
Choices: When A and B are mutually exclusive ; When A is more likely than B ; Whenever both are below 0.5
Why: Multiplying assumes one event tells you nothing about the other.

Type: short
Q: What is the formula for P(A | B)?
A: P(A and B) ÷ P(B)
Also: P(A and B) / P(B)
Choices: P(A) × P(B) ; P(B and A) ÷ P(A) ; P(A) + P(B)
Why: You restrict attention to the cases where B happened.

Type: short
Q: What does a test's sensitivity measure?
A: The share of sick people it correctly flags
Also: true positive rate ; share of actual positives detected
Choices: The share of healthy people it clears ; The share of positives who are sick ; How common the disease is
Why: Sensitivity is about catching real cases.

Type: short
Q: What does a test's specificity measure?
A: The share of healthy people it correctly clears
Also: true negative rate ; share of actual negatives cleared
Choices: The share of sick people it catches ; The share of negatives who are healthy ; The price of the test
Why: High specificity means few false alarms among healthy people.

Type: short
Q: In Gigerenzer's example of 1,000 people, how many test positive in total?
A: About 98
Also: 98
Choices: About 9 ; About 90 ; About 900
Why: 9 true positives plus about 89 false positives make about 98.

Type: short
Q: In that example, about what chance does a person who tests positive have of being sick?
A: About 9 percent
Also: 9% ; about 9% ; 9 percent
Choices: About 90 percent ; About 50 percent ; About 1 percent
Why: Only 9 of the 98 positives are real cases.

Type: short
Q: Which trap does the example "fever given measles versus measles given fever" show?
A: Confusing P(A | B) with P(B | A)
Also: reversing a conditional probability ; inverse fallacy
Choices: Assuming independence ; The gambler's fallacy ; Survivorship bias
Why: The two conditional probabilities can be wildly different.
