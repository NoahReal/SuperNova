---
id: orderops
title: The order of operations
unit: signed
visuals: array:2x5 | links
builds_on: mult
sources: Order of operations, Wikipedia => https://en.wikipedia.org/wiki/Order_of_operations ;; Fahrenheit, Wikipedia => https://en.wikipedia.org/wiki/Fahrenheit
---

## Why it matters

In this lesson: BEDMAS, brackets first, left-to-right ties and using brackets to say what you mean.

A string like 3 + 4 × 2 has only one correct answer, but only if everyone agrees on what to do first. That agreement is the order of operations. Calculators, spreadsheets and programming languages all follow it, so if you type a formula without knowing the rules, you can get a confident, wrong answer.

## The basic idea

Do the operations in this order: brackets first, then exponents, then multiplication and division, then addition and subtraction. In Canada the memory aid is BEDMAS; in the United States it is PEMDAS, with P for parentheses.

The catch is that multiplication and division are partners of equal rank, and so are addition and subtraction. Between partners, you simply work from left to right. BEDMAS does not mean division always comes before multiplication.

## How it works

3 + 4 × 2: multiplication comes before addition, so 4 × 2 = 8, then 3 + 8 = 11. If you want the addition first, you must write brackets: (3 + 4) × 2 = 14.

A longer one: 20 − 12 ÷ 4 + 2³. Exponent first: 2³ = 8. Then the division: 12 ÷ 4 = 3. Now only addition and subtraction remain, so go left to right: 20 − 3 = 17, then 17 + 8 = 25.

A left-to-right tie: 18 ÷ 3 × 2. Division comes first only because it is on the left: 18 ÷ 3 = 6, then 6 × 2 = 12. Doing the multiplication first would wrongly give 3.

Example: To change a Fahrenheit temperature to Celsius you subtract 32, then multiply by 5 and divide by 9. Water boils at 212 °F, and written with brackets the calculation is (212 − 32) × 5 ÷ 9 = 180 × 5 ÷ 9 = 100 °C, which is right. Type it without the brackets, as 212 − 32 × 5 ÷ 9, and a calculator correctly follows BEDMAS: 32 × 5 ÷ 9 is about 17.8, so you get about 194.2. Same numbers, same operations, a nonsense answer, because the brackets were missing.

This is why the puzzle "8 ÷ 2(2 + 2)" goes viral online every few years: it can be read as 16 or as 1, because writing 2(2 + 2) with no sign blurs which operation is meant. Mathematicians avoid that by adding brackets.

## Watch out for

The most common mistake is reading BEDMAS as six separate steps, so that every division happens before every multiplication, or every addition before every subtraction. In 10 − 2 × 3 + 1, do the multiplication, then work left to right: 10 − 6 = 4, then 4 + 1 = 5, not 10 − 7 = 3.

## Questions

Type: gen
Q: Order of operations
Gen: order-ops

Type: short
Q: What is 3 + 4 × 2?
A: 11
Choices: 14 ; 9 ; 24
Why: Multiplication comes before addition: 4 × 2 = 8, then 3 + 8 = 11.

Type: short
Q: What does the E stand for in BEDMAS?
A: Exponents
Also: exponent ; powers
Choices: Equals ; Estimates ; Every operation
Why: BEDMAS is brackets, exponents, division and multiplication, then addition and subtraction.

Type: short
Q: What is 20 − 12 ÷ 4 + 2³?
A: 25
Choices: 10 ; 9 ; 13
Why: 2³ = 8 and 12 ÷ 4 = 3, then left to right: 20 − 3 + 8 = 25.

Type: short
Q: What is 18 ÷ 3 × 2?
A: 12
Choices: 3 ; 9 ; 36
Why: Division and multiplication tie, so work left to right: 18 ÷ 3 = 6, then 6 × 2 = 12.

Type: short
Q: What is 10 − 2 × 3 + 1?
A: 5
Choices: 3 ; 25 ; 7
Why: 2 × 3 = 6, then left to right: 10 − 6 + 1 = 5.

Type: short
Q: Which expression correctly changes 212 °F to Celsius?
A: (212 − 32) × 5 ÷ 9
Choices: 212 − 32 × 5 ÷ 9 ; 212 − (32 × 5) ÷ 9 ; 212 × 5 − 32 ÷ 9
Why: The subtraction must happen first, so it needs brackets; the result is 100 °C.

Type: short
Q: What is 5 × (6 − 2)²?
A: 80
Choices: 400 ; 30 ; 160
Why: Brackets give 4, the exponent gives 16, and 5 × 16 = 80.
