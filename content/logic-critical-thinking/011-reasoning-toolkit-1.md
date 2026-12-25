---
id: reasoning-toolkit-1
title: Testing arguments with truth tables, syllogisms and induction
unit: reasoning-toolkit
visuals: photo:De Morgan's laws | links
sources: A Symbolic Analysis of Relay and Switching Circuits, Wikipedia => https://en.wikipedia.org/wiki/A_Symbolic_Analysis_of_Relay_and_Switching_Circuits ;; Truth table, Wikipedia => https://en.wikipedia.org/wiki/Truth_table ;; Fallacy of the undistributed middle, Wikipedia => https://en.wikipedia.org/wiki/Fallacy_of_the_undistributed_middle ;; Inductive reasoning, Wikipedia => https://en.wikipedia.org/wiki/Inductive_reasoning
---

## Why it matters

In this lesson: truth tables, conditional logic, De Morgan's laws, syllogisms and the undistributed middle, inductive strength and Occam's razor.

Most reasoning errors aren't exotic; they're the same few slips made over and over. This lesson gives you mechanical checks for deduction and clear standards for induction, so you can catch those slips in your own thinking.

## The basic idea

A **truth table** tests validity mechanically. List every combination of truth values for the simple statements; an argument is valid if no row makes all the premises true and the conclusion false. The cost is size: with n statements you need 2 to the power n rows, so 10 statements means 1,024 rows.

**Conditional logic** uses the material conditional: "if P then Q" is false only when P is true and Q is false. That differs from everyday "if", which usually implies a real connection between P and Q.

**De Morgan's laws** say that negation swaps "and" with "or": not (A and B) is (not A) or (not B), and not (A or B) is (not A) and (not B). The common slip is negating "the store is open and has stock" as "closed and out of stock", when one failure is enough.

A **syllogism** with a valid form guarantees its conclusion. A common invalid one is the **undistributed middle**: "All cats are mammals; all dogs are mammals; so all dogs are cats." The middle term, mammals, never covers its whole class in either premise, so it can't link cats and dogs.

**Inductive strength** comes in degrees. Large, representative samples and relevant evidence make an argument strong; a hasty generalization from a few cases is weak. **Occam's razor** says prefer the explanation with fewer assumptions, since each one is another chance to be wrong, though simpler isn't always true.

## How it works

Example: In 1937, a 21-year-old MIT master's student named Claude Shannon showed that the true-false algebra of logic could describe electrical switching circuits. Two switches in series light a bulb only if both are closed: that's AND. Two switches in parallel light it if either is closed: that's OR. Shannon's thesis, "A Symbolic Analysis of Relay and Switching Circuits", meant engineers could design circuits with truth tables and simplify them with rules like De Morgan's. For instance, a NAND gate, not (A and B), behaves exactly like (not A) or (not B). Modern computer chips contain billions of such gates, all obeying the logic in this lesson.

## Watch out for

Don't assume a long truth table means a hard problem. You only need the rows where all the premises are true. Check those, and if the conclusion is true in each, the argument is valid.

## Questions

Type: short
Q: When does a truth table show an argument is invalid?
A: When some row makes all premises true and the conclusion false
Also: a row with true premises and a false conclusion
Choices: When any premise is false ; When the conclusion is false in some row ; When the table has more than 8 rows
Why: Validity means no possible case has true premises and a false conclusion.

Type: short
Q: How many rows does a truth table need for 10 simple statements?
A: 1,024
Also: 1024
Choices: 20 ; 100 ; 512
Why: 2 to the power 10 is 1,024.

Type: short
Q: By De Morgan's laws, what is the negation of "the store is open and has stock"?
A: The store is closed or out of stock
Also: closed or out of stock
Choices: The store is closed and out of stock ; The store is open or has stock ; The store is open but out of stock
Why: Negating an "and" gives an "or" of the negations.

Type: short
Q: "All cats are mammals; all dogs are mammals; so all dogs are cats." Which fallacy is this?
A: Undistributed middle
Also: the undistributed middle
Choices: Affirming the consequent ; Hasty generalization ; Denying the antecedent
Why: Sharing a larger category doesn't make two groups the same.

Type: short
Q: Two switches in series light a bulb only when both are closed. Which logical connective is that?
A: AND
Also: conjunction ; and
Choices: OR ; NOT ; IF-THEN
Why: Shannon showed series circuits behave like conjunction and parallel ones like disjunction.

Type: short
Q: What most strengthens an inductive generalization?
A: A large, representative sample
Also: large representative sample
Choices: A vivid example ; A single expert's opinion ; A very confident conclusion
Why: Representative samples reduce the risk that the cases are unusual.

Type: explain
Q: Why does Occam's razor favour explanations with fewer assumptions, even though simpler explanations aren't always true?
Model: Each extra assumption is another claim that could be false, so an explanation that needs fewer of them has fewer ways to go wrong, all else equal. The razor is a rule for choosing where to start, not a proof, and a more complex explanation should win when the evidence demands it.
Why: The razor is about probability and economy, not a guarantee of truth.
