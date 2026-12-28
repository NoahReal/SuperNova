---
id: deep-dive-more-discrete-2
title: Graph colouring, Boolean algebra, relations and hashing
unit: deep-dive-more-discrete
visuals: photo:Cryptographic hash function | links
builds_on: deep-dive-more-discrete-1
sources: Four color theorem, Wikipedia => https://en.wikipedia.org/wiki/Four_color_theorem ;; The four colour theorem, MacTutor History of Mathematics => https://mathshistory.st-andrews.ac.uk/HistTopics/The_four_colour_theorem/ ;; Birthday problem, Wikipedia => https://en.wikipedia.org/wiki/Birthday_problem
---

## Why it matters

In this lesson: graph colouring, Boolean algebra, sets, equivalence relations, recurrences, basic probability, cryptographic hashing and the counting principle.

These are the pieces of discrete maths that show up inside working technology. Boolean algebra is how a chip adds numbers, hashing is how websites store passwords, and graph colouring is how a school builds an exam timetable with no clashes.

## The basic idea

**Graph colouring** assigns colours to vertices so that no edge joins two of the same colour; the four colour theorem says four suffice for any flat map. **Boolean algebra** works with true and false using AND, OR and NOT, and every digital circuit is built from it. For **sets**, the union holds elements in either set and the intersection holds those in both.

An **equivalence relation** is reflexive (a relates to a), symmetric (if a relates to b, then b to a) and transitive (if a to b and b to c, then a to c). "Has the same birthday as" is one, and it splits people into 366 possible classes, one per date, Feb. 29 included. A **recurrence** defines terms from earlier ones, like Fibonacci. For independent events, probabilities multiply: two sixes on two dice has probability 1/6 × 1/6 = 1/36. The **counting principle** multiplies independent choices: 3 shirts and 4 pants give 12 outfits. A **cryptographic hash** turns any input into a fixed-length output; tiny input changes scramble the output, and it is very hard to reverse.

## How it works

Example: In 1852 Francis Guthrie, colouring a map of the counties of England, noticed that four colours always seemed to be enough. Mathematicians tried for over a century to prove it. Alfred Kempe published a proof in 1879 that was accepted until Percy Heawood found a flaw in 1890; Heawood did prove that five colours always suffice. On June 21, 1976, Kenneth Appel and Wolfgang Haken at the University of Illinois announced a proof that reduced the problem to 1,834 configurations, each checked by computer in over a thousand hours of computing time. Some mathematicians objected that no human could check it by hand. In 2005 Georges Gonthier and Benjamin Werner verified it with the Coq proof assistant, which settled most doubts.

## Watch out for

The gambler's fallacy treats independent events as if they remember the past. After five heads in a row, a fair coin still has a 1/2 chance of heads on the sixth toss. The probability of six heads in a row was small, 1/64, before you started, but once five have happened, only the last toss is in doubt.

## Questions

Type: short
Q: In what year did Appel and Haken announce their proof of the four colour theorem?
A: 1976
Choices: 1852 ; 1890 ; 2005
Why: They announced it on June 21, 1976, using a computer to check the cases.

Type: short
Q: Who first noticed, in 1852, that four colours seemed enough for any map?
A: Francis Guthrie
Also: Guthrie
Choices: Alfred Kempe ; Percy Heawood ; Augustus De Morgan
Why: He was colouring a map of English counties; De Morgan later spread the question.

Type: short
Q: What three properties make a relation an equivalence relation?
A: Reflexive, symmetric and transitive
Choices: Reflexive, antisymmetric and transitive ; Injective, surjective and bijective ; Symmetric, finite and ordered
Why: Missing any one of the three breaks it.

Type: short
Q: A fair die is rolled twice. What is the probability of two sixes?
A: 1/36
Also: 1 in 36
Choices: 1/12 ; 1/6 ; 2/6
Why: Independent events multiply: 1/6 × 1/6.

Type: short
Q: A coin lands heads five times in a row. What is the chance of heads on the next toss?
A: 1/2
Also: 50% ; one half
Choices: 1/64 ; 1/32 ; Less than 1/2, because tails is due
Why: Each toss is independent; the coin has no memory.

Type: short
Q: Which property makes a cryptographic hash useful for storing passwords?
A: It is very hard to reverse
Also: one-way ; hard to invert
Choices: It always outputs the password ; It gets longer with longer inputs ; It never has collisions at all
Why: A site can check a password by hashing it without storing the password itself.

Type: short
Q: How many outfits can you make from 3 shirts and 4 pairs of pants?
A: 12
Choices: 7 ; 64 ; 81
Why: The counting principle multiplies independent choices: 3 × 4.

Type: explain
Q: Why did some mathematicians hesitate to accept Appel and Haken's 1976 proof?
Model: The proof depended on a computer checking well over a thousand configurations, work no person could redo by hand. Critics felt that a proof should be something a human can read and verify step by step. The 2005 formal check in the Coq proof assistant reduced the doubt by relying only on a small trusted program.
Why: The four colour theorem raised the question of what counts as a proof.
