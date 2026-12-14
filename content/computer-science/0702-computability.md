---
id: computability
title: What computers can never do
unit: limits
visuals: cmap:Alan Turing ; Turing machine ; Halting problem ; Undecidable problems ; Church-Turing thesis
builds_on: p-vs-np
---

## Why it matters

Before electronic computers existed, a young British mathematician proved that some problems can never be solved by any program, however clever or powerful. That result still shapes software today.

## The basic idea

In 1936, Alan Turing described a simple imaginary machine: a tape of symbols, a head that reads and writes, and a set of rules. He argued that anything that can be computed at all can be computed by such a Turing machine. Every modern computer and programming language is equivalent in power to it.

Turing then proved the halting problem is undecidable: no program can examine every possible program and input and always correctly say whether it will eventually stop or run forever.

## How it works

The proof is a clever contradiction: imagine a perfect halt-checker, then build a program that asks the checker about itself and does the opposite. Either answer the checker gives is wrong, so it cannot exist.

Many practical questions turn out to be equivalent: no tool can perfectly detect all bugs, all viruses or all infinite loops in arbitrary code. Real tools use approximations that catch many cases but not all.

## A closer look

Turing's wartime work at Bletchley Park helped break German Enigma codes, shortening the Second World War. He was later prosecuted for homosexuality in 1952 and died in 1954. The UK government apologised in 2009, he was pardoned in 2013, and in 2021 he appeared on the Bank of England's 50-pound note. Computing's highest honour, the Turing Award, carries his name.

## Watch out for

Undecidable does not mean very hard; it means no algorithm can solve every case, no matter how much time or computing power is available.
## Questions

Type: recall
Q: What is the halting problem?
A: Deciding, for any program and input, whether the program will eventually stop or run forever; Turing proved no program can always answer it correctly.
Why: Undecidable.

Type: recall
Q: What is a Turing machine?
A: An imaginary machine with a tape, a read-write head and rules, which can compute anything that is computable.
Why: Described in 1936.

Type: recall
Q: Why can no antivirus program detect every possible virus?
A: Perfectly deciding what arbitrary code will do is undecidable, like the halting problem; real tools approximate.
Why: Limits of computation.

Type: short
Q: In what year did Turing publish his paper on computable numbers?
A: 1936.
Also: 1936
Why: Before electronic computers existed.

Type: explain
Q: In two to four sentences of your own, explain what computers can never do, with one specific example.
Model: In 1936, Alan Turing described a simple imaginary machine: a tape of symbols, a head that reads and writes, and a set of rules. He argued that anything that can be computed at all can be computed by such a Turing machine. Every modern computer and programming language is equivalent in power to it.
