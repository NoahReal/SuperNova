---
id: growth
title: Exponential growth and decay
unit: applications
visuals: photo:Exponential growth | cmap:Exponential functions ; e ; Growth rate ; Doubling time ; Half-life
photo_from: calculus-linear-algebra-concepts/calculus-2
builds_on: optimisation
sources: Exponential growth, Wikipedia => https://en.wikipedia.org/wiki/Exponential_growth ;; E (mathematical constant), Wikipedia => https://en.wikipedia.org/wiki/E_(mathematical_constant) ;; Carbon-14, Wikipedia => https://en.wikipedia.org/wiki/Carbon-14
---

## Why it matters

In this lesson: exponential functions, the number e, growth rate, doubling time and half-life.

Savings with compound interest, bacteria in a dish, the early spread of a virus, the decay of radioactive carbon and the cooling of a cup of coffee all follow the same pattern. Exponential models describe them, and calculus explains why that pattern is so common.

## The basic idea

Exponential growth happens whenever a quantity grows at a rate proportional to its own size. In symbols, dy/dt = ky: the bigger it is, the faster it grows. The solution to that equation is y = y₀e^(kt), where y₀ is the starting amount and k is the continuous growth rate. If k is negative, the same formula describes exponential decay.

The number e, about 2.71828, is the base that makes this work, because eˣ is its own derivative. It also appears as the limit of (1 + 1/n)ⁿ as n grows, which is what continuous compounding of interest means.

## How it works

Exponential growth has a fixed doubling time. Since e^(kT) = 2 when T = ln 2 ÷ k, and ln 2 is about 0.693, the doubling time is about 0.693 ÷ k. At 7% a year, money doubles in about 0.693 ÷ 0.07, roughly 9.9 years. That is the "rule of 70": divide 70 by the percent growth rate to estimate the doubling time.

Decay has a matching half-life, the time for half of the quantity to remain: T½ = ln 2 ÷ |k|. After each half-life, whatever is left halves again: after three half-lives, 1/2 × 1/2 × 1/2 = 1/8 remains.

Continuous growth is a little faster than yearly compounding. $1,000 at 5% compounded yearly for 10 years becomes 1,000 × 1.05¹⁰, about $1,628.89. Compounded continuously it becomes 1,000 × e^(0.5), about $1,648.72.

Example: Living things take in carbon-14 while alive, and after death it decays with a half-life of about 5,700 years. A bone with 25% of its original carbon-14 has gone through two half-lives, so it is about 2 × 5,700 = 11,400 years old. For amounts that are not neat fractions, use the formula. The decay constant is k = ln 2 ÷ 5,700, about 0.000122 per year. If 30% remains, solve e^(−kt) = 0.3: t = ln(1/0.3) ÷ k, about 9,900 years. This is the idea behind radiocarbon dating, which archaeologists use for remains up to roughly 50,000 years old.

## Watch out for

The most common mistake is treating exponential growth as linear. Growth at 7% a year does not add the same amount every year; it adds 7% of an ever-bigger total. Over 50 years linear thinking badly underestimates the result. A second slip is mixing the continuous rate k with a yearly percent: 5% compounded yearly and k = 0.05 continuously give slightly different answers.

## Questions

Type: short
Q: Which equation describes a quantity growing at a rate proportional to its size?
A: dy/dt = ky
Choices: dy/dt = k ; dy/dt = kt ; y = kt
Why: Proportional growth means the rate equals a constant times the current amount.

Type: short
Q: What is the value of e to three decimal places?
A: 2.718
Choices: 3.142 ; 1.618 ; 2.178
Why: e = 2.71828..., the base whose exponential is its own derivative.

Type: short
Q: Using the rule of 70, about how long does an investment growing 7% a year take to double?
A: About 10 years
Also: 10 ; 10 years ; about 9.9 years
Choices: About 7 years ; About 14 years ; About 49 years
Why: 70 ÷ 7 = 10; the exact continuous value is 0.693 ÷ 0.07, about 9.9.

Type: short
Q: What fraction of a radioactive sample remains after three half-lives?
A: 1/8
Also: one eighth ; 12.5%
Choices: 1/3 ; 1/6 ; 1/9
Why: It halves three times: 1/2 × 1/2 × 1/2 = 1/8.

Type: short
Q: Carbon-14's half-life is about 5,700 years. How old is a bone with 25% of its carbon-14 left?
A: About 11,400 years
Also: 11,400 ; 11400
Choices: About 5,700 years ; About 22,800 years ; About 4,275 years
Why: 25% is two halvings, so two half-lives: 2 × 5,700.

Type: short
Q: About what does $1,000 become at 5% compounded continuously for 10 years?
A: About $1,648.72
Also: 1648.72 ; 1,648.72 ; about $1,649
Choices: About $1,628.89 ; About $1,500.00 ; About $1,718.28
Why: 1,000 × e^(0.05 × 10) = 1,000 × e^0.5, about 1,648.72.

Type: short
Q: For growth y = y₀e^(kt), what is the doubling time?
A: ln 2 ÷ k
Also: ln2/k ; 0.693/k
Choices: 2 ÷ k ; k ÷ ln 2 ; e ÷ k
Why: Solving e^(kT) = 2 gives kT = ln 2.

Type: explain
Q: Why does a quantity with dy/dt = ky grow faster and faster rather than at a steady pace?
Model: The growth rate is k times the current amount, so each bit of growth makes the quantity bigger and that bigger quantity then grows faster. The rate keeps feeding on its own results, which produces equal doubling times and an ever-steepening curve instead of a straight line.
Why: Self-reinforcing growth is the defining feature of exponential change.
