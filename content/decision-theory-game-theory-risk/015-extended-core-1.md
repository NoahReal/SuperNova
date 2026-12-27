---
id: extended-core-1
title: Propositions, connectives, converses and De Morgan's laws
unit: extended-core
visuals: cmap:Proposition ; Conjunction ; Disjunction ; Negation ; Conditional ; Converse ; Contrapositive ; De Morgan | links
photo_from: pre-course-logic-decision-theory/extended-core-1
sources: Logical connective, Wikipedia => https://en.wikipedia.org/wiki/Logical_connective ;; Material conditional, Wikipedia => https://en.wikipedia.org/wiki/Material_conditional ;; Contraposition, Wikipedia => https://en.wikipedia.org/wiki/Contraposition ;; De Morgan's laws, Wikipedia => https://en.wikipedia.org/wiki/De_Morgan%27s_laws
---

## Why it matters

In this lesson: propositions, conjunction, disjunction, negation, conditionals, converses, contrapositives and De Morgan's laws.

Logic is the grammar under rules, laws, contracts and computer code. When a policy says "if you are under 19, you may not buy alcohol", knowing exactly what follows, and what doesn't, keeps you from misreading it. These are the building blocks for everything else in formal reasoning.

## The basic idea

A **proposition** is a statement that is either true or false: "Halifax is in Nova Scotia." Questions and commands are not propositions.

You combine propositions with connectives:

- **Conjunction**, "A and B": true only when both are true.
- **Disjunction**, "A or B": true when at least one is true. In logic "or" is inclusive, so both being true counts.
- **Negation**, "not A": flips the truth value.
- **Conditional**, "if A then B": false only when A is true and B is false. In every other case it counts as true.

From a conditional "if A then B" you can form two relatives. The **converse** is "if B then A", which is a different claim and may be false. The **contrapositive** is "if not B then not A", which always has the same truth value as the original.

**De Morgan's laws**, named after British logician Augustus De Morgan, show how negation moves inside: "not (A and B)" equals "not A or not B", and "not (A or B)" equals "not A and not B".

## How it works

Example: Ontario sets its legal drinking age at 19. Take the rule "if a person is under 19, they may not buy alcohol." The contrapositive, "if a person may buy alcohol, they are not under 19", says the same thing. The converse, "if a person may not buy alcohol, they are under 19", is false: a 40-year-old who is visibly drunk can be refused service. Now apply De Morgan. A store sign reading "No entry if not (over 19 and carrying ID)" means "no entry if under 19 or not carrying ID". You only need to fail one condition to be turned away.

A truth table makes the conditional concrete. With A and B each true or false there are 4 rows, and "if A then B" is false in just one: A true, B false.

## Watch out for

A conditional with a false "if" part is true, which surprises people. "If pigs fly, I'll pay you $100" is never broken, because pigs never fly. The rule only fails when the condition happens and the promise doesn't.

## Questions

Type: short
Q: Which of these is a proposition?
A: Halifax is in Nova Scotia
Also: a statement that is true or false
Choices: Is Halifax in Nova Scotia? ; Go to Halifax. ; Wow, Halifax!
Why: Only a statement can be true or false.

Type: short
Q: A is true and B is true. Is "A or B" true in logic?
A: Yes
Also: true
Choices: No, because or is exclusive ; Only if A and B are the same statement ; It cannot be decided
Why: Logical or is inclusive: at least one true is enough.

Type: short
Q: In which single case is "if A then B" false?
A: A is true and B is false
Also: A true, B false
Choices: A is false and B is true ; Both are false ; Both are true
Why: The rule only breaks when the condition holds and the result doesn't.

Type: short
Q: What is the contrapositive of "if it's a dog, it's a mammal"?
A: If it's not a mammal, it's not a dog
Also: not a mammal, so not a dog
Choices: If it's a mammal, it's a dog ; If it's not a dog, it's not a mammal ; It's a dog and a mammal
Why: The contrapositive negates and swaps both parts, and it always matches the original.

Type: short
Q: The converse of a true conditional is
A: Not necessarily true
Also: sometimes false ; may be false
Choices: Always true ; Always false ; The same as the contrapositive
Why: "If mammal then dog" is false even though "if dog then mammal" is true.

Type: short
Q: By De Morgan's law, "not (A or B)" equals what?
A: Not A and not B
Also: neither A nor B
Choices: Not A or not B ; A and B ; Not A or B
Why: Negating an or turns it into an and of negations.

Type: short
Q: How many rows does a truth table for two propositions have?
A: 4
Also: four
Choices: 2 ; 3 ; 8
Why: Each proposition has 2 values, so 2 x 2 = 4 combinations.

Type: explain
Q: Why is "if you're under 19, you may not buy alcohol" not the same as "if you may not buy alcohol, you're under 19"?
Model: The second statement is the converse of the first, and a converse can be false when the original is true. People can be refused alcohol for other reasons, such as being intoxicated or lacking ID. Only the contrapositive, "if you may buy alcohol, you're not under 19", is guaranteed to match the original rule.
Why: Reversing a conditional changes its meaning.
