---
id: core-ideas-ii-4
title: Practical significance, independence, mutually exclusive events and Bayes' rule
unit: core-ideas-ii
visuals: cmap:Practical significance ; Conditional probability ; Independence ; Mutually exclusive ; Bayes rule | links
builds_on: core-ideas-ii-3
photo_from: pre-course-statistics-probabilit/core-ideas-ii-4
sources: Naive Bayes spam filtering, Wikipedia => https://en.wikipedia.org/wiki/Naive_Bayes_spam_filtering ;; Mutual exclusivity, Wikipedia => https://en.wikipedia.org/wiki/Mutual_exclusivity ;; Bayes' theorem, Wikipedia => https://en.wikipedia.org/wiki/Bayes%27_theorem ;; Clinical significance, Wikipedia => https://en.wikipedia.org/wiki/Clinical_significance
---

## Why it matters

In this lesson: practical significance, conditional probability, independence, mutually exclusive events and Bayes' rule.

Your email's spam filter, a doctor's reading of a test and a manager deciding whether a "significant" improvement is worth paying for all rely on these ideas. They are also among the most commonly confused terms on statistics exams.

## The basic idea

**Practical significance** asks whether an effect is big enough to matter. A new teaching method that raises average test scores by 0.3 points out of 100 may be statistically significant in a huge study and still not worth the cost. Always look at the size of the effect, not just the p-value.

**Conditional probability** is P(A | B) = P(A and B) ÷ P(B), the chance of A when you know B happened. Two events are **independent** if P(A | B) = P(A): knowing B tells you nothing about A. Two events are **mutually exclusive** if they cannot happen together, so P(A and B) = 0.

These two are opposites in an important way. If A and B are mutually exclusive and each can happen, they cannot be independent: knowing B happened tells you A definitely did not. Rolling a 2 and rolling a 5 on one die are mutually exclusive. Rolling a 2 on one die and a 5 on another are independent.

**Bayes' rule** reverses a conditional probability: P(A | B) = P(B | A) × P(A) ÷ P(B). It lets you go from "how likely is this evidence if A is true" to "how likely is A, given the evidence."

## How it works

Example: In 2002 the programmer Paul Graham described a spam filter based on Bayes' rule, and filters built on the idea spread quickly. Suppose half of incoming email is spam. The word "winner" appears in 20 percent of spam messages and 1 percent of real ones. Out of 1,000 emails, 500 are spam and 100 of those contain "winner"; 500 are real and 5 of those contain it. So P(spam | "winner") = 100 ÷ (100 + 5) ≈ 0.95. One word moves the chance of spam from 50 to 95 percent. Real filters combine evidence from many words, updating the probability each time.

## Watch out for

Don't mix up "mutually exclusive" with "independent." Mutually exclusive means the events cannot occur together. Independent means one does not affect the other's chance. If an exam asks whether disjoint events with positive probabilities are independent, the answer is no.

## Questions

Type: short
Q: A study of 500,000 students finds a statistically significant 0.3-point gain out of 100. What does this lack?
A: Practical significance
Also: practical importance ; a meaningful effect size
Choices: Statistical significance ; A large sample ; A null hypothesis
Why: A tiny effect can be significant in a huge sample and still not matter.

Type: short
Q: What does it mean for A and B to be mutually exclusive?
A: They cannot happen together
Also: P(A and B) = 0 ; disjoint
Choices: One does not affect the other ; They always happen together ; They have equal probabilities
Why: Mutually exclusive events have no overlap.

Type: short
Q: Which condition defines independence of A and B?
A: P(A | B) = P(A)
Also: P(A and B) = P(A)P(B)
Choices: P(A and B) = 0 ; P(A) = P(B) ; P(A | B) = P(B | A)
Why: Knowing B happened leaves the chance of A unchanged.

Type: short
Q: Are rolling a 2 and rolling a 5 on a single die independent?
A: No, they are mutually exclusive
Also: no ; not independent
Choices: Yes, always ; Only if the die is fair ; Yes, because each has probability 1/6
Why: If you rolled a 2, you certainly did not roll a 5, so one affects the other.

Type: short
Q: In the spam example, what is P(spam | "winner")?
A: About 0.95
Also: 95% ; about 95 percent
Choices: About 0.20 ; About 0.50 ; About 0.01
Why: 100 spam emails versus 5 real emails contain the word, so 100 ÷ 105.

Type: short
Q: What does Bayes' rule let you do?
A: Reverse a conditional probability
Also: update a prior with evidence ; get P(A|B) from P(B|A)
Choices: Add mutually exclusive probabilities ; Find a mean ; Test for independence only
Why: It turns P(evidence | hypothesis) into P(hypothesis | evidence).

Type: explain
Q: Why can two events with positive probabilities not be both mutually exclusive and independent?
Model: If they are mutually exclusive, P(A and B) = 0. Independence would require P(A and B) = P(A) × P(B), which is positive when both probabilities are positive. Since 0 cannot equal a positive number, the two properties contradict each other.
Why: Knowing a disjoint event happened always tells you the other did not.
