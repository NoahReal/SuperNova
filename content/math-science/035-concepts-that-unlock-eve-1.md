---
id: concepts-that-unlock-eve-1
title: Exponential growth, logarithms and the tools of change
unit: concepts-that-unlock-eve
visuals: photo:Logarithm | links
sources: Exponential growth, Wikipedia => https://en.wikipedia.org/wiki/Exponential_growth ;; Logarithm, Wikipedia => https://en.wikipedia.org/wiki/Logarithm ;; Compound interest, Wikipedia => https://en.wikipedia.org/wiki/Compound_interest ;; Fundamental theorem of arithmetic, Wikipedia => https://en.wikipedia.org/wiki/Fundamental_theorem_of_arithmetic
---

## Why it matters

In this lesson: exponential growth, logarithms, derivatives and integrals, prime numbers and the Pythagorean theorem.

Savings accounts, student loans, pandemics and population growth all follow exponential rules, and logarithms are how you answer "how long until it doubles?" These few ideas show up across finance, science and computing, and once you see them you notice them everywhere.

## The basic idea

Exponential growth means growing by the same percentage each period, so the amount added gets bigger every time.

Linear growth adds the same amount each step: 100, 110, 120, 130. **Exponential growth** multiplies by the same factor: 100, 110, 121, 133.1. At first the two look alike; later the exponential one races ahead.

A **logarithm** is the reverse of an exponent. It answers "what power do I need?" Since 10³ = 1,000, log₁₀(1,000) = 3. Logarithms turn multiplying into adding, which is why the Richter scale for earthquakes, the decibel scale for sound and the pH scale for acidity all use them: each step is a fixed multiple.

A **derivative** is the instantaneous rate of change, the slope of a curve at one point. An **integral** adds up a quantity over an interval, the area under the curve. The two are opposites, a fact called the fundamental theorem of calculus.

## How it works

Every whole number above 1 is either prime or can be split into primes in exactly one way: 84 = 2 × 2 × 3 × 7. Multiplying two large primes is easy, but splitting the result back into them is extremely hard, and online banking encryption such as RSA relies on that difficulty. The **Pythagorean theorem**, a² + b² = c², gives straight-line distance: on a map grid, a point 3 km east and 4 km north is √(9 + 16) = 5 km away.

Example: You invest $1,000 at 5% interest, compounded yearly. After one year: 1,000 × 1.05 = $1,050. After 10 years: 1,000 × 1.05¹⁰ ≈ $1,628.89. After 20 years: 1,000 × 1.05²⁰ ≈ $2,653.30. How long to double? Solve 1.05ᵗ = 2 with logarithms: t = log 2 ÷ log 1.05 ≈ 0.3010 ÷ 0.0212 ≈ 14.2 years. The quick "rule of 72" gives nearly the same answer: 72 ÷ 5 = 14.4 years. The same maths works against you on a credit card: at 20% interest, unpaid debt doubles in about 72 ÷ 20 ≈ 3.6 years.

## Watch out for

People badly underestimate exponential growth because it starts slowly. A pond where lily pads double daily and cover the pond on day 30 is only half covered on day 29, and just about 3% covered on day 25. By the time growth looks alarming, most of it has already happened in the last few doublings.

## Questions

Type: short
Q: What is log₁₀(10,000)?
A: 4
Also: four
Choices: 3 ; 10 ; 1,000
Why: 10⁴ = 10,000, so the power needed is 4.

Type: short
Q: $500 grows at 8% a year. Using the rule of 72, about how long does it take to double?
A: About 9 years
Also: 9 years ; 9
Choices: About 4 years ; About 12 years ; About 16 years
Why: 72 ÷ 8 = 9, and indeed 500 × 1.08⁹ ≈ $1,000.

Type: short
Q: What does a derivative measure?
A: The instantaneous rate of change
Also: rate of change ; slope at a point ; slope
Choices: The total area under a curve ; The average of all values ; The largest value of a function
Why: It is the slope of the curve at a single point.

Type: short
Q: What is the prime factorization of 84?
A: 2 × 2 × 3 × 7
Also: 2^2 × 3 × 7 ; 2 x 2 x 3 x 7
Choices: 4 × 21 ; 2 × 42 ; 2 × 3 × 14
Why: Only 2 × 2 × 3 × 7 uses primes alone, and the fundamental theorem says it is the only way.

Type: short
Q: A hiker walks 6 km east and then 8 km north. How far is she, in a straight line, from her starting point?
A: 10 km
Also: 10
Choices: 14 km ; 7 km ; 48 km
Why: √(6² + 8²) = √(36 + 64) = √100 = 10 km.

Type: short
Q: Lily pads double daily and cover a pond on day 30. On which day was the pond half covered?
A: Day 29
Also: 29
Choices: Day 15 ; Day 20 ; Day 28
Why: One doubling before full coverage is half coverage.

Type: explain
Q: Why does online encryption depend on prime numbers being hard to factor?
Model: Systems like RSA build a public key by multiplying two huge primes, which is quick. Breaking the code means finding those two primes from their product, and for numbers hundreds of digits long no known ordinary computer method can do that in a reasonable time.
Why: Security comes from the gap between an easy operation and its very hard reverse.
