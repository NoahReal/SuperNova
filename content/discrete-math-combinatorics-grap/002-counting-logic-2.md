---
id: counting-logic-2
title: Induction, proof by contradiction and set operations
unit: counting-logic
visuals: photo:Mathematical induction | links
builds_on: counting-logic-1
sources: Mathematical induction, Wikipedia => https://en.wikipedia.org/wiki/Mathematical_induction ;; Square Root of Two is Irrational, Harvey Mudd College Math Fun Facts => https://math.hmc.edu/funfacts/square-root-of-two-is-irrational/ ;; Irrational number, Wikipedia => https://en.wikipedia.org/wiki/Irrational_number
---

## Why it matters

In this lesson: mathematical induction, proof by contradiction, set operations, Boolean logic and recurrence relations.

Computer programs loop, branch and call themselves, and these tools are how you prove that they work for every input, not just the ones you tested. They are also the backbone of the logic in every search engine, database query and circuit board.

## The basic idea

A proof has to cover every case, and these methods do it without checking cases one by one.

**Mathematical induction** proves a statement for every whole number in two steps. First the **base case**: show it is true for n = 1. Then the **inductive step**: show that if it is true for some n, it must also be true for n + 1. Like a line of dominoes, the first falls and each one knocks over the next. **Proof by contradiction** assumes the opposite of what you want, then shows this leads to something impossible, so the opposite must be false.

**Sets** are collections. The **union** A ∪ B holds everything in either set; the **intersection** A ∩ B holds what is in both; the **complement** holds everything in the universe that is not in the set. **Boolean logic** works with true and false: AND, OR and NOT. An implication "if P then Q" is false only when P is true and Q is false. A **recurrence relation** defines each term from earlier ones; the Fibonacci sequence 1, 1, 2, 3, 5, 8, 13 adds the previous two.

## How it works

Induction turns an infinite job into two finite ones.

Example: Prove that 1 + 2 + 3 + ... + n = n(n + 1) ÷ 2 for every n. Base case: for n = 1 the left side is 1 and the right side is 1 × 2 ÷ 2 = 1. Inductive step: suppose the formula holds for n. Adding the next number gives n(n + 1) ÷ 2 + (n + 1) = (n + 1)(n + 2) ÷ 2, which is the same formula with n + 1 in place of n. So it holds for all n. Check it on n = 100: 100 × 101 ÷ 2 = 5,050, and adding 1 to 100 directly also gives 5,050.

Contradiction gives the classic proof that the square root of 2 is irrational. Assume √2 = a ÷ b in lowest terms. Then a² = 2b², so a is even; write a = 2k. Then 4k² = 2b², so b² = 2k² and b is even too. But then a ÷ b was not in lowest terms, which is a contradiction.

## Watch out for

Never skip the base case. The inductive step alone can "prove" false things: "if n + 1 = n, then n + 2 = n + 1" is a valid step, yet the statement is never true, because there is no first domino.

## Questions

Type: short
Q: What are the two steps of a proof by induction?
A: A base case and an inductive step
Also: base case and inductive step
Choices: A hypothesis and a conclusion ; A guess and a test ; A case and a counterexample
Why: The base case starts the chain and the inductive step carries it forward.

Type: short
Q: What does a proof by contradiction assume at the start?
A: The opposite of what you want to prove
Also: the negation
Choices: The statement itself ; A special case ; The base case
Why: If assuming the opposite leads to an impossibility, the original statement must be true.

Type: short
Q: If A = {1, 2, 3} and B = {3, 4}, what is A ∪ B?
A: {1, 2, 3, 4}
Choices: {3} ; {1, 2} ; {1, 2, 3, 3, 4}
Why: The union includes every element in either set, each listed once.

Type: short
Q: If A = {1, 2, 3} and B = {3, 4}, what is A ∩ B?
A: {3}
Choices: {1, 2, 3, 4} ; {4} ; the empty set
Why: The intersection holds only elements in both sets.

Type: short
Q: When is the implication "if P then Q" false?
A: Only when P is true and Q is false
Choices: Whenever P is false ; Whenever Q is true ; When both are false
Why: A promise is only broken if the condition holds and the result does not.

Type: short
Q: What is the next Fibonacci number after 1, 1, 2, 3, 5, 8, 13?
A: 21
Choices: 18 ; 26 ; 20
Why: Each term is the sum of the two before it: 8 + 13 = 21.

Type: short
Q: What is 1 + 2 + 3 + ... + 100?
A: 5,050
Also: 5050
Choices: 10,000 ; 5,000 ; 10,100
Why: Using n(n + 1) ÷ 2 with n = 100 gives 100 × 101 ÷ 2 = 5,050.

Type: short
Q: Which number was shown irrational by the classic proof by contradiction?
A: The square root of 2
Also: √2 ; root 2
Choices: The square root of 4 ; One half ; 0.25
Why: Assuming √2 = a ÷ b in lowest terms forces both a and b to be even.
