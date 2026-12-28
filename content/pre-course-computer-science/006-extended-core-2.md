---
id: extended-core-2
title: Running code and hunting bugs: compilers, interpreters and logic errors
unit: extended-core
visuals: photo:Syntax error | links
builds_on: extended-core-1
sources: Mars Climate Orbiter, Wikipedia => https://en.wikipedia.org/wiki/Mars_Climate_Orbiter ;; Compiler, Wikipedia => https://en.wikipedia.org/wiki/Compiler ;; Pseudocode, Wikipedia => https://en.wikipedia.org/wiki/Pseudocode
---

## Why it matters

In this lesson: compilers, interpreters, debugging, syntax errors, logic errors, pseudocode, flowcharts and constants.

Every programmer spends a good share of the day finding out why code does not do what they meant. Some mistakes are caught by the computer in a second. Others run happily and give a wrong answer. Knowing which kind you face tells you where to look.

## The basic idea

The CPU cannot run source code directly. A **compiler** translates a whole program into another form, often machine code, before you run it; C and Rust work this way. In May 1952 Grace Hopper's team at Remington Rand built one of the first, for a system called A-0. An **interpreter** carries out a program as it goes. Python is usually called interpreted, though it first turns your code into a compact internal form called bytecode.

A **syntax error** breaks the grammar of the language, such as a missing bracket. The computer refuses to run the code and points near the problem. A **logic error** follows the grammar but does the wrong thing, so there is no message at all.

Planning reduces both. **Pseudocode** is an outline in plain language, and a **flowchart** draws the same steps as boxes and arrows, with diamonds for decisions. A **constant** is a named value that should not change, such as `FREEZING_F = 32`, which is clearer than a bare 32 in the middle of a formula.

**Debugging** is finding and fixing errors. Reproduce the problem, guess a cause, test that guess, and change one thing at a time.

## How it works

A small logic error first. To turn Celsius into Fahrenheit, multiply by 9, divide by 5, then add 32. Someone writes `c * 9 / (5 + 32)`. It runs. For 100 degrees it gives about 24.3, when water boils at 212. Testing with an answer you already know exposes it at once. The fix is `c * 9 / 5 + 32`.

Example: On September 23, 1999, NASA lost contact with the Mars Climate Orbiter as it arrived at Mars. One piece of ground software, supplied by Lockheed Martin, reported thruster impulse in pound-force seconds. The software that used those numbers expected newton-seconds, as the specification required. One pound-force is about 4.45 newtons, so every figure was wrong by a factor of 4.45. The planned route would have passed about 226 kilometres above the surface. The real one went much lower, and the spacecraft was lost. Nothing had crashed and no error appeared. Each program did just what it was told, and the numbers simply meant different things.

## Watch out for

"It runs" does not mean "it's right." No error message only tells you the grammar is fine. Check your code with inputs whose answers you know, including awkward ones such as zero, a negative number and an empty list. Put units in your names too: `impulse_newton_seconds` is hard to misread.

## Questions

Type: short
Q: A program runs without complaint but gives 24.3 instead of 212. What kind of error is it?
A: A logic error
Also: logic error
Choices: A syntax error ; A compiler error ; A flowchart error
Why: The grammar is fine, so the computer has nothing to complain about, but the method is wrong.

Type: short
Q: What kind of error is a missing closing bracket?
A: A syntax error
Also: syntax error
Choices: A logic error ; A rounding error ; A unit error
Why: It breaks the rules of the language, so the code will not run.

Type: short
Q: Which tool translates a whole program before it runs?
A: A compiler
Also: compiler
Choices: An interpreter ; A debugger ; A flowchart
Why: An interpreter carries out the program as it goes instead.

Type: short
Q: Whose team built the A-0 compiler in 1952?
A: Grace Hopper's
Also: Grace Hopper ; Hopper
Choices: Alan Turing's ; Ada Lovelace's ; Linus Torvalds's
Why: Her team at Remington Rand also gave the word "compiler" its computing meaning.

Type: short
Q: What mix-up led to the loss of the Mars Climate Orbiter?
A: One program used US customary units and another expected metric
Also: units mismatch ; pound-force seconds vs newton-seconds
Choices: A missing bracket stopped the engine ; The clock counted from zero ; Two programs ran at the same time
Why: The impulse figures were off by a factor of about 4.45.

Type: short
Q: What does a diamond shape stand for in a flowchart?
A: A decision
Also: decision ; a yes or no question
Choices: The start ; A stored file ; A constant
Why: Arrows leave the diamond for each possible answer.

Type: short
Q: Why write FREEZING_F = 32 instead of typing 32 in a formula?
A: The name shows what the number means and keeps it in one place
Also: clarity ; named constant
Choices: The program runs only if constants are named ; It makes the number bigger ; It turns the number into text
Why: Named constants make wrong or misplaced numbers easier to spot.

Type: explain
Q: Why was the Mars Climate Orbiter's bug so hard to notice before the loss?
Model: Both programs were valid and ran without errors, so no computer flagged a problem. The mistake lay in what the numbers meant: one side sent pound-force seconds and the other read them as newton-seconds. Only checking the results against an independent answer, or labelling the units, would have revealed it.
Why: Logic errors hide because the machine does exactly what the code says.
