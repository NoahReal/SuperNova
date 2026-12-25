---
id: argument-and-logic-vocab-4
title: Truth tables, connectives and proof by contradiction
unit: argument-and-logic-vocab
visuals: photo:Logical disjunction | links
builds_on: argument-and-logic-vocab-3
sources: Truth table, Wikipedia => https://en.wikipedia.org/wiki/Truth_table ;; Material conditional, Wikipedia => https://en.wikipedia.org/wiki/Material_conditional ;; Reductio ad absurdum, Wikipedia => https://en.wikipedia.org/wiki/Reductio_ad_absurdum ;; Square root of 2, Wikipedia => https://en.wikipedia.org/wiki/Square_root_of_2
---

## Why it matters

In this lesson: truth tables, conjunction and disjunction, conditionals and biconditionals, the universal and existential quantifiers, and reductio ad absurdum.

These are the building blocks of formal logic, and of every search filter, spreadsheet formula and line of code you'll ever write. They also power one of the oldest and most elegant proof methods in mathematics.

## The basic idea

Logic builds complex statements from simple ones using connectives. A **conjunction**, "P and Q", is true only when both parts are true. A **disjunction**, "P or Q", is true when at least one part is true; in logic "or" is inclusive, so both being true also counts. A **conditional**, "if P then Q", is false only when P is true and Q is false. A **biconditional**, "P if and only if Q", is true when both sides match: "a number is even if and only if it's divisible by 2."

A **truth table** lists every combination of truth values for the parts and shows the result. With two statements, there are 4 rows: TT, TF, FT, FF. For "if P then Q", the results are true, false, true, true. With three statements there are 8 rows, and with n statements, 2 to the power n.

**Quantifiers** say how many things a claim covers. The **universal quantifier**, "for all" (written ∀), says every item has a property: all squares are rectangles. The **existential quantifier**, "there exists" (written ∃), says at least one does: some rectangle is a square.

**Reductio ad absurdum** proves a claim by assuming its opposite and showing that leads to a contradiction.

## How it works

Example: Greek mathematicians proved, more than 2,000 years ago, that the square root of 2 can't be written as a fraction. Assume the opposite: √2 = a/b, where a and b are whole numbers with no common factor. Squaring both sides gives 2 = a²/b², so a² = 2b². That makes a² even, so a must be even; write a = 2k. Then 4k² = 2b², so b² = 2k², which makes b even too. Now a and b are both even, sharing a factor of 2, contradicting the assumption that they had no common factor. The assumption must be false, so √2 is irrational. The proof never computes √2 at all; it only shows that the alternative is impossible.

## Watch out for

The conditional's truth table surprises people: "if P then Q" counts as true whenever P is false. "If the Moon is cheese, then 2 + 2 = 5" is true in logic, because the condition never applies. Everyday "if" often implies a real connection; the logical conditional doesn't.

## Questions

Type: short
Q: When is "P and Q" true?
A: Only when both P and Q are true
Also: when both are true
Choices: When at least one is true ; When exactly one is true ; When both are false
Why: A conjunction needs every part to be true.

Type: short
Q: In logic, "P or Q" is true when both P and Q are true. Why?
A: Logical "or" is inclusive
Also: it's an inclusive or
Choices: Logical "or" is exclusive ; Disjunctions are always true ; It's a contradiction
Why: A disjunction is true when at least one part is true, including both.

Type: short
Q: When is "if P then Q" false?
A: Only when P is true and Q is false
Also: P true and Q false
Choices: When P is false ; When Q is true ; When both are false
Why: That's the one row where the promise is broken.

Type: short
Q: How many rows does a truth table need for three statements?
A: 8
Also: eight
Choices: 3 ; 6 ; 9
Why: Each statement can be true or false, so 2 times 2 times 2 is 8.

Type: short
Q: "Some rectangle is a square" uses which quantifier?
A: The existential quantifier
Also: existential ; there exists
Choices: The universal quantifier ; The biconditional ; The conditional
Why: "Some" means at least one exists, the job of ∃.

Type: short
Q: In the proof that √2 is irrational, what contradiction is reached?
A: a and b are both even, though they were assumed to share no factor
Also: both are even ; they share a factor of 2
Choices: √2 equals 2 ; a is odd and even ; b equals zero
Why: The assumption that √2 is a fraction in lowest terms can't hold.

Type: short
Q: What does reductio ad absurdum do?
A: Proves a claim by showing its denial leads to a contradiction
Also: assumes the opposite and derives a contradiction
Choices: Proves a claim by many examples ; Attacks the person making a claim ; Restates the claim as its converse
Why: If denying a claim is impossible, the claim must be true.
