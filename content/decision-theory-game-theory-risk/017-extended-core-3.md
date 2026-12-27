---
id: extended-core-3
title: Quantifiers, counterexamples, and necessary and sufficient conditions
unit: extended-core
visuals: cmap:Modus tollens ; Affirming consequent ; Quantifiers ; Counterexample ; Necessary condition ; Sufficient condition ; Base rates ; Bayes | links
builds_on: extended-core-2
photo_from: pre-course-logic-decision-theory/extended-core-3
sources: Counterexample, Wikipedia => https://en.wikipedia.org/wiki/Counterexample ;; Fermat number, Wikipedia => https://en.wikipedia.org/wiki/Fermat_number ;; Necessity and sufficiency, Wikipedia => https://en.wikipedia.org/wiki/Necessity_and_sufficiency ;; Bayes' theorem, Wikipedia => https://en.wikipedia.org/wiki/Bayes%27_theorem
---

## Why it matters

In this lesson: modus tollens, affirming the consequent, quantifiers, counterexamples, necessary and sufficient conditions, base rates and Bayes' rule.

Claims like "all", "some", "only if" and "guarantees" carry precise meanings, and mixing them up causes errors in law, medicine and mathematics. One well-chosen counterexample can sink a theory that thousands of examples seemed to support.

## The basic idea

**Modus tollens** is valid: if A then B; not B; so not A. **Affirming the consequent** is not: if A then B; B; so A. B may have other causes.

**Quantifiers** say how much a claim covers. "For all x" (universal) covers every case; "there exists an x" (existential) needs only one. To prove a universal claim you need an argument that covers every case. To refute it you need just one **counterexample**.

A **necessary condition** is required for an outcome: oxygen is necessary for a fire. A **sufficient condition** guarantees the outcome: being a square is sufficient for being a rectangle. "A is sufficient for B" is the same as "B is necessary for A", and both are the conditional "if A then B".

A **base rate** is how common something is before you see the evidence. **Bayes' rule** combines it with the evidence: the probability of A given B equals the probability of B given A, times the probability of A, divided by the probability of B.

## How it works

Example: In 1640 Pierre de Fermat noticed that numbers of the form 2 raised to (2 to the power n), plus 1, were prime for n = 0 to 4: 3, 5, 17, 257 and 65,537. He conjectured they were all prime. In 1732 Leonhard Euler checked the next one, 2 to the 32nd plus 1, which is 4,294,967,297, and found it equals 641 x 6,700,417. Five confirming cases counted for nothing against one counterexample. No further prime of this form has ever been found.

The same logic is modus tollens. "If the conjecture is true, then 4,294,967,297 is prime. It is not prime. So the conjecture is false."

## Watch out for

The probability of A given B is not the probability of B given A. Most people with a disease test positive, but that doesn't mean most people who test positive have the disease. Swapping the two, sometimes called the prosecutor's fallacy, ignores the base rate that Bayes' rule is built to include.

## Questions

Type: short
Q: How many counterexamples does it take to refute a universal claim?
A: One
Also: 1 ; a single one
Choices: Two ; At least ten ; As many as the confirming examples
Why: "All" means every case, so one failure is enough.

Type: short
Q: Which number did Leonhard Euler show was not prime in 1732?
A: 4,294,967,297
Also: 2^32 + 1 ; 4294967297
Choices: 65,537 ; 257 ; 1,000,003
Why: It equals 641 x 6,700,417, refuting Fermat's conjecture.

Type: short
Q: Oxygen is required for a fire but doesn't guarantee one. What kind of condition is oxygen?
A: Necessary but not sufficient
Also: necessary
Choices: Sufficient but not necessary ; Both necessary and sufficient ; Neither
Why: No fire without oxygen, but oxygen alone doesn't start one.

Type: short
Q: "Being a square is sufficient for being a rectangle." Which statement means the same thing?
A: Being a rectangle is necessary for being a square
Also: if it's a square, it's a rectangle
Choices: Being a square is necessary for being a rectangle ; Every rectangle is a square ; Squares and rectangles are the same
Why: "A is sufficient for B" equals "B is necessary for A".

Type: short
Q: "If the theory is right, the light will bend. The light bends. So the theory is right." What is the flaw?
A: Affirming the consequent
Also: affirming the consequent ; something else might bend the light
Choices: Modus tollens ; A counterexample ; Nothing, it is valid
Why: Supporting evidence fits the theory but doesn't prove it.

Type: short
Q: Which statement is an existential claim?
A: Some swans are black
Also: there exists a black swan
Choices: All swans are white ; No swans are green ; Every swan has feathers
Why: One example is enough to make an existential claim true.

Type: short
Q: What does Bayes' rule add that swapping conditional probabilities ignores?
A: The base rate
Also: the prior ; how common it is
Choices: The test's price ; The sample size ; The number of tests taken
Why: The chance of A given B depends on how common A was to begin with.

Type: explain
Q: Why didn't Fermat's five confirming cases prove his conjecture?
Model: The conjecture claimed every number of that form was prime, which covers infinitely many cases. Five examples, however many, can't rule out a failure further along. Euler's single counterexample at n = 5 was enough to show the universal claim false.
Why: Universal claims need proof for every case, but one failure disproves them.
