---
id: tier-3-pre-exam-readines-1
title: Ready for the course - optimizing, checking and knowing when a method fails
unit: tier-3-pre-exam-readines
visuals: cmap:Optimisation ; Critical points ; Eigenvalue ; Linear independence ; Inverse matrix ; Units and sense checks | links
sources: Economic order quantity, Wikipedia => https://en.wikipedia.org/wiki/Economic_order_quantity ;; Ford Whitman Harris, Wikipedia => https://en.wikipedia.org/wiki/Ford_Whitman_Harris ;; Eigenvalues and eigenvectors, Wikipedia => https://en.wikipedia.org/wiki/Eigenvalues_and_eigenvectors
---

## Why it matters

In this lesson: Optimisation, Critical points, Eigenvalues, Linear independence, Inverse matrix and Units and sense checks.

Exam questions rarely say which tool to use. They describe a situation, and you choose. This lesson puts the main tools side by side and adds the habit that saves the most marks: checking whether your answer could possibly be right.

## The basic idea

Every method comes with a condition, and checking the condition is part of the method.

To **optimize** a function, find its **critical points**, where the derivative is zero or undefined. Then compare the values there with the values at the ends of the allowed range. The best answer can sit at an endpoint, where the derivative isn't zero at all.

To use an **inverse matrix**, first check that the matrix is square with a non-zero determinant, which is the same as saying its columns are **linearly independent**. To find an **eigenvalue** λ, solve det(A − λI) = 0. If A has rows (4, 1) and (2, 3), that's (4 − λ)(3 − λ) − 2 = 0, or λ² − 7λ + 10 = 0, so λ = 2 or 5. A quick check: the eigenvalues add up to the diagonal sum, 4 + 3 = 7.

## How it works

Example: In 1913 the American engineer Ford W. Harris worked out how much a business should order at a time. Suppose a shop sells 1,200 mugs a year, each order costs $25 to place, and storing a mug for a year costs $6. If it orders Q mugs at a time, it places 1,200/Q orders and holds Q/2 mugs on average. The yearly cost is C(Q) = 30,000/Q + 3Q. The derivative is C′(Q) = −30,000/Q² + 3, which is zero when Q² = 10,000, so Q = 100. The second derivative, 60,000/Q³, is positive, so that's a minimum. The cost is $300 + $300 = $600 a year. Ordering 50 at a time costs $750, and so does ordering 200.

Now check the **units**. In 30,000/Q, the top is mugs per year times dollars per order, and the bottom is mugs per order. That leaves dollars per year. The term 3Q is also dollars per year. Since both match, the formula could be right. If one term came out in mugs, you'd know something had gone wrong.

## Watch out for

Don't stop at "set the derivative to zero". Maximize f(x) = x² on the interval from −1 to 3. The derivative is zero only at x = 0, where f is 0, the smallest value. The maximum is at the endpoint x = 3, where f = 9. Always test the ends, and ask whether the answer makes sense in the story.

## Questions

Type: short
Q: What is the maximum of f(x) = x² on the interval from −1 to 3?
A: 9
Also: nine
Choices: 0 ; 1 ; 3
Why: The critical point at 0 is a minimum, so the maximum is at an endpoint, x = 3.

Type: short
Q: Yearly cost is C(Q) = 30,000/Q + 3Q. Which order size Q gives the lowest cost?
A: 100
Also: 100 mugs
Choices: 50 ; 173 ; 200
Why: Setting −30,000/Q² + 3 = 0 gives Q² = 10,000.

Type: short
Q: What are the eigenvalues of the matrix with rows (4, 1) and (2, 3)?
A: 2 and 5
Also: 5 and 2
Choices: 4 and 3 ; 1 and 2 ; 3 and 10
Why: They solve λ² − 7λ + 10 = 0, and they add to 7, the diagonal sum.

Type: short
Q: If C is in dollars and Q is in mugs, what are the units of dC/dQ?
A: Dollars per mug
Also: $ per mug
Choices: Mugs per dollar ; Dollars ; Dollar-mugs
Why: A derivative has the units of the output divided by the units of the input.

Type: short
Q: A square matrix has linearly dependent columns. What is its determinant?
A: 0
Also: zero
Choices: 1 ; −1 ; It has no determinant
Why: Dependent columns flatten space, so the determinant is zero and there's no inverse.

Type: order
Q: Put the steps for finding the maximum of a function on a closed interval in order.
Items: Differentiate the function ; Find where the derivative is zero or undefined ; Compute the function at those points and at both ends ; Choose the largest value
Why: Comparing actual values catches a maximum that sits at an endpoint.

Type: explain
Q: In the mug example, why does ordering very few at a time cost as much as ordering far too many?
Model: Small orders mean many orders a year, so the $25 fee is paid again and again. Large orders mean few fees but a lot of stock to store. At 100 mugs the two costs are equal at $300 each, and moving in either direction raises one cost by more than it lowers the other.
Why: An optimum often sits where two opposing costs balance.
