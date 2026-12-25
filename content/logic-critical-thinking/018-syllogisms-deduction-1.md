---
id: syllogisms-deduction-1
title: Syllogisms, Venn diagrams and if-then traps
unit: syllogisms-deduction
visuals: cmap:Chain syllogism ; Undistributed middle ; Some are ; Modus ponens ; Modus tollens ; Affirming the consequent ; Denying the antecedent ; No A are B | links
photo_from: logic-iq-training/syllogisms-deduction-1
sources: Venn diagram, Wikipedia => https://en.wikipedia.org/wiki/Venn_diagram ;; Syllogism, Wikipedia => https://en.wikipedia.org/wiki/Syllogism ;; Prior Analytics, Wikipedia => https://en.wikipedia.org/wiki/Prior_Analytics ;; Denying the antecedent, Wikipedia => https://en.wikipedia.org/wiki/Denying_the_antecedent
---

## Why it matters

In this lesson: chain syllogisms, "some" statements and the undistributed middle, "no A are B", and the four if-then forms (modus ponens, modus tollens, affirming the consequent and denying the antecedent).

Deduction questions on reasoning tests look easy, which is the trap. Each one is built around a pattern that feels valid but isn't, or one that feels too simple to trust but is. Learning the patterns lets you answer quickly and correctly.

## The basic idea

Aristotle set out the first system of syllogisms in his *Prior Analytics* in the 300s BCE. Here are the patterns that matter most.

A **chain syllogism** nests categories: all cats are mammals and all mammals are animals, so all cats are animals. It's valid by transitivity. The **undistributed middle** looks similar but fails: all dogs are animals and all cats are animals does not make dogs cats. Sharing a bigger group isn't the same as being the same group. **"Some" statements** are weaker than they look: all bananas are fruit and some fruit is yellow doesn't mean some bananas must be yellow, because the yellow fruit might all be lemons. **"No A are B"** carries through: no reptiles are mammals and all snakes are reptiles, so no snakes are mammals.

For if-then statements, remember the four forms. **Modus ponens** (if P then Q; P; so Q) and **modus tollens** (if P then Q; not Q; so not P) are valid. **Affirming the consequent** (Q; so P) and **denying the antecedent** (not P; so not Q) are invalid. "If you study, you pass; you didn't study" leaves your result open, since you might pass anyway.

## How it works

The fastest check for category syllogisms is a diagram.

Example: In 1880, English logician John Venn published the overlapping-circle diagrams now named after him, designed to test exactly these arguments. Test "All bananas are fruit; some fruit is yellow; so some bananas are yellow." Draw a big circle for fruit and put a smaller banana circle inside it. Now draw a yellow circle that overlaps the fruit circle. Can you draw it so it misses the banana circle completely? Yes: let it overlap only the part of the fruit circle outside the bananas, where lemons might be. Since a picture exists where both premises are true and the conclusion is false, the argument is invalid. Compare "all cats are mammals; all mammals are animals": the cat circle sits inside mammals, which sits inside animals, and there's no way to draw it otherwise.

## Watch out for

Don't import real-world knowledge. Bananas are in fact often yellow, but the question asks whether the conclusion must follow from the premises. A valid argument can have false premises, and an invalid one can have a true conclusion; logic tests the link, not the facts.

## Questions

Type: short
Q: All cats are mammals and all mammals are animals. Must all cats be animals?
A: Yes
Choices: No ; Only some cats ; It can't be determined
Why: The categories nest, so the conclusion follows by transitivity.

Type: short
Q: All dogs are animals and all cats are animals. Does it follow that all dogs are cats?
A: No
Choices: Yes ; Only some dogs ; Only if they are pets
Why: This is the undistributed middle: sharing a larger category doesn't make two groups the same.

Type: short
Q: All bananas are fruit. Some fruit is yellow. Must some bananas be yellow?
A: No
Choices: Yes ; All bananas must be yellow ; Only ripe ones
Why: The yellow fruit could be entirely outside the bananas.

Type: short
Q: If it rains, the street is wet. The street is dry. What follows?
A: It did not rain
Also: it didn't rain
Choices: It rained ; Nothing follows ; The street is wet
Why: This is modus tollens, a valid form.

Type: short
Q: If it rains, the street is wet. The street is wet. Must it have rained?
A: No
Choices: Yes ; Only if it's cloudy ; Only in summer
Why: Affirming the consequent is invalid; a street cleaner could have wet the street.

Type: short
Q: No reptiles are mammals. All snakes are reptiles. Are any snakes mammals?
A: No
Choices: Yes ; Some are ; It can't be determined
Why: Snakes sit inside reptiles, which share nothing with mammals.

Type: explain
Q: How does a Venn diagram show that "All bananas are fruit; some fruit is yellow; so some bananas are yellow" is invalid?
Model: You draw the banana circle inside the fruit circle, then try to draw the yellow circle overlapping fruit but not bananas. Because you can, there's a possible case where both premises are true and the conclusion is false. An argument is valid only if no such picture can be drawn.
Why: A single counter-picture is enough to prove invalidity.
