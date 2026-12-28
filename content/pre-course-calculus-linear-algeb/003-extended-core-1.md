---
id: extended-core-1
title: Functions, slope and the shapes to know on sight
unit: extended-core
visuals: photo:Slope | links
sources: Britney Gallivan's paper folding record, Guinness World Records => https://www.guinnessworldrecords.com/world-records/494571-most-times-to-fold-a-piece-of-paper ;; Mathematics of paper folding, Wikipedia => https://en.wikipedia.org/wiki/Britney_Gallivan ;; Tangent, Wikipedia => https://en.wikipedia.org/wiki/Tangent
---

## Why it matters

In this lesson: Function, Domain and range, Slope, Linear function, Quadratic, Composition, Inverse function and Exponential.

Calculus asks how outputs respond when inputs change, so you need to know a handful of function shapes as well as you know street signs. If you can look at y = 3x + 2 and y = 2ˣ and already picture them, you'll spend your effort on the calculus instead of the algebra.

## The basic idea

The shape of a function tells you how it changes.

A **linear function**, y = mx + b, changes by the same amount every step. Its **slope** m is rise over run: change in y divided by change in x. A **quadratic** such as y = x² has a slope that itself changes steadily, giving a U-shaped parabola. An **exponential** such as y = 2ˣ multiplies by the same factor every step.

The **domain** is the set of inputs a function accepts, and the **range** is the set of outputs it produces. The function √x accepts only x ≥ 0 if you're using real numbers.

A **composition** f(g(x)) feeds one function into another, inside first. An **inverse function** runs a function backward: if f turns 3 into 8, its inverse turns 8 into 3.

## How it works

To find a slope, take two points and divide. From (2, 5) to (6, 17), the slope is (17 − 5)/(6 − 2) = 3.

For a composition, order matters. If f(x) = x² and g(x) = x + 1, then f(g(2)) = 3² = 9, but g(f(2)) = 4 + 1 = 5.

Example: On January 27, 2002, Britney Gallivan, a high school student in Pomona, California, folded one long sheet of tissue paper in half 12 times. Many people had thought seven or eight folds was the limit. Each fold doubles the layers, so after n folds there are 2ⁿ of them. Twelve folds make 2¹² = 4,096 layers. If ordinary office paper, about 0.1 mm thick, could be folded that way, the stack would be 4,096 × 0.1 mm, about 41 cm. By 42 folds it would be roughly 440,000 km, farther than the Moon. A linear pattern that added one layer per fold would have reached only 13 layers after 12 folds.

## Watch out for

The notation f⁻¹(x) means the inverse function, not 1/f(x). If f(x) = 2x + 6, the inverse is (x − 6)/2, while the reciprocal is 1/(2x + 6). At x = 10 the first gives 2 and the second gives 1/26. Check an inverse by composing it with the original: you should get x back.

## Questions

Type: short
Q: What is the slope of the line through (2, 5) and (6, 17)?
A: 3
Also: three
Choices: 1/3 ; 4 ; 12
Why: Rise over run is 12 divided by 4.

Type: short
Q: If f(x) = x² and g(x) = x + 1, what is f(g(2))?
A: 9
Also: nine
Choices: 5 ; 6 ; 7
Why: Do the inside first: g(2) = 3, and 3 squared is 9.

Type: short
Q: What is the inverse of f(x) = 2x + 6?
A: (x − 6)/2
Also: x/2 − 3
Choices: 1/(2x + 6) ; 2x − 6 ; x/2 + 6
Why: Undo the steps in reverse order: subtract 6, then divide by 2.

Type: short
Q: How many layers are there after folding a sheet in half 12 times?
A: 4,096
Also: 4096 ; 2^12
Choices: 24 ; 144 ; 1,024
Why: Each fold doubles the count, so the total is 2 to the power 12.

Type: short
Q: What is the domain of √(x − 5) in the real numbers?
A: x ≥ 5
Also: x greater than or equal to 5 ; 5 and up
Choices: x > 0 ; All real numbers ; x ≤ 5
Why: The number under the root can't be negative, so x − 5 must be at least 0.

Type: short
Q: In y = 4x − 7, what does the −7 tell you?
A: Where the line crosses the y-axis
Also: the y-intercept
Choices: How steep the line is ; Where the line crosses the x-axis ; The largest value of y
Why: At x = 0 the output is −7, so that is the y-intercept.

Type: explain
Q: Why does 2ˣ eventually overtake 100x, even though 100x is far ahead at x = 5?
Model: The line 100x gains the same 100 each step, while 2ˣ doubles each step, so its gains keep growing. At x = 5 the values are 32 and 500, but at x = 10 they are 1,024 and 1,000. After that the exponential pulls away, because it's multiplying while the line only adds.
Why: Multiplying by a fixed factor always beats adding a fixed amount in the long run.
