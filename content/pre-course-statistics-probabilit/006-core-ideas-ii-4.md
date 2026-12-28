---
id: core-ideas-ii-4
title: Practical significance, independence and Bayes' rule
unit: core-ideas-ii
visuals: cmap:Practical significance ; Conditional probability ; Independence ; Mutually exclusive ; Bayes rule | links
builds_on: core-ideas-ii-3
sources: 3.2 Independent and Mutually Exclusive Events, OpenStax Statistics => https://openstax.org/books/statistics/pages/3-2-independent-and-mutually-exclusive-events ;; 3 Formula Review, OpenStax Statistics => https://openstax.org/books/statistics/pages/3-formula-review ;; 9.2 Outcomes and the Type I and Type II Errors, OpenStax Statistics => https://openstax.org/books/statistics/pages/9-2-outcomes-and-the-type-i-and-type-ii-errors
---

## Why it matters

In this lesson: practical significance, conditional probability, independence, mutually exclusive events and Bayes' rule.

Managers need to know whether an effect is big enough to act on, not just whether it is "significant". And anyone who takes a medical test or reads about one needs to know why a positive result for a rare condition is often wrong. Both questions come down to thinking clearly about probabilities.

## The basic idea

A result can be real but too small to matter, and a probability can flip completely depending on what you condition on.

**Statistical significance** says an effect is unlikely to be pure chance. **Practical significance** asks whether it is big enough to care about. With a huge sample, tiny effects become significant: a website test with 2 million visitors might find a 0.01-point rise in clicks with p < 0.001 that earns almost nothing. Always look at the size of the effect, too.

**Conditional probability**, P(A | B) = P(A and B) / P(B), is the chance of A once B is known. Events are **independent** if knowing one does not change the other's chance: P(A | B) = P(A). Events are **mutually exclusive** if they cannot happen together: P(A and B) = 0.

## How it works

**Bayes' rule** turns P(B | A) into P(A | B). In words: of all the ways to get a positive test, what share come from people who really have the condition? The answer depends heavily on the **base rate**, how common the condition is to begin with.

Example: A condition affects 1% of people. A test catches 90% of real cases and wrongly flags 9% of healthy people. Picture 1,000 people. Sick: 1% of 1,000 = 10, and 90% of them test positive, so 9 true positives. Healthy: 990, and 9% of them test positive, about 89 false positives. Total positives: 9 + 89 = 98. So P(sick | positive) = 9 / 98, about 9%. More than 90% of positive results are false, because the healthy group is so much bigger.

## Watch out for

Mutually exclusive is not the same as independent; it is nearly the opposite. If two events cannot both happen, then knowing one occurred tells you the other did not, so they are dependent (unless one has probability 0). Rolling a 1 and rolling a 6 on the same die roll are mutually exclusive and dependent.

## Questions

Type: short
Q: A study of 1 million people finds a diet lowers weight by 0.1 kg with p < 0.001. What is the best description?
A: Statistically significant but not practically significant
Also: significant but too small to matter
Choices: Practically important but not significant ; Neither significant nor important ; Proof the diet works well
Why: A huge sample makes a tiny, unimportant effect significant.

Type: short
Q: P(A and B) = 0.12 and P(B) = 0.4. What is P(A | B)?
A: 0.3
Also: 30%
Choices: 0.048 ; 0.52 ; 0.12
Why: P(A | B) = 0.12 / 0.4 = 0.3.

Type: short
Q: P(A) = 0.5 and P(A | B) = 0.5. What does this tell you about A and B?
A: They are independent
Also: independent
Choices: They are mutually exclusive ; B causes A ; A and B always happen together
Why: Knowing B does not change the chance of A.

Type: short
Q: On a single die roll, what is P(rolling a 2 and rolling a 5)?
A: 0
Also: zero
Choices: 1/36 ; 1/3 ; 1/6
Why: They are mutually exclusive on one roll, so they cannot both happen.

Type: short
Q: A condition affects 1 in 1,000 people. A test has a 5% false-positive rate and catches every real case. Roughly what share of positive results are true?
A: About 2%
Also: 2% ; about 1 in 51
Choices: About 95% ; About 50% ; About 5%
Why: In 1,000 people: 1 true positive and about 50 false ones, so 1 / 51, about 2%.

Type: short
Q: Which number most affects how trustworthy a positive test is for a rare disease?
A: The base rate
Also: prevalence ; how common the disease is
Choices: The sample mean ; The test's colour coding ; The number of tests sold
Why: A low base rate means false positives from the healthy majority swamp true ones.

Type: explain
Q: Why are two mutually exclusive events with positive probabilities never independent?
Model: If A happens, then B cannot, so P(B | A) is 0. But P(B) on its own is above 0. Since learning A changes the chance of B, the events are dependent.
Why: Independence needs P(B | A) = P(B), which fails here.
