---
id: syllogisms-deduction-2
title: Knights, knaves and boxes with the wrong labels
unit: syllogisms-deduction
visuals: photo:Knight | links
builds_on: syllogisms-deduction-1
photo_from: logic-iq-training/syllogisms-deduction-2
sources: Knights and Knaves, Wikipedia => https://en.wikipedia.org/wiki/Knights_and_Knaves ;; Raymond Smullyan, Wikipedia => https://en.wikipedia.org/wiki/Raymond_Smullyan ;; Contraposition, Wikipedia => https://en.wikipedia.org/wiki/Contraposition ;; Transitive relation, Wikipedia => https://en.wikipedia.org/wiki/Transitive_relation
---

## Why it matters

In this lesson: "some" overlaps and contrapositives, ordering deductions, hidden contradictions, knights and knaves, the three boxes and the truth-teller question.

Logic puzzles turn deduction into a game, and they train the same skills you need for debugging code, reading contracts or spotting a contradiction in someone's story. Each has a short, reliable method once you see it.

## The basic idea

**Some overlap**: some doctors are runners and all runners are healthy, so some doctors are healthy. The doctors who run are runners, and every runner is healthy. **Contrapositive**: "if a number is a multiple of 6, it is even" is equivalent to "if a number is not even, it is not a multiple of 6". The converse, "if even, then a multiple of 6", is false (think of 4).

**Ordering**: Ann is taller than Ben and Ben is taller than Cara, so Ann > Ben > Cara and Cara is shortest. "Taller than" is transitive. **Hidden contradiction**: "all birds can fly; penguins are birds; penguins can't fly" can't all be true, so one statement is false, and the general claim is the weak link.

**Three boxes**: boxes labelled Apples, Oranges and Mixed are all labelled wrongly. Open the one labelled Mixed. It can't really be mixed, so whatever fruit you pull out, say an apple, tells you it's all apples. The box labelled Oranges can't be oranges and can't be apples now, so it's Mixed, and the box labelled Apples must be Oranges.

**Truth teller**: one guard always lies, one always tells the truth, and one door leads out. Ask either guard, "Which door would the other guard say is the exit?" Both point to the wrong door, so take the other one.

## How it works

Example: Logician Raymond Smullyan popularized knights-and-knaves puzzles in his 1978 book *What Is the Name of This Book?* On his island, knights always tell the truth and knaves always lie. A says, "We are both knaves." Suppose A is a knight. Then his statement is true, so he'd be a knave, which is impossible. So A is a knave and his statement is false. "We are both knaves" being false means at least one of them isn't a knave. A is, so B must be the knight. The method always works: assume one case, follow the consequences, and throw out any assumption that contradicts itself.

## Watch out for

In knight-and-knave puzzles, don't assume both people are the same type, and don't forget that a false "and" statement only needs one part to be false. "We are both knaves" is false if just one of them is a knight.

## Questions

Type: short
Q: Some doctors are runners. All runners are healthy. Must some doctors be healthy?
A: Yes
Choices: No ; Only if all doctors run ; It can't be determined
Why: The doctors who run are runners, and all runners are healthy.

Type: short
Q: "If a number is a multiple of 6, it is even." Which statement is equivalent?
A: If a number is not even, it is not a multiple of 6
Also: if not even then not a multiple of 6
Choices: If a number is even, it is a multiple of 6 ; If a number isn't a multiple of 6, it isn't even ; Every number is even
Why: That's the contrapositive, which always has the same truth value.

Type: short
Q: Ann is taller than Ben. Ben is taller than Cara. Who is shortest?
A: Cara
Choices: Ann ; Ben ; It can't be determined
Why: The order is Ann, then Ben, then Cara.

Type: short
Q: A says, "We are both knaves." Knights always tell the truth and knaves always lie. What are A and B?
A: A is a knave and B is a knight
Also: A knave, B knight
Choices: Both are knaves ; Both are knights ; A is a knight and B is a knave
Why: A can't be a knight, and his false statement means B isn't a knave.

Type: short
Q: Three boxes labelled Apples, Oranges and Mixed are all wrong. Which box should you open to fix all labels?
A: The one labelled Mixed
Also: Mixed
Choices: The one labelled Apples ; The one labelled Oranges ; You must open two boxes
Why: It holds only one fruit, and that fact fixes the other two labels by elimination.

Type: short
Q: Who popularized knights-and-knaves puzzles in a 1978 book?
A: Raymond Smullyan
Also: Smullyan
Choices: Lewis Carroll ; Martin Gardner ; Douglas Hofstadter
Why: His book What Is the Name of This Book? made the puzzles famous.

Type: explain
Q: Why does asking "Which door would the other guard say is the exit?" work on either guard?
Model: If you ask the truth-teller, he truthfully reports the liar's answer, which is the wrong door. If you ask the liar, he lies about the truth-teller's answer, which also points to the wrong door. Either way you hear the wrong door, so you take the other one.
Why: Routing the question through both guards adds exactly one lie in every case.
