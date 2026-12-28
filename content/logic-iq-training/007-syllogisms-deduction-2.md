---
id: syllogisms-deduction-2
title: Contrapositives, orderings and knights and knaves
unit: syllogisms-deduction
visuals: photo:Knight | links
builds_on: syllogisms-deduction-1
sources: Knights and Knaves, Wikipedia => https://en.wikipedia.org/wiki/Knights_and_Knaves ;; Raymond Smullyan, Wikipedia => https://en.wikipedia.org/wiki/Raymond_Smullyan ;; Modus tollens, Wikipedia => https://en.wikipedia.org/wiki/Modus_tollens ;; Rule of inference, Wikipedia => https://en.wikipedia.org/wiki/Rule_of_inference
---

## Why it matters

In this lesson: overlapping "some" statements, contrapositives, ordering puzzles, hidden contradictions, knights and knaves, and the mislabelled boxes.

These puzzles ask you to hold several facts in your head and squeeze out what must be true. They are common on logic tests and in job interviews because they show whether you can reason step by step without guessing. The mathematician Raymond Smullyan made knights-and-knaves puzzles famous in his 1978 book What Is the Name of This Book?

## The basic idea

Three tools solve most deduction puzzles.

The contrapositive. "If A, then B" always means the same as "if not B, then not A." If a number is a multiple of 6, it is even; so if a number is not even, it is not a multiple of 6. The converse, "if it is even, it is a multiple of 6," is a different claim and is false: 4 is even.

Chaining. "Ann is taller than Ben and Ben is taller than Cara" gives the line Ann > Ben > Cara, so Cara is shortest. "Some doctors are runners and all runners are healthy" also chains: the doctors who run are healthy, so some doctors are healthy.

Contradiction. If the facts clash, at least one is false. "All birds can fly; penguins are birds; penguins cannot fly" shows that the general claim "all birds can fly" is the false one.

## How it works

For knights and knaves, knights always tell the truth and knaves always lie. Assume one answer, follow it through, and throw it out if it leads to a contradiction.

Example: A says, "We are both knaves." Suppose A is a knight. Then the statement is true, which would make A a knave, which is impossible. So A is a knave and the statement is false. "We are both knaves" being false means at least one of them is not a knave. A is a knave, so B must be a knight. Two lines of checking settle the whole puzzle.

The three mislabelled boxes use the same move. Boxes say Apples, Oranges and Mixed, and every label is wrong. Open the box labelled Mixed. It cannot be mixed, so one fruit tells you what it really holds, say apples. The box labelled Oranges cannot hold oranges or apples, so it is mixed, and the last box holds oranges.

## Watch out for

Using the converse instead of the contrapositive. Flipping a rule is not enough: you must flip it and negate both parts. A quick test is to find one counterexample. If even one case breaks your rewritten rule, you have the converse, not the contrapositive.

## Questions

Type: short
Q: Some doctors are runners. All runners are healthy. Must some doctors be healthy?
A: Yes
Choices: No ; Only if all doctors run ; It cannot be known
Why: The doctors who run are runners, and every runner is healthy.

Type: short
Q: If a number is a multiple of 6, it is even. Which statement means exactly the same thing?
A: If a number is not even, it is not a multiple of 6
Also: not even means not a multiple of 6
Choices: If a number is even, it is a multiple of 6 ; If a number is not a multiple of 6, it is not even ; If a number is odd, it is a multiple of 3
Why: The contrapositive flips the rule and negates both parts, and it is always equivalent.

Type: short
Q: Ann is taller than Ben. Ben is taller than Cara. Who is shortest?
A: Cara
Choices: Ann ; Ben ; It cannot be known
Why: The chain Ann > Ben > Cara puts Cara at the bottom.

Type: short
Q: All birds can fly. Penguins are birds. Penguins cannot fly. Which statement must be false?
A: All birds can fly
Choices: Penguins are birds ; Penguins cannot fly ; None of them
Why: The facts about penguins are true, so the sweeping general claim is the one that fails.

Type: short
Q: A says, "We are both knaves." If knights always tell the truth and knaves always lie, what are A and B?
A: A is a knave and B is a knight
Choices: Both are knaves ; Both are knights ; A is a knight and B is a knave
Why: A knight could never say it, so A lies, and the lie means B is not a knave.

Type: short
Q: Three boxes are labelled Apples, Oranges and Mixed, and every label is wrong. Which box should you open to fix all three labels?
A: The one labelled Mixed
Also: Mixed
Choices: The one labelled Apples ; The one labelled Oranges ; You must open two boxes
Why: That box must hold one kind of fruit, and the other two labels then follow by elimination.

Type: short
Q: Which two argument forms are valid?
A: Modus ponens and modus tollens
Choices: Affirming the consequent and denying the antecedent ; Modus ponens and affirming the consequent ; Modus tollens and denying the antecedent
Why: In these two forms the conclusion must follow whenever the premises are true.

Type: explain
Q: You meet two guards, one who always lies and one who always tells the truth, and you can ask one question to find the safe door. Why does asking "Which door would the other guard say is safe?" work?
Model: The answer always passes through exactly one lie. If you ask the truth-teller, he truthfully reports the liar's wrong answer; if you ask the liar, he lies about the truth-teller's right answer. Either way you hear the wrong door, so you take the other one.
Why: Combining one truth and one lie always gives a false result you can reverse.
