---
id: deep-dive-more-strategy-2
title: Monte Carlo, insurance, moral hazard and adverse selection
unit: deep-dive-more-strategy
visuals: photo:Monte Carlo method | links
builds_on: deep-dive-more-strategy-1
sources: Monte Carlo method, Wikipedia => https://en.wikipedia.org/wiki/Monte_Carlo_method ;; Moral hazard, Wikipedia => https://en.wikipedia.org/wiki/Moral_hazard ;; The Market for Lemons, Wikipedia => https://en.wikipedia.org/wiki/The_Market_for_Lemons ;; Availability heuristic, Wikipedia => https://en.wikipedia.org/wiki/Availability_heuristic
---

## Why it matters

In this lesson: Monte Carlo simulation, insurance, moral hazard, adverse selection, Bayes' rule, the availability heuristic and minimax regret.

Insurance is the biggest everyday business built on risk. Understanding why it works, and the two problems that can break it, explains deductibles, medical questionnaires and why used cars are cheap. The same ideas show up in banking, health care and hiring.

## The basic idea

A risk-averse person will pay a little more than the expected loss to swap a small, certain cost for protection from a large, uncertain one. The insurer can afford this because of **pooling**: one house fire is unpredictable, but the number of fires among 100,000 houses is very steady.

Two problems threaten the deal. **Moral hazard**: once you are protected, you may take less care, like leaving the car unlocked. **Adverse selection**: the people most eager to buy insurance are often the riskiest, and the insurer can't tell who they are. George Akerlof's 1970 paper "The Market for Lemons" showed how hidden quality can shrink a used-car market until mostly bad cars are left. He shared the 2001 Nobel Prize in economics for it.

When problems are too tangled for a formula, analysts use **Monte Carlo simulation**: run thousands of random trials on a computer and look at the spread of results. Stanislaw Ulam and John von Neumann developed it in the 1940s while working on nuclear weapons at Los Alamos.

## How it works

Example: A house is worth $300,000 and has a 1 in 500 chance of burning down this year. The expected loss is $300,000 / 500 = $600. An insurer charging $800 covers the claims plus its costs and profit. You pay $200 more than the average loss, and in return a disaster can't wipe you out. To fight moral hazard the policy has a $1,000 deductible, so you still feel part of any loss. To fight adverse selection the insurer asks about smoke alarms, wiring and wood stoves, and prices each house by its risk.

Two more tools help when probabilities are shaky. **Bayes' rule** updates a probability when new evidence arrives, such as an insurer revising a driver's risk after a crash. **Minimax regret** picks the option whose worst-case regret, the gap between what you got and the best you could have done, is smallest.

## Watch out for

The **availability heuristic**, described by Amos Tversky and Daniel Kahneman in 1973, makes you judge how likely something is by how easily examples come to mind. After news coverage of a plane crash, many people overrate flying risk and underrate driving, which kills far more people per kilometre travelled.

## Questions

Type: short
Q: A house worth $300,000 has a 1 in 500 chance of burning down this year. What is the expected loss?
A: $600
Also: 600 ; 600 dollars
Choices: $300 ; $1,500 ; $6,000
Why: Divide the loss by 500: $300,000 / 500 = $600.

Type: short
Q: Why can an insurer predict its losses when you can't predict yours?
A: Pooling many policies makes the total steady
Also: pooling ; the law of large numbers
Choices: Insurers know which houses will burn ; Insurers never pay claims ; Fire is not random
Why: Individual losses are random, but averages over thousands of policies are stable.

Type: short
Q: A driver gets full coverage and then starts parking carelessly. What is this called?
A: Moral hazard
Also: moral hazard problem
Choices: Adverse selection ; The winner's curse ; Base rate neglect
Why: Protection from consequences changes behaviour after the contract is signed.

Type: short
Q: Which paper showed how hidden quality can shrink a used-car market?
A: George Akerlof's "The Market for Lemons"
Also: Market for Lemons ; Akerlof
Choices: Garrett Hardin's "The Tragedy of the Commons" ; Michael Spence's "Job Market Signaling" ; John Nash's "Non-Cooperative Games"
Why: Buyers who can't spot lemons offer less, driving good cars out of the market.

Type: short
Q: What does a deductible mainly reduce?
A: Moral hazard
Also: careless behaviour
Choices: Adverse selection ; Systematic risk ; The insurer's taxes
Why: If you pay the first part of any loss, you still have a reason to be careful.

Type: short
Q: How does a Monte Carlo simulation estimate outcomes?
A: By running many random trials and studying the results
Also: random sampling ; many random runs
Choices: By solving one exact equation ; By asking experts to vote ; By using only the worst case
Why: It handles problems with many interacting uncertainties that no formula covers.

Type: short
Q: After a widely covered plane crash, people overrate flying risk. Which bias is this?
A: The availability heuristic
Also: availability ; availability bias
Choices: The sunk cost fallacy ; The certainty effect ; The winner's curse
Why: Vivid, recent examples feel more common than they really are.
