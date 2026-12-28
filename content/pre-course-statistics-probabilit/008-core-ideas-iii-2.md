---
id: core-ideas-iii-2
title: Probability rules, the binomial and the t distribution
unit: core-ideas-iii
visuals: photo:Normal distribution | links
builds_on: core-ideas-iii-1
sources: William Sealy Gosset, MacTutor History of Mathematics, University of St Andrews => https://mathshistory.st-andrews.ac.uk/Biographies/Gosset.html ;; William Sealy Gosset, Wikipedia => https://en.wikipedia.org/wiki/William_Sealy_Gosset ;; 3.2 Independent and Mutually Exclusive Events, OpenStax Statistics => https://openstax.org/books/statistics/pages/3-2-independent-and-mutually-exclusive-events ;; 1.2 Data, Sampling, and Variation in Data and Sampling, OpenStax Statistics => https://openstax.org/books/statistics/pages/1-2-data-sampling-and-variation-in-data-and-sampling
---

## Why it matters

In this lesson: the standard normal, probability rules, the binomial distribution, expected value, sampling methods, confidence level, the t distribution and the one-sample test.

These tools let you price a lottery ticket, predict how many customers will say yes, and test a claim with a small sample. They come up on nearly every introductory statistics exam.

## The basic idea

Probability rules let you count chances correctly; the distributions built on them let you test claims.

The **standard normal** is the normal curve with mean 0 and standard deviation 1; any z-score lives on it. The **addition rule** is P(A or B) = P(A) + P(B) - P(A and B); subtracting the overlap avoids counting it twice. **Expected value** is the long-run average: multiply each value by its probability and add.

A **binomial** setting has a fixed number of trials n, two outcomes per trial, the same success probability p each time, and independent trials. Its mean is n x p.

## How it works

**Stratified sampling** splits the population into groups, such as provinces, and samples randomly within each, so every group is represented. A higher **confidence level** widens an interval: more certainty needs a bigger net.

When the population standard deviation is unknown, you use the sample's s instead, and the **t distribution** replaces z. It has fatter tails, especially for small samples, and approaches the normal as n grows. A **one-sample t-test** checks whether a mean differs from a claimed value: t = (x-bar - claimed mean) / (s / square root of n).

Example: The t distribution came from a brewery. William Sealy Gosset worked for Guinness in Dublin and had to judge barley and hops from very small samples. Guinness did not let staff publish under their own names, so in 1908 he published his method in the journal Biometrika as "Student", and it is still called Student's t. For a small test like his: n = 9, x-bar = 52, s = 6, claimed mean = 48. Standard error = 6 / square root of 9 = 6 / 3 = 2, so t = (52 - 48) / 2 = 2.0, with n - 1 = 8 degrees of freedom.

## Watch out for

The addition rule's overlap term matters. In a 52-card deck, P(heart or king) is not 13/52 + 4/52 = 17/52, because the king of hearts was counted twice. The right answer is 13/52 + 4/52 - 1/52 = 16/52, about 0.31.

## Questions

Type: short
Q: What are the mean and standard deviation of the standard normal distribution?
A: Mean 0 and standard deviation 1
Also: 0 and 1
Choices: Mean 1 and SD 0 ; Mean 100 and SD 15 ; Mean 0 and SD 10
Why: Converting to z-scores puts any normal onto this scale.

Type: short
Q: P(A) = 0.5, P(B) = 0.4 and P(A and B) = 0.2. What is P(A or B)?
A: 0.7
Also: 70%
Choices: 0.9 ; 0.2 ; 1.1
Why: 0.5 + 0.4 - 0.2 = 0.7.

Type: short
Q: A raffle ticket wins $100 with probability 0.02 and nothing otherwise. What is its expected value?
A: $2
Also: 2 ; 2 dollars
Choices: $100 ; $0.02 ; $50
Why: 100 x 0.02 + 0 x 0.98 = 2.

Type: short
Q: A basketball player makes 80% of free throws and takes 10 independent shots. How many does she expect to make?
A: 8
Choices: 10 ; 6 ; 5
Why: The binomial mean is n x p = 10 x 0.8 = 8.

Type: short
Q: Which situation is NOT binomial?
A: Drawing cards until you get an ace
Choices: Flipping a coin 20 times and counting heads ; Asking 50 random voters yes or no ; Testing 10 independent bulbs for defects
Why: Binomial needs a fixed number of trials; "until an ace" has no fixed n.

Type: short
Q: Why did William Gosset publish as "Student"?
A: His employer, Guinness, did not let staff publish under their names
Also: Guinness rules ; his employer forbade it
Choices: He was still a university student ; He wanted to hide a mistake ; His journal required pen names
Why: Gosset was a Guinness brewer; the pen name stuck to the t distribution.

Type: short
Q: When should you use the t distribution instead of z for a mean?
A: When the population standard deviation is unknown
Also: when sigma is unknown ; when using s
Choices: When the sample is huge ; When data are categorical ; When the mean is negative
Why: Estimating sigma with s adds uncertainty, which t's fatter tails allow for.

Type: explain
Q: Why is stratified sampling often more precise than a simple random sample of the same size?
Model: Stratified sampling guarantees that each important group, such as every province, appears in the sample in the right proportion. That removes the chance of a lopsided draw between groups, so estimates vary less from sample to sample.
Why: Building group balance into the design reduces sampling error.
