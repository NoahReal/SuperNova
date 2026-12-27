---
id: extra-depth-ii-4
title: Real options, Bayesian updating and mechanism design
unit: extra-depth-ii
visuals: photo:Mechanism design | links
builds_on: extra-depth-ii-3
sources: Real options valuation, Wikipedia => https://en.wikipedia.org/wiki/Real_options_valuation ;; Marginal utility, Wikipedia => https://en.wikipedia.org/wiki/Marginal_utility ;; Mechanism design, Wikipedia => https://en.wikipedia.org/wiki/Mechanism_design ;; Spectrum auction, Wikipedia => https://en.wikipedia.org/wiki/Spectrum_auction
---

## Why it matters

In this lesson: real options, Monte Carlo simulation, expected utility and marginal utility, Bayesian updating, tit for tat and mechanism design.

Big decisions are rarely now-or-never, and rules of a game are rarely fixed. Firms can wait and learn; governments can design auctions and markets so that self-interest produces good results. These ideas move decision theory from describing choices to engineering them.

## The basic idea

A **real option** is the flexibility to delay, expand or abandon a project. Flexibility has value because you can act after you learn more. **Monte Carlo simulation** estimates the range of outcomes by running thousands of random scenarios.

**Expected utility** weighs outcomes by how much they matter to you, not by dollars. **Diminishing marginal utility** means each extra unit adds less than the one before, which is why a sure $1,000 can beat a gamble averaging $1,100. **Bayesian updating** revises beliefs as evidence arrives: the new belief combines the old one with how well the evidence fits.

In repeated prisoner's dilemmas, Robert Axelrod's 1980s tournaments found **tit for tat** did best: it is nice (never defects first), retaliatory, forgiving and easy to read. **Mechanism design** turns game theory around: instead of predicting how players act under given rules, you choose the rules to get the outcome you want. Leonid Hurwicz, Eric Maskin and Roger Myerson shared the 2007 Nobel Prize in economics for founding the field.

## How it works

Example: A company can build a $100 million mine now. Next year metal prices will be either high, making the mine worth $180 million, or low, making it worth $60 million, each with a 50% chance. Building now is worth 0.5 x 180 + 0.5 x 60 - 100 = $20 million. If instead it waits a year (ignoring interest for simplicity), it builds only when prices are high: 0.5 x (180 - 100) + 0.5 x 0 = $40 million. The option to wait is worth $40 million - $20 million = $20 million, and a plain net-present-value calculation that ignores it would miss half the project's value.

Mechanism design has real successes. Starting in 1994, the US Federal Communications Commission sold radio spectrum through auctions designed by economists, replacing lotteries and hearings, and these auctions have raised many billions of dollars while putting licences in the hands of those who value them most.

## Watch out for

A Monte Carlo simulation looks precise because it produces thousands of numbers, but it is only as good as the probabilities you feed it. If the inputs leave out the chance of a crash, the output will too.

## Questions

Type: short
Q: What is a real option?
A: The flexibility to delay, expand or abandon a project
Also: flexibility in an investment
Choices: A stock option traded on an exchange ; A guaranteed return on a project ; A government subsidy
Why: Being able to act after learning more has real value.

Type: short
Q: In the mine example, what is the value of building immediately?
A: $20 million
Also: 20 million ; $20M
Choices: $40 million ; $120 million ; $80 million
Why: The expected mine value is $120 million, minus the $100 million cost.

Type: short
Q: In the mine example, how much is the option to wait worth?
A: $20 million
Also: 20 million ; $20M
Choices: $40 million ; $60 million ; Nothing
Why: Waiting is worth $40 million and building now is worth $20 million; the difference is the option's value.

Type: short
Q: Why can a sure $1,000 beat a gamble averaging $1,100?
A: Diminishing marginal utility makes losses hurt more than gains help
Also: diminishing marginal utility ; risk aversion
Choices: Expected value is always wrong ; The gamble has a lower expected value ; Money has constant utility
Why: Each extra dollar adds less satisfaction, so spread-out outcomes are worth less.

Type: short
Q: Which trait is NOT one Axelrod credited for tit for tat's success?
A: Being unpredictable
Also: unpredictability
Choices: Being nice ; Being forgiving ; Being retaliatory
Why: Tit for tat is clear and easy to read, which encourages others to cooperate.

Type: short
Q: Which three economists shared the 2007 Nobel Prize for mechanism design?
A: Leonid Hurwicz, Eric Maskin and Roger Myerson
Also: Hurwicz, Maskin and Myerson
Choices: Kahneman, Tversky and Thaler ; Nash, Harsanyi and Selten ; Akerlof, Spence and Stiglitz
Why: They showed how to design rules so self-interested players produce good outcomes.

Type: short
Q: What does mechanism design do differently from ordinary game theory?
A: It chooses the rules to produce a desired outcome
Also: designs the game ; reverse game theory
Choices: It predicts behaviour under fixed rules ; It removes all incentives ; It only studies zero-sum games
Why: Spectrum auctions are a famous application.

Type: explain
Q: Why does a standard net-present-value calculation undervalue a project that can be delayed?
Model: A net-present-value calculation assumes you commit now, so it averages the good and bad outcomes together. If you can wait, you can skip the project in bad states and build only in good ones, which removes much of the downside. That flexibility is worth money, and plain NPV leaves it out.
Why: Real options capture the value of learning before committing.
