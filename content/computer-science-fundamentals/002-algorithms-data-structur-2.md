---
id: algorithms-data-structur-2
title: Recursion, dynamic programming and P vs NP
unit: algorithms-data-structur
visuals: photo:Dynamic programming | links
builds_on: algorithms-data-structur-1
sources: Dynamic programming, Wikipedia => https://en.wikipedia.org/wiki/Dynamic_programming ;; P versus NP problem, Wikipedia => https://en.wikipedia.org/wiki/P_versus_NP_problem ;; P vs NP, Clay Mathematics Institute => https://www.claymath.org/millennium/p-vs-np/
---

## Why it matters

In this lesson: recursion, dynamic programming, the time-space trade-off and P vs NP.

Some problems look impossible until you notice you're solving the same small piece over and over. Dynamic programming turns hours of work into milliseconds, and P vs NP asks whether that kind of shortcut exists for every hard problem. Online banking depends on the answer.

## The basic idea

A **recursive** function solves a problem by calling itself on a smaller version of the same problem. It needs two parts: a **base case** that answers directly and stops, and a **recursive case** that moves toward the base case. Leave out the base case and the calls never end until the program runs out of stack memory.

**Dynamic programming** is for problems whose smaller pieces overlap. Instead of solving the same piece again and again, you solve each one once and store the answer, either in a cache as you go (**memoization**) or in a table filled from the bottom up. This is the **time-space trade-off**: you spend memory to save time.

**P vs NP** is the biggest open question in computer science. **P** is the set of problems a computer can solve quickly, meaning in polynomial time. **NP** is the set whose answers can be *checked* quickly. A filled-in Sudoku is easy to check; finding the solution to a giant Sudoku seems much harder. The question is whether every problem that is quick to check is also quick to solve. Stephen Cook posed it formally in 1971, and the Clay Mathematics Institute offers US$1 million for a proof either way. It is still unsolved.

## How it works

The Fibonacci numbers show the trade-off clearly. Each number is the sum of the two before it: 0, 1, 1, 2, 3, 5, 8.

Example: Compute the 30th Fibonacci number in Python, first plainly and then with a cache.

```python
from functools import lru_cache
calls = 0
def fib(n):
    global calls
    calls += 1
    return n if n < 2 else fib(n - 1) + fib(n - 2)

@lru_cache(maxsize=None)
def fast_fib(n):
    return n if n < 2 else fast_fib(n - 1) + fast_fib(n - 2)

print(fib(30), calls)
print(fast_fib(30), fast_fib.cache_info().misses)
```

Both give 832,040. The plain version makes 2,692,537 calls because it recomputes the same values millions of times. The cached version computes each of the 31 values from 0 to 30 once.

## Watch out for

Dynamic programming only helps when subproblems repeat. Merge sort is recursive too, but its halves never overlap, so caching would save nothing. Also, most experts believe P does not equal NP; if it turned out to be equal with a practical method, much of today's encryption could be broken.

## Questions

Type: short
Q: What are the two parts every recursive function needs?
A: A base case and a recursive case
Also: base case and recursive case
Choices: A loop and a counter ; A variable and a constant ; An input and a print statement
Why: The base case stops the calls; the recursive case moves toward it.

Type: short
Q: What happens to a recursive function that never reaches a base case?
A: It runs out of stack memory and crashes
Also: stack overflow ; it never stops
Choices: It returns zero ; It slowly speeds up ; It switches to a loop on its own
Why: Every call adds a frame to the call stack until the memory set aside for it runs out.

Type: short
Q: What kind of problem does dynamic programming help with?
A: One whose subproblems overlap and repeat
Also: overlapping subproblems
Choices: One with no smaller pieces ; One that must be solved at random ; One whose data is already sorted
Why: Storing each repeated answer once is where the savings come from.

Type: short
Q: What is it called when a function stores its past results so repeated calls return instantly?
A: Memoization
Also: caching ; memoisation
Choices: Recursion ; Compilation ; Encryption
Why: Memoization is the top-down form of dynamic programming.

Type: short
Q: The plain recursive Fibonacci makes about 2.7 million calls for the 30th number. How many distinct values does the cached version compute?
A: 31
Also: thirty-one
Choices: 30 ; 832,040 ; 2,692,537
Why: It computes each value from 0 to 30 once and reuses it.

Type: short
Q: What does the P vs NP question ask?
A: Whether every problem that is quick to check is also quick to solve
Also: if checking is as easy as solving
Choices: Whether computers can think ; Whether every program eventually stops ; Whether faster chips make all problems easy
Why: NP problems can be verified fast; P problems can be solved fast.

Type: short
Q: Which organization offers US$1 million for solving P vs NP?
A: The Clay Mathematics Institute
Also: Clay Institute ; Clay
Choices: The Nobel Foundation ; Google ; The Turing Award committee
Why: It is one of the Clay Millennium Prize Problems announced in 2000.
