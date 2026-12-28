---
id: extended-core-1
title: And, or, not, if: the grammar of logic
unit: extended-core
visuals: cmap:Proposition ; Conjunction ; Disjunction ; Negation ; Conditional ; Converse ; Contrapositive ; De Morgan | links
sources: De Morgan's laws, Wikipedia => https://en.wikipedia.org/wiki/De_Morgan%27s_laws ;; Contraposition, Wikipedia => https://en.wikipedia.org/wiki/Contraposition ;; Truth table, Wikipedia => https://en.wikipedia.org/wiki/Truth_table
---

## Why it matters

In this lesson: Proposition, Conjunction, Disjunction, Negation, Conditional, Converse, Contrapositive and De Morgan.

Contracts, spreadsheet formulas, search filters and computer code all run on a handful of small words. In everyday speech "or" and "if" are slippery. Logic gives each one a single fixed meaning, so you can tell exactly when a rule has been met or broken.

## The basic idea

A **proposition** is a statement that is either true or false. "Halifax is in Nova Scotia" is one. "Close the door" and "Is it raining?" are not.

You build bigger statements from small ones:

- **Conjunction**, A and B: true only when both parts are true.
- **Disjunction**, A or B: true when at least one part is true, including when both are.
- **Negation**, not A: true exactly when A is false.
- **Conditional**, if A then B: false in only one case, when A is true and B is false.

A conditional has two relatives. Its **converse** swaps the parts: if B then A. Its **contrapositive** swaps and negates both: if not B then not A. The contrapositive always agrees with the original. The converse may not.

## How it works

**De Morgan's laws** tell you how "not" passes through brackets:

- not (A and B) means not A or not B.
- not (A or B) means not A and not B.

In each case, "and" and "or" trade places. If it is not true that the store and the bank are both open, then at least one of them is closed. You don't yet know which.

Example: Canadian citizens may vote in a federal election if they are at least 18 on election day. Consider the simple rule "if someone voted legally, they were at least 18". Its contrapositive is "if someone was under 18, they did not vote legally", which has to be true as well. Its converse, "if someone was at least 18, they voted legally", is false. In the 2025 federal election, millions of adults stayed home. Now find what would break the original rule. A 40-year-old who stayed home doesn't break it. Neither does a 16-year-old who stayed home. Only a legal voter aged 17 would.

That is why a conditional with a false "if" part counts as true. Nobody has broken the promise, because the condition never came up.

## Watch out for

Everyday "or" often means one or the other but not both, as in "soup or salad". Logical "or" includes both. If you need the exclusive version, say "but not both".

When you negate a sentence, negate the whole thing. The opposite of "all the lights are on" is not "all the lights are off". It is "at least one light is off".

## Questions

Type: short
Q: Which of these is a proposition?
A: The Moon is made of cheese
Choices: Please close the window ; What time is it? ; Good luck tomorrow!
Why: A proposition has to be true or false, and a false statement still counts.

Type: short
Q: A is true and B is true. In logic, is "A or B" true or false?
A: True
Choices: False ; Undefined ; True only if A causes B
Why: Logical "or" is inclusive, so it holds when at least one part is true.

Type: short
Q: When is "if A then B" false?
A: Only when A is true and B is false
Also: A true and B false ; when A is true and B is false
Choices: Whenever A is false ; Whenever B is false ; Only when both are false
Why: The rule is broken only if its condition is met and its result fails.

Type: short
Q: What is the contrapositive of "if it is a square, then it has four sides"?
A: If it does not have four sides, then it is not a square
Choices: If it has four sides, then it is a square ; If it is not a square, then it does not have four sides ; It is a square and it does not have four sides
Why: The contrapositive swaps the parts and negates both, and it always matches the original.

Type: short
Q: What does "not (the store and the bank are both open)" tell you?
A: At least one of them is closed
Also: the store is closed or the bank is closed
Choices: Both of them are closed ; The store is closed and the bank is open ; Exactly one of them is closed
Why: De Morgan turns not (A and B) into not A or not B, which still allows both to be closed.

Type: short
Q: What is the negation of "all the lights are on"?
A: At least one light is off
Also: some light is off ; not all the lights are on
Choices: All the lights are off ; Most of the lights are off ; Only one light is on
Why: A single light that is off is enough to make "all the lights are on" false.

Type: explain
Q: A sign says "If the red light is on, do not enter." You see the light is off and conclude that entry must be allowed. Why doesn't that follow from the sign?
Model: The sign only says what happens when the light is on. It makes no promise about when the light is off, so entry might still be banned for another reason. Your conclusion is the inverse of the rule, and the inverse can be false while the rule is true.
Why: Only the contrapositive, not the converse or the inverse, is guaranteed by a conditional.
