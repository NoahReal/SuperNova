---
id: limits
title: Limits: getting infinitely close
unit: change
visuals: cmap:Limits ; Approaching a value ; Instantaneous rate ; Zeno's paradox ; Continuity
builds_on: slope
sources: Limit of a function, Wikipedia => https://en.wikipedia.org/wiki/Limit_of_a_function ;; Zeno's paradoxes, Wikipedia => https://en.wikipedia.org/wiki/Zeno%27s_paradoxes ;; Continuous function, Wikipedia => https://en.wikipedia.org/wiki/Continuous_function
---

## Why it matters

In this lesson: approaching a value, the limit notation, instantaneous rate, Zeno's paradox and continuity.

A speedometer shows your speed at one instant, yet speed is distance divided by time, and in a single instant no time passes. Limits are the idea that settles this puzzle. They let calculus talk about what happens "at" a point by looking at what happens as you get closer and closer to it.

## The basic idea

The limit of f(x) as x approaches a is the value f(x) gets arbitrarily close to when x gets close to a. You write it lim (x→a) f(x) = L. What happens exactly at a does not matter, only what happens near it.

Take f(x) = (x² − 1) ÷ (x − 1). At x = 1 it is 0 ÷ 0, which is undefined. But try values nearby: f(1.001) = 2.001 and f(0.999) = 1.999. The outputs close in on 2, so the limit is 2. Algebra confirms it: x² − 1 = (x − 1)(x + 1), so for every x except 1, f(x) = x + 1, which heads to 2.

## How it works

Limits turn an average rate into an instantaneous one. A stone dropped from rest falls about 4.9t² metres in t seconds. Its average speed from t = 2 to t = 2 + h is (4.9(2 + h)² − 4.9 × 2²) ÷ h. With h = 1 that is 24.5 m/s; with h = 0.1, 20.09; with h = 0.01, 19.649; with h = 0.001, 19.6049. As the time window shrinks to zero, the average speeds approach 19.6 m/s. That limit is the stone's speed at exactly 2 seconds.

A function is continuous at a point if you can draw it there without lifting your pencil: the limit exists and equals the function's actual value. Polynomials like x² are continuous everywhere. A function with a jump, like a parking fee that leaps from $5 to $10 at the one-hour mark, has no single limit at that point.

Example: Around 450 BCE the Greek philosopher Zeno of Elea argued that a runner can never finish a race. First she must cover half the distance, then half of what remains, then half of that, forever. Infinitely many steps, he said, can never be completed. Limits resolve the paradox. The distances 1/2 + 1/4 + 1/8 + ... get closer and closer to 1 as you add more terms, and the limit of the sum is exactly 1. An infinite number of shrinking steps can add up to a finite distance, and a finite time.

## Watch out for

The most common confusion is thinking the limit is just the function's value at the point. Often it is, for continuous functions. But a limit can exist where the function is undefined, as with (x² − 1) ÷ (x − 1) at x = 1, and a function can have a value at a point where the limit does not exist, as at a jump.

## Questions

Type: short
Q: What is the limit of (x² − 1) ÷ (x − 1) as x approaches 1?
A: 2
Choices: 0 ; 1 ; It does not exist
Why: For x ≠ 1 the expression equals x + 1, which approaches 2.

Type: short
Q: What is the limit of 3x + 1 as x approaches 2?
A: 7
Choices: 6 ; 5 ; 3
Why: The function is continuous, so the limit is just 3(2) + 1 = 7.

Type: short
Q: A stone falls 4.9t² metres in t seconds. Its average speeds over shrinking intervals after t = 2 approach what value?
A: 19.6 m/s
Also: 19.6
Choices: 9.8 m/s ; 24.5 m/s ; 4.9 m/s
Why: The averages 24.5, 20.09, 19.649 and 19.6049 close in on 19.6.

Type: short
Q: What does the sum 1/2 + 1/4 + 1/8 + ... approach?
A: 1
Choices: Infinity ; 1/2 ; 2
Why: Each term covers half of the remaining gap to 1, so the sum gets as close to 1 as you like.

Type: short
Q: Which philosopher argued that a runner could never finish because of infinitely many half-steps?
A: Zeno of Elea
Also: Zeno
Choices: Pythagoras ; Euclid ; Archimedes
Why: Zeno's paradoxes, around 450 BCE, are resolved by the idea of a limit.

Type: short
Q: A function is continuous at x = a when which is true?
A: Its limit at a exists and equals f(a)
Also: the limit equals the value
Choices: f(a) is zero ; The function is a straight line ; The limit is undefined
Why: Continuity means no jump, gap or hole at that point.

Type: short
Q: Can a limit exist at a point where the function itself is undefined?
A: Yes
Choices: No, never ; Only if the function is linear ; Only at x = 0
Why: (x² − 1) ÷ (x − 1) is undefined at 1 but has limit 2 there.

Type: short
Q: Approximately what is sin(x) ÷ x when x = 0.01 (radians)?
A: About 1
Also: 1 ; 0.99998
Choices: About 0 ; About 0.01 ; About 100
Why: As x approaches 0, sin(x) ÷ x approaches 1, a limit used to find the derivative of sine.
