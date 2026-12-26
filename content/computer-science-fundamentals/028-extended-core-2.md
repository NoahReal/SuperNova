---
id: extended-core-2
title: Compilers, interpreters and debugging
unit: extended-core
visuals: photo:Syntax error | links
builds_on: extended-core-1
photo_from: pre-course-computer-science/extended-core-2
sources: Compiler, Wikipedia => https://en.wikipedia.org/wiki/Compiler ;; Interpreter (computing), Wikipedia => https://en.wikipedia.org/wiki/Interpreter_(computing) ;; Log Book With Computer Bug, Smithsonian National Museum of American History => https://americanhistory.si.edu/collections/object/nmah_334663 ;; Software bug, Wikipedia => https://en.wikipedia.org/wiki/Software_bug
---

## Why it matters

In this lesson: compilers, interpreters, debugging, syntax errors, logic errors, pseudocode and flowcharts.

Professional programmers spend a large share of their time not writing new code but finding out why existing code does the wrong thing. Knowing how code gets turned into something a machine can run, and the different ways it can go wrong, makes that hunt much faster.

## The basic idea

Source code must be translated into instructions the processor understands. A **compiler** translates the whole program ahead of time into a separate file of machine code, which then runs on its own. C, C++, Rust and Go work this way. Compiled programs tend to run fast, and many errors are caught before the program ever runs. An **interpreter** reads and carries out the program as it goes, with no separate output file to build first. That makes it quick to try things. Python's standard version mixes the two: it compiles your code to an intermediate **bytecode**, then an interpreter runs it. JavaScript engines in browsers compile the hottest code to machine code while it runs, a technique called **just-in-time** (JIT) compilation.

Errors come in two broad kinds. A **syntax error** breaks the language's grammar, such as a missing bracket. The translator refuses to run it and usually points to the spot, so syntax errors are the easy ones. A **logic error** is valid code that does the wrong thing. Nothing crashes; the answers are just wrong, and only testing catches it.

Before writing code, many programmers sketch the steps in **pseudocode**, plain-language steps that look like code but follow no strict rules, or in a **flowchart**, boxes and arrows showing decisions and loops. Both help you spot a flaw in the plan before it becomes a flaw in the program.

## How it works

**Debugging** is detective work: reproduce the problem, narrow down where it happens, form a guess, test it and fix the cause. The word got a famous mascot on September 9, 1947, when operators of the Harvard Mark II computer found a moth stuck in a relay and taped it into the logbook as the "first actual case of bug being found". Grace Hopper often told the story, and the page is now held by the Smithsonian.

Example: This function should average three test marks.

```python
def average(marks):
    total = 0
    for i in range(1, len(marks)):    # bug: skips marks[0]
        total += marks[i]
    return total / len(marks)

def average_fixed(marks):
    return sum(marks) / len(marks)

marks = [90, 70, 80]
print(average(marks), average_fixed(marks))
```

It prints `50.0 80.0`. The first version runs without complaint but is wrong, a logic error. Printing `total` inside the loop would show 70, then 150, never including the 90, which points straight to the loop starting at index 1 instead of 0.

## Watch out for

"It runs" is not the same as "it works". A program with no error messages can still be wrong. Check results against a case you can work out by hand, as with 90, 70 and 80 averaging 80.

## Questions

Type: short
Q: What does a compiler produce?
A: A separate machine-code program translated ahead of time
Also: an executable ; machine code
Choices: A flowchart ; Pseudocode ; Nothing, it runs code line by line
Why: The compiled file then runs without the compiler.

Type: short
Q: Which kind of error does Python refuse to run at all?
A: A syntax error
Also: syntax ; SyntaxError
Choices: A logic error ; An off-by-one error ; A wrong answer
Why: Code that breaks the grammar can't be translated.

Type: short
Q: What is a logic error?
A: Valid code that runs but gives the wrong result
Also: wrong output without crashing
Choices: A missing bracket ; A misspelled keyword ; A full hard drive
Why: Only testing reveals it, because nothing crashes.

Type: short
Q: What does Python's standard version compile source code into before running it?
A: Bytecode
Also: byte code
Choices: HTML ; A flowchart ; JavaScript
Why: Its interpreter then runs the bytecode.

Type: short
Q: What was found in the Harvard Mark II in 1947 and taped into its logbook?
A: A moth
Also: an insect ; a bug
Choices: A mouse ; A spider ; A beetle
Why: The log called it the "first actual case of bug being found".

Type: short
Q: What does the buggy average function print for 90, 70 and 80?
A: 50.0
Also: 50
Choices: 80.0 ; 240.0 ; It crashes
Why: It skips the first mark and divides 150 by 3.

Type: explain
Q: Why are logic errors usually harder to find than syntax errors?
Model: A syntax error stops the program before it runs and the tool points to the spot. A logic error runs normally and produces plausible but wrong output, so you only notice it by checking results against cases you can work out yourself.
Why: The computer can check grammar, but not your intentions.
