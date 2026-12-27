---
id: dynamic-programming
title: Dynamic programming: remembering answers
unit: algorithms
visuals: photo:Dynamic programming | cmap:Overlapping subproblems ; Memoization ; Fibonacci ; Optimal substructure ; Caching
photo_from: computer-science-fundamentals/algorithms-data-structur-2
builds_on: big-o
sources: Dynamic programming, Wikipedia => https://en.wikipedia.org/wiki/Dynamic_programming ;; Levenshtein distance, Wikipedia => https://en.wikipedia.org/wiki/Levenshtein_distance ;; Memoization, Wikipedia => https://en.wikipedia.org/wiki/Memoization ;; Richard E. Bellman, Wikipedia => https://en.wikipedia.org/wiki/Richard_E._Bellman
---

## Why it matters

In this lesson: overlapping subproblems, memoization, the Fibonacci example, optimal substructure and edit distance.

Some problems break into smaller pieces that repeat again and again. Dynamic programming solves each piece once and remembers the answer, turning programs that would run for hours into ones that finish instantly. It runs inside your phone's autocorrect, map apps and DNA research.

## The basic idea

The Fibonacci numbers, 1, 1, 2, 3, 5, 8, 13 and so on, each the sum of the two before, show the problem. A naive recursive function computes fib(n) by calling fib(n − 1) and fib(n − 2), and each of those calls the same smaller values over and over. Computing fib(50) this way takes about 25 billion function calls, because the number of calls roughly doubles each time n goes up by one or two.

**Memoization** fixes it: store each answer the first time you compute it, and look it up afterwards. Now each value from fib(1) to fib(50) is computed once, so fib(50) takes about 50 steps. In Python, putting the decorator `@functools.cache` above the function does this automatically. The other style, called **tabulation**, fills a table from the smallest case upward, with no recursion at all.

## How it works

Dynamic programming applies when a problem has two properties. **Overlapping subproblems** means the same smaller pieces come up many times. **Optimal substructure** means the best answer to the whole problem can be built from the best answers to its pieces. The American mathematician Richard Bellman named the method in the 1950s.

Example: Autocorrect uses **edit distance**, also called Levenshtein distance after the Soviet mathematician Vladimir Levenshtein, who described it in 1965. It is the fewest single-letter insertions, deletions or substitutions needed to turn one word into another. To turn "kitten" into "sitting": substitute k with s (sitten), substitute e with i (sittin), and insert g at the end (sitting). That is 3 edits, and no shorter path exists. A program finds this by filling a grid with one row per letter of the first word and one column per letter of the second, 7 × 8 = 56 cells including empty starts. Each cell uses the three cells next to it, so the whole grid takes 56 small steps, fast enough to run on every keystroke.

The same idea powers DNA sequence comparison, route planning and the knapsack problem: choosing the most valuable set of items that fits under a weight limit.

## Watch out for

Memoization trades memory for speed. You store every answer, so very large problems can use a lot of memory. And not every recursive problem benefits: if the subproblems never repeat, as in merge sort, caching saves nothing. Check for overlap before reaching for dynamic programming.

## Questions

Type: short
Q: Why is a naive recursive Fibonacci function so slow?
A: It recomputes the same smaller values over and over
Also: repeated work ; overlapping subproblems ; it recalculates the same values
Choices: It uses too much memory ; Addition is slow on computers ; It sorts the numbers first
Why: The number of calls grows exponentially because the same subproblems are solved again and again.

Type: short
Q: What is memoization?
A: Storing each answer the first time it is computed and reusing it
Also: caching results ; remembering answers
Choices: Writing code from memory ; Deleting unused variables ; Splitting a problem in half
Why: It trades memory for speed by never solving the same subproblem twice.

Type: short
Q: Which two properties make a problem suitable for dynamic programming?
A: Overlapping subproblems and optimal substructure
Choices: Sorted input and small size ; Recursion and loops ; Randomness and parallelism
Why: The pieces must repeat, and the best whole answer must be built from best partial answers.

Type: short
Q: What is the edit distance between "kitten" and "sitting"?
A: 3
Also: three
Choices: 2 ; 4 ; 7
Why: Two substitutions and one insertion turn kitten into sitting.

Type: short
Q: About how many steps does a memoized function need to compute fib(50)?
A: About 50
Also: 50
Choices: About 25 billion ; About 2,500 ; About 5
Why: Each value from 1 to 50 is computed once and then looked up.

Type: short
Q: Which Python decorator adds memoization automatically?
A: @functools.cache
Also: functools.cache ; @cache ; lru_cache
Choices: @staticmethod ; @property ; @dataclass
Why: It stores results keyed by the function's arguments.

Type: explain
Q: Why does dynamic programming help with Fibonacci but not with merge sort?
Model: In Fibonacci, the same subproblems, like fib(10), are needed many times, so storing them saves huge amounts of repeated work. Merge sort splits a list into halves that never overlap, so each piece is solved only once anyway. Caching only helps when subproblems repeat.
Why: Overlapping subproblems are what dynamic programming exploits.
