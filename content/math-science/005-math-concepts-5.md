---
id: math-concepts-5
title: Logic, proof and the great unsolved problems
unit: math-concepts
visuals: photo:Euler's identity | links
builds_on: math-concepts-4
sources: Boolean algebra, Wikipedia => https://en.wikipedia.org/wiki/Boolean_algebra ;; Gödel's incompleteness theorems, Wikipedia => https://en.wikipedia.org/wiki/G%C3%B6del%27s_incompleteness_theorems ;; Millennium Prize Problems, Clay Mathematics Institute => https://www.claymath.org/millennium-problems/ ;; Fermat's Last Theorem, Wikipedia => https://en.wikipedia.org/wiki/Fermat%27s_Last_Theorem
---

## Why it matters

In this lesson: Boolean logic, Gödel's incompleteness theorems, Euler's identity, P vs NP, Fermat's Last Theorem and the Poincaré conjecture.

Every search you type into Google runs on Boolean logic, and the security of online banking depends on whether P vs NP has the answer most experts expect. These ideas sit at the line between what maths can do and what it may never do.

## The basic idea

Mathematics runs on logic and proof, and some of its biggest results are about the limits of proof itself.

**Boolean logic**, set out by the English mathematician George Boole in 1847 and 1854, is algebra with only two values, true and false (1 and 0). Its operations are AND, OR and NOT. Every computer chip is built from billions of tiny switches doing exactly this.

In 1931 the Austrian logician Kurt Gödel proved his **incompleteness theorems**: any consistent set of rules strong enough to do ordinary arithmetic contains true statements it can never prove. Maths can never be fully wrapped up by one system.

**Euler's identity**, e^(iπ) + 1 = 0, links five key numbers (e, i, π, 1 and 0) in one line and is often called the most beautiful equation.

## How it works

Some problems take centuries. **Fermat's Last Theorem** says no whole numbers a, b, c satisfy aⁿ + bⁿ = cⁿ when n is greater than 2. Pierre de Fermat claimed a proof in about 1637; Andrew Wiles finally proved it in 1994. The **Poincaré conjecture**, about the shape of three-dimensional spaces, was proved by Grigori Perelman in 2002-2003. He turned down both the Fields Medal and a $1 million prize.

**P vs NP** is still open. It asks whether every problem whose answer is quick to check is also quick to solve. It is one of the Clay Mathematics Institute's seven Millennium Prize Problems, each worth $1 million; only the Poincaré conjecture has been solved.

Example: A smoke alarm with a test button sounds if (smoke AND battery OK) OR (test button pressed). Take smoke = 1, battery OK = 0, button = 0. Work it through: 1 AND 0 = 0, then 0 OR 0 = 0, so the alarm stays silent, a dead battery means no warning. Now press the button: 0 OR 1 = 1, and it sounds. Engineers build this from two logic gates, one AND and one OR.

## Watch out for

Gödel did not show that mathematics is broken or that "nothing can be proved." Almost all everyday maths is proved and solid. He showed that no single fixed set of rules can capture every true statement about numbers.

## Questions

Type: short
Q: In Boolean logic, what is 1 AND 0?
A: 0
Also: false ; zero
Choices: 1 ; 2 ; It is undefined
Why: AND is only true when both inputs are true.

Type: short
Q: In Boolean logic, what is 1 OR 0?
A: 1
Also: true ; one
Choices: 0 ; 2 ; 10
Why: OR is true when at least one input is true.

Type: short
Q: Who proved in 1931 that any consistent system strong enough for arithmetic has true statements it cannot prove?
A: Kurt Gödel
Also: Gödel ; Godel
Choices: George Boole ; David Hilbert ; Alan Turing
Why: Gödel's incompleteness theorems ended the hope of one complete set of rules for all of maths.

Type: short
Q: Which five numbers does Euler's identity, e^(iπ) + 1 = 0, connect?
A: e, i, π, 1 and 0
Also: e i pi 1 0
Choices: 1, 2, 3, 4 and 5 ; e, π, φ, 1 and 0 ; i, φ, √2, 1 and 0
Why: It joins the growth constant e, the imaginary unit i, π, and the identities 1 and 0.

Type: short
Q: Who proved Fermat's Last Theorem in 1994?
A: Andrew Wiles
Also: Wiles
Choices: Grigori Perelman ; Terence Tao ; John Nash
Why: Wiles finished a proof of a claim Fermat had scribbled in a margin around 1637.

Type: short
Q: Which Millennium Prize Problem has been solved?
A: The Poincaré conjecture
Also: Poincare conjecture
Choices: P vs NP ; The Riemann Hypothesis ; The Navier-Stokes problem
Why: Grigori Perelman proved it, then declined the $1 million prize.

Type: short
Q: An alarm sounds if (smoke AND battery OK) OR button pressed. Smoke = 1, battery OK = 1, button = 0. Does it sound?
A: Yes
Also: 1 ; true ; it sounds
Choices: No ; Only if the button is pressed ; It depends on the time
Why: 1 AND 1 = 1, and 1 OR 0 = 1, so the alarm sounds.
