---
id: estimation-expected-valu-1
title: Expected value, Fermi estimates and how much to bet
unit: estimation-expected-valu
visuals: photo:Kelly criterion | links
sources: Expected value, Wikipedia => https://en.wikipedia.org/wiki/Expected_value ;; Fermi problem, Wikipedia => https://en.wikipedia.org/wiki/Fermi_problem ;; Kelly criterion, Wikipedia => https://en.wikipedia.org/wiki/Kelly_criterion ;; Lottery mathematics, Wikipedia => https://en.wikipedia.org/wiki/Lottery_mathematics
---

## Why it matters

In this lesson: expected value, Fermi estimation, the law of large numbers, the Kelly criterion, the birthday paradox, and mean, median and mode.

Should you buy the extended warranty, play the lottery or take a job with a bonus that might not come? Expected value is the tool for those choices. Fermi estimates let you size up a problem in your head before you look anything up.

## The basic idea

**Expected value** is the long-run average result of a gamble you could repeat. Multiply each outcome by its probability and add them up. A bet with a positive expected value makes money on average; a negative one loses money on average. The **law of large numbers** says your actual average gets close to the expected value only after many repeats.

**Fermi estimation**, named for the physicist Enrico Fermi, breaks a hard question into a few rough factors and multiplies them. Errors in different factors partly cancel, so you often land within a factor of two or three. At the first atomic bomb test in July 1945, Fermi dropped scraps of paper and watched how far the blast wave pushed them; he estimated about 10 kilotons, against a measured yield of about 21.

Even a good bet can ruin you if you stake too much. The **Kelly criterion** gives the share of your money to bet to grow it fastest over time. For an even-money bet that you win 60 percent of the time, Kelly says bet 0.60 − 0.40 = 20 percent of your bankroll.

The **mean** is the arithmetic average, the **median** is the middle value and the **mode** is the most common value. The median is better for skewed data like incomes. The **birthday paradox** reminds you that many small chances add up: 23 people form 253 pairs.

## How it works

Example: In any lottery where you pick 6 numbers from 49, the number of possible tickets is 13,983,816. Suppose a ticket costs $3 and the jackpot is $5 million, ignoring smaller prizes. The expected jackpot value of one ticket is $5,000,000 ÷ 13,983,816 ≈ $0.36. Subtract the $3 price and the expected value is about −$2.64 per ticket. Smaller prizes raise it a little, but lotteries are designed so the total paid out is well below what players spend.

## Watch out for

The mean can mislead. If nine people earn $50,000 and one earns $5 million, the mean income is $545,000 while the median is $50,000. Reports on incomes and house prices usually give the median for this reason.

## Questions

Type: short
Q: A game pays $10 with probability 0.2 and nothing otherwise. What is its expected value?
A: $2
Also: 2 ; 2 dollars
Choices: $10 ; $5 ; $0.20
Why: 0.2 × $10 + 0.8 × $0 = $2.

Type: short
Q: How many different tickets are possible when you choose 6 numbers from 49?
A: 13,983,816
Also: about 14 million ; 13983816
Choices: 294 ; 49 million ; 1,000,000
Why: The number of combinations of 49 things taken 6 at a time is 13,983,816.

Type: short
Q: What does a Fermi estimate try to give you?
A: A rough order of magnitude
Also: a ballpark figure ; an order-of-magnitude answer
Choices: An exact answer ; A p-value ; A confidence interval
Why: Multiplying rough factors gets you in the right range quickly.

Type: short
Q: You win an even-money bet 60 percent of the time. What share of your bankroll does Kelly suggest betting?
A: 20 percent
Also: 20% ; 0.2 ; one fifth
Choices: 60 percent ; 100 percent ; 6 percent
Why: For even money, Kelly is the win chance minus the loss chance: 0.6 − 0.4.

Type: short
Q: Nine people earn $50,000 and one earns $5 million. What is the median income?
A: $50,000
Also: 50,000 ; 50000
Choices: $545,000 ; $5,000,000 ; $500,000
Why: The middle value is unaffected by the one huge income.

Type: short
Q: Which average is pulled most by a single extreme value?
A: The mean
Also: mean ; arithmetic mean
Choices: The median ; The mode ; The middle value
Why: Every value counts in the mean, so outliers drag it.

Type: short
Q: What does the law of large numbers say about a positive-expected-value bet played only twice?
A: Nothing reliable; you could easily lose
Also: you can still lose ; short runs can go either way
Choices: You are guaranteed to win ; You will win exactly the expected value ; You must break even
Why: The long-run average only shows up after many repeats.
