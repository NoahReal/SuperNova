---
id: computability
title: What computers can never do
unit: limits
visuals: cmap:Alan Turing ; Turing machine ; Halting problem ; Undecidable problems ; Church-Turing thesis
builds_on: p-vs-np
sources: Halting problem, Wikipedia => https://en.wikipedia.org/wiki/Halting_problem ;; Turing machine, Wikipedia => https://en.wikipedia.org/wiki/Turing_machine ;; Collatz conjecture, Wikipedia => https://en.wikipedia.org/wiki/Collatz_conjecture ;; Alan Turing, Wikipedia => https://en.wikipedia.org/wiki/Alan_Turing
---

## Why it matters

In this lesson: Turing machines, the halting problem, proof by contradiction, undecidable questions in practice and Alan Turing's life.

Before electronic computers existed, a young British mathematician proved that some problems can never be solved by any program, however clever or powerful. That result still shapes software today: it is why no antivirus can catch every virus and no tool can find every bug.

## The basic idea

In 1936, Alan Turing described a simple imaginary machine: a long tape of symbols, a head that reads and writes one symbol at a time, and a short table of rules. He argued that anything that can be computed at all can be computed by such a **Turing machine**. Every modern computer and programming language is equivalent in power to it, given enough memory and time.

Turing then proved that the **halting problem** is undecidable. No program can examine every possible program with every possible input and always correctly say whether it will eventually stop or run forever.

The proof is a clever contradiction. Imagine a perfect halt-checker exists. Build a new program that asks the checker about itself, then does the opposite: if the checker says "halts," it loops forever; if the checker says "loops," it stops. Either answer the checker gives is wrong, so a perfect checker cannot exist.

## How it works

Many practical questions turn out to be equivalent to the halting problem: no tool can perfectly detect all bugs, all viruses or all infinite loops in arbitrary code. Real tools use approximations that catch many cases but not all.

Example: Here is a tiny program whose halting nobody can predict for all inputs. Start with a whole number. If it is even, halve it; if it is odd, multiply by 3 and add 1. Stop when you reach 1. Starting from 6: 6, 3, 10, 5, 16, 8, 4, 2, 1, which takes 8 steps. Starting from 27 takes 111 steps and climbs as high as 9,232 before falling to 1. The Collatz conjecture, posed by Lothar Collatz in 1937, says every starting number eventually reaches 1. Computers have checked enormous ranges of numbers, but no one has proved it, so no one can say for certain that this five-line loop always halts.

Turing's wartime work at Bletchley Park helped break German Enigma codes. He was prosecuted for homosexuality in 1952 and died in 1954. The UK government apologized in 2009, he was pardoned in 2013, and in 2021 he appeared on the Bank of England's £50 note.

## Watch out for

Undecidable does not mean very hard. It means no algorithm can solve every case, no matter how much time or computing power is available. A hard problem might yield to a faster computer; an undecidable one never will.

## Questions

Type: short
Q: In what year did Alan Turing describe his imaginary computing machine?
A: 1936
Choices: 1946 ; 1916 ; 1956
Why: He described it in a paper on what can be computed, before electronic computers existed.

Type: short
Q: What does the halting problem ask?
A: Whether a program will eventually stop or run forever
Also: whether a program halts
Choices: How fast a program runs ; Whether a program has viruses ; How much memory a program needs
Why: Turing proved no program can answer this correctly for every case.

Type: short
Q: What kind of argument proves the halting problem is undecidable?
A: Proof by contradiction
Also: contradiction ; self-reference
Choices: Proof by example ; Testing every program ; A statistical survey
Why: A program that does the opposite of the checker's prediction breaks any checker.

Type: short
Q: Starting from 6, how many steps does the Collatz process take to reach 1?
A: 8
Also: eight
Choices: 6 ; 3 ; 111
Why: 6, 3, 10, 5, 16, 8, 4, 2, 1 is eight steps.

Type: short
Q: Why can no antivirus detect every possible virus?
A: Perfect detection would solve an undecidable problem
Also: it is equivalent to the halting problem ; undecidability
Choices: Computers are too slow today ; Viruses are encrypted ; Antivirus companies don't try hard enough
Why: Deciding what arbitrary code will do is undecidable in general.

Type: short
Q: Where did Turing help break German Enigma codes?
A: Bletchley Park
Choices: Los Alamos ; Cambridge University ; MIT
Why: The codebreaking shortened the Second World War.

Type: explain
Q: What is the difference between an undecidable problem and a very hard one?
Model: A very hard problem, like the travelling salesman problem, can always be solved in principle by an algorithm, even if it takes enormous time. An undecidable problem, like the halting problem, has no algorithm that works for every input, no matter how much time or power you give it. Faster computers help with hard problems but never with undecidable ones.
Why: Undecidability is a limit of logic, not of hardware.
