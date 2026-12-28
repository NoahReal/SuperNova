---
id: deep-dive-reasoning-2
title: Reasoning with shapes and powers: Pythagoras, exponents, logarithms and scaling
unit: deep-dive-reasoning
visuals: photo:Pythagorean theorem | links
builds_on: deep-dive-reasoning-1
sources: Pythagorean theorem, Wikipedia => https://en.wikipedia.org/wiki/Pythagorean_theorem ;; Exponentiation, Wikipedia => https://en.wikipedia.org/wiki/Exponentiation ;; Decibel, Wikipedia => https://en.wikipedia.org/wiki/Decibel ;; Logarithm, Wikipedia => https://en.wikipedia.org/wiki/Logarithm
---

## Why it matters

In this lesson: the Pythagorean theorem, exponents, logarithms, and area and perimeter.

These ideas turn up whenever you buy a TV, renovate a room or read a news story about noise or earthquakes. They also show why our intuition about size is often wrong: doubling a length does not double an area.

## The basic idea

The **Pythagorean theorem**: in a right triangle, a² + b² = c², where c is the hypotenuse, the side opposite the right angle. It only works for right triangles.

**Exponents** count repeated multiplication. Multiplying powers adds exponents: x^m x x^n = x^(m+n). Dividing subtracts them. That rule forces **x^0 = 1** for any nonzero x: x^n / x^n = 1, and also equals x^(n-n) = x^0.

A **logarithm** is the exponent you need: log base b of x is the power that b must be raised to in order to get x. log10(1,000) = 3. Logs turn multiplication into addition and compress huge ranges into small numbers, which is why sound levels and earthquake magnitudes use them.

Area grows with the **square** of length. Doubling a square's side makes its area four times larger, while its perimeter only doubles.

## How it works

The decibel scale is logarithmic: every 10 dB increase means 10 times the sound intensity. So a 90 dB lawnmower is not 1.5 times as intense as a 60 dB conversation; it is 10 x 10 x 10 = 1,000 times as intense.

Example: TVs are sold by their diagonal. A 55-inch screen with a 16:9 shape has width and height in the ratio 16 to 9, and the diagonal of that ratio is √(16² + 9²) = √337, about 18.36. So the width is 55 x 16 / 18.36, about 47.9 inches, and the height is 55 x 9 / 18.36, about 27.0 inches. Check with Pythagoras: 47.9² + 27.0² is about 3,023, and 55² = 3,025.

## Watch out for

Doubling a room's dimensions does not double its floor area. A 3 m by 3 m room has 9 m² of floor; a 6 m by 6 m room has 36 m², four times as much flooring to buy. Also, a logarithm is not division: log(100) is 2 because 10² = 100, not because 100 / 50 = 2.

## Questions

Type: short
Q: A right triangle has legs 9 and 12. How long is the hypotenuse?
A: 15
Choices: 21 ; 108 ; 13
Why: 81 + 144 = 225, and √225 = 15.

Type: short
Q: What is 7^0?
A: 1
Also: one
Choices: 0 ; 7 ; Undefined
Why: Any nonzero number to the power 0 equals 1.

Type: short
Q: What is log10 of 10,000?
A: 4
Choices: 1,000 ; 40 ; 100
Why: 10^4 = 10,000.

Type: short
Q: How many times more intense is a 90 dB sound than a 60 dB sound?
A: 1,000 times
Also: 1000 ; a thousand
Choices: 1.5 times ; 30 times ; 3 times
Why: Each 10 dB is a factor of 10, and 30 dB is 10 x 10 x 10.

Type: short
Q: A square's side doubles from 3 m to 6 m. How does its area change?
A: It goes from 9 m² to 36 m², four times larger
Also: four times ; quadruples
Choices: It doubles to 18 m² ; It stays the same ; It triples to 27 m²
Why: Area scales with the square of length.

Type: short
Q: About how wide is a 55-inch 16:9 TV screen?
A: About 48 inches
Also: 47.9 inches ; about 48
Choices: About 55 inches ; About 27 inches ; About 31 inches
Why: 55 x 16 / √337 is about 47.9 inches.

Type: explain
Q: Why must x^0 equal 1 rather than 0?
Model: The rule for dividing powers says x^n / x^n = x^(n-n) = x^0. But any nonzero number divided by itself is 1. For the exponent rules to stay consistent, x^0 must therefore equal 1.
Why: Definitions in maths are chosen to keep rules consistent.
