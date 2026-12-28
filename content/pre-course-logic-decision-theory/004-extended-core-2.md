---
id: extended-core-2
title: Truth tables and three ways to reason
unit: extended-core
visuals: cmap:Truth tables ; Tautology ; Contradiction ; Deduction ; Induction ; Abduction ; Syllogism ; Modus ponens | links
builds_on: extended-core-1
sources: Truth table, Wikipedia => https://en.wikipedia.org/wiki/Truth_table ;; Abductive reasoning, Wikipedia => https://en.wikipedia.org/wiki/Abductive_reasoning ;; Ignaz Semmelweis, Wikipedia => https://en.wikipedia.org/wiki/Ignaz_Semmelweis
---

## Why it matters

In this lesson: Truth tables, Tautology, Contradiction, Deduction, Induction, Abduction, Syllogism and Modus ponens.

A mathematician, a pollster and a doctor all reason carefully, but not in the same way. Knowing which kind of reasoning you are looking at tells you how sure you can be of the result.

## The basic idea

A **truth table** lists every possible combination of true and false for the parts of a statement, and shows the result for each. With two parts there are 4 rows. With three there are 8. The number doubles each time you add a part.

The final column can come out in three ways:

- All true: the statement is a **tautology**, such as "it is raining or it is not raining".
- All false: it is a **contradiction**, such as "it is raining and it is not raining".
- A mixture: its truth depends on the facts.

Beyond single statements there are three kinds of reasoning. **Deduction** takes you to a conclusion that must be true if the premises are. **Induction** goes from many cases to a general claim that is probable. **Abduction** picks the best available explanation for something surprising.

## How it works

Two classic deductive patterns are worth knowing by sight. **Modus ponens**: if A then B; A; therefore B. A **syllogism** has two premises and a conclusion that links them, such as all mammals breathe air; whales are mammals; so whales breathe air.

You can prove modus ponens with a truth table. "If A then B" is true in three of the four rows. A is also true in only one of those three, and in that row B is true. No row makes both premises true and the conclusion false, so the pattern is valid.

Example: Vienna, 1847. Ignaz Semmelweis worked at a hospital with two maternity clinics. In the first, about 10% of mothers died of childbed fever on average; in the second, under 4%. Then his colleague Jakob Kolletschka died after a student's scalpel cut him during an autopsy, and his body showed similar signs. Semmelweis reached for the best explanation, that something from corpses was being carried on doctors' hands. That was abduction. He ordered handwashing in chlorinated lime. First-clinic deaths went from 18.3% in April to 2.2% in June. Then came induction: repeated low months made the general claim more and more likely.

## Watch out for

Abduction gives you a promising idea, not a proof. A wet lawn suggests rain, but dew or a sprinkler might explain it, so the guess still needs testing.

A tautology is always true, yet it tells you nothing about the world. "Either sales will rise or they won't" is a safe forecast and a useless one.

## Questions

Type: short
Q: How many rows does a truth table need for three separate propositions?
A: 8
Also: eight
Choices: 3 ; 6 ; 9
Why: Each proposition doubles the count, so three give 2 × 2 × 2 rows.

Type: short
Q: What do we call a statement that is true in every row of its truth table?
A: A tautology
Also: tautology
Choices: A contradiction ; A premise ; A syllogism
Why: It holds whatever the facts are, which is also why it carries no information.

Type: short
Q: "The door is locked and the door is not locked" is an example of what?
A: A contradiction
Also: contradiction
Choices: A tautology ; An induction ; A conditional
Why: The two halves can never be true together, so every row comes out false.

Type: short
Q: A pollster surveys 1,000 voters and draws a conclusion about millions. Which kind of reasoning is this?
A: Induction
Also: inductive ; inductive reasoning
Choices: Deduction ; Modus ponens ; Contradiction
Why: A sample makes the general claim probable but never certain.

Type: short
Q: What type of reasoning led Semmelweis from Kolletschka's death to the idea of contaminated hands?
A: Abduction
Also: inference to the best explanation ; abductive reasoning
Choices: Deduction ; Syllogism ; Tautology
Why: He looked for the explanation that best fitted a surprising fact.

Type: order
Q: Put the steps of Semmelweis's discovery in order.
Items: He notices one clinic has far more deaths ; A colleague dies after a scalpel cut ; He suspects material carried on doctors' hands ; He orders washing with chlorinated lime ; Deaths in the first clinic fall sharply
Why: An odd fact led to a guess, and the guess was then tested.

Type: explain
Q: How does a truth table show that modus ponens is a valid form?
Model: The table lists every combination of true and false for A and B. The two premises, "if A then B" and "A", are both true in only one row, the row where A and B are both true. Since the conclusion B is true there, the premises can never be true while the conclusion is false.
Why: Validity means there is no possible row with true premises and a false conclusion.
