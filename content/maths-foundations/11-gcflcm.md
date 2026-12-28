---
id: gcflcm
title: Greatest common factor and least common multiple
unit: factors
visuals: array:4x6 | links
builds_on: primes
sources: Greatest common divisor, Wikipedia => https://en.wikipedia.org/wiki/Greatest_common_divisor ;; Least common multiple, Wikipedia => https://en.wikipedia.org/wiki/Least_common_multiple ;; Census in Canada, Wikipedia => https://en.wikipedia.org/wiki/Census_in_Canada
---

## Why it matters

In this lesson: the greatest common factor, the least common multiple, finding both with prime factors, and when to use which.

The greatest common factor helps you split things into the largest equal groups and simplify fractions in one step. The least common multiple tells you when repeating events line up again and gives you the lowest common denominator for adding fractions. Both come up constantly in the fraction lessons ahead.

## The basic idea

The greatest common factor (GCF) of two numbers is the biggest number that divides into both. The factors of 18 are 1, 2, 3, 6, 9, 18 and the factors of 24 are 1, 2, 3, 4, 6, 8, 12, 24. The biggest one they share is 6, so GCF(18, 24) = 6.

The least common multiple (LCM) is the smallest number that both divide into. List multiples of 18: 18, 36, 54, 72. Multiples of 24: 24, 48, 72. The first one they share is 72, so LCM(18, 24) = 72.

A quick way to keep them straight: the GCF is never bigger than the smaller number, and the LCM is never smaller than the bigger number.

## How it works

For larger numbers, prime factors are faster than lists. Take 48 = 2⁴ × 3 and 36 = 2² × 3². For the GCF, take each prime the numbers share, at its smaller power: 2² × 3 = 12. For the LCM, take every prime that appears, at its bigger power: 2⁴ × 3² = 144.

A useful check: GCF × LCM equals the two numbers multiplied together. Here 12 × 144 = 1,728, and 48 × 36 = 1,728.

Use the GCF when you are splitting into equal groups with nothing left over. A teacher with 48 pencils and 36 erasers can make at most 12 identical kits, each with 4 pencils and 3 erasers. Use the LCM when you are waiting for cycles to match up.

Example: Statistics Canada runs a national census every five years, in years like 2016, 2021 and 2026. Leap years come every four years. LCM(4, 5) = 20, so a census lands in a leap year once every 20 years. 2016 was both a census year and a leap year, so the next time is 2016 + 20 = 2036, and the one after that is 2056. Check the list: 2021, 2026 and 2031 are not divisible by 4, but 2036 is.

## Watch out for

The most common mistake is swapping the two: answering a "when will they line up" question with the GCF, or a "largest equal groups" question with the LCM. Ask yourself whether the answer should be smaller than the numbers (GCF, sharing out) or bigger (LCM, waiting for a match).

## Questions

Type: gen
Q: Greatest common factor
Gen: gcf

Type: gen
Q: Least common multiple
Gen: lcm

Type: short
Q: What is the GCF of 18 and 24?
A: 6
Choices: 72 ; 3 ; 12
Why: 6 is the largest number that divides both 18 and 24 exactly.

Type: short
Q: What is the LCM of 18 and 24?
A: 72
Choices: 6 ; 432 ; 48
Why: 72 is the first number in both lists of multiples: 18 × 4 and 24 × 3.

Type: short
Q: Using 48 = 2⁴ × 3 and 36 = 2² × 3², what is the GCF of 48 and 36?
A: 12
Choices: 144 ; 6 ; 4
Why: Take the shared primes at their smaller powers: 2² × 3 = 12.

Type: short
Q: What is the LCM of 4 and 6?
A: 12
Choices: 24 ; 2 ; 10
Why: 12 is the smallest number both 4 and 6 divide into; 24 is a common multiple but not the least.

Type: short
Q: You have 48 pencils and 36 erasers. What is the largest number of identical kits you can make with none left over?
A: 12
Also: 12 kits
Choices: 144 ; 6 ; 84
Why: This is a sharing question, so use the GCF, which is 12: each kit gets 4 pencils and 3 erasers.

Type: short
Q: Canada holds a census every 5 years, and 2016 was a census year and a leap year. When is the next census in a leap year?
A: 2036
Choices: 2020 ; 2026 ; 2041
Why: LCM(4, 5) = 20, so the two cycles meet every 20 years: 2016 + 20 = 2036.

Type: short
Q: The GCF of two numbers is 6 and their LCM is 72. What do the two numbers multiply to?
A: 432
Choices: 78 ; 12 ; 66
Why: GCF × LCM equals the product of the two numbers, and 6 × 72 = 432, the same as 18 × 24.
