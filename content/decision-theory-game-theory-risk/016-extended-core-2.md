---
id: extended-core-2
title: Truth tables, tautologies and three kinds of reasoning
unit: extended-core
visuals: cmap:Truth tables ; Tautology ; Contradiction ; Deduction ; Induction ; Abduction ; Syllogism ; Modus ponens | links
builds_on: extended-core-1
photo_from: pre-course-logic-decision-theory/extended-core-2
sources: Truth table, Wikipedia => https://en.wikipedia.org/wiki/Truth_table ;; Tautology (logic), Wikipedia => https://en.wikipedia.org/wiki/Tautology_(logic) ;; Abductive reasoning, Wikipedia => https://en.wikipedia.org/wiki/Abductive_reasoning ;; 1854 Broad Street cholera outbreak, Wikipedia => https://en.wikipedia.org/wiki/1854_Broad_Street_cholera_outbreak
---

## Why it matters

In this lesson: truth tables, tautologies, contradictions, deduction, induction, abduction, syllogisms and modus ponens.

Truth tables let you check a logical claim mechanically, with no cleverness required. The three kinds of reasoning, deduction, induction and abduction, describe how mathematicians, scientists and detectives actually reach conclusions, and how sure each kind lets you be.

## The basic idea

A **truth table** lists every combination of true and false for the parts of a statement and shows the result. With n separate propositions there are 2 to the power n rows: 4 rows for two, 8 for three.

A **tautology** is true in every row, like "it is raining or it is not raining". It is always true, but it tells you nothing about the weather. A **contradiction** is false in every row, like "it is raining and it is not raining". If your premises imply a contradiction, at least one of them is false.

There are three main styles of reasoning:

- **Deduction** goes from general rules to a conclusion that must be true if the premises are. A **syllogism**, Aristotle's form, has two premises and a conclusion: all mammals breathe air; whales are mammals; so whales breathe air. **Modus ponens** (if A then B; A; so B) is the simplest valid deductive step.
- **Induction** goes from observations to a probable general claim, as science does from repeated experiments.
- **Abduction**, a term from American philosopher Charles Sanders Peirce, infers the best explanation for what you see. Doctors and detectives use it constantly.

## How it works

Example: In late August 1854 a cholera outbreak in London's Soho killed more than 600 people. Physician John Snow mapped the deaths and found them clustered around a public water pump on Broad Street; workers at a nearby brewery, who drank beer, were largely spared. He reasoned abductively that contaminated water was the best explanation, even though most experts then blamed "bad air". On September 8 the local board removed the pump handle. Snow's conclusion was not a proof, but it explained the pattern better than its rivals.

A truth table for "if (A and B) then A" shows every one of its 4 rows true, so it is a tautology: whenever A and B both hold, A holds.

## Watch out for

Abduction feels like proof but isn't. The best available explanation can still be wrong if you haven't thought of the true one. Snow's water theory turned out to be right, but it took decades, and Robert Koch's identification of the cholera bacterium in 1884, before it was widely accepted.

## Questions

Type: short
Q: How many rows does a truth table for three propositions need?
A: 8
Also: eight
Choices: 3 ; 6 ; 9
Why: Each proposition doubles the rows: 2 x 2 x 2 = 8.

Type: short
Q: "It is raining or it is not raining" is an example of what?
A: A tautology
Also: tautology
Choices: A contradiction ; An inductive argument ; A syllogism
Why: It is true in every possible case, so it tells you nothing new.

Type: short
Q: What does it mean if your premises lead to a contradiction?
A: At least one premise is false
Also: the premises are inconsistent
Choices: The conclusion is certainly true ; The argument is sound ; Nothing at all
Why: A contradiction can never be true, so something you assumed must be wrong.

Type: short
Q: "All mammals breathe air; whales are mammals; so whales breathe air." What is this?
A: A syllogism
Also: deductive syllogism ; deduction
Choices: Abduction ; Induction ; A tautology
Why: Two premises lead necessarily to a conclusion, Aristotle's classic form.

Type: short
Q: John Snow concluded that the Broad Street pump caused the 1854 cholera outbreak. What kind of reasoning was this?
A: Abduction
Also: inference to the best explanation ; abductive
Choices: Pure deduction ; A tautology ; Modus tollens
Why: He chose the explanation that best fit the map of deaths.

Type: short
Q: Who coined the term abduction for inference to the best explanation?
A: Charles Sanders Peirce
Also: Peirce ; C. S. Peirce
Choices: Aristotle ; Augustus De Morgan ; John Stuart Mill
Why: Peirce set abduction beside deduction and induction as a third form of reasoning.

Type: short
Q: Which kind of reasoning gives a guaranteed conclusion if the premises are true?
A: Deduction
Also: deductive reasoning
Choices: Induction ; Abduction ; Analogy
Why: Induction and abduction give probable conclusions only.

Type: explain
Q: Why was John Snow's conclusion about the Broad Street pump reasonable but not proven?
Model: Snow's map showed deaths clustered around the pump, and brewery workers who drank beer were spared, so contaminated water explained the evidence better than bad air did. But a best explanation is only the best one you have thought of, and another cause could have produced the same pattern. Proof came later, when Robert Koch identified the cholera bacterium in 1884.
Why: Abduction ranks explanations; it doesn't prove them.
