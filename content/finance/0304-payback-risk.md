---
id: payback-risk
title: Payback, scenarios and Monte Carlo
unit: budgeting
visuals: photo:Monaco, home of the Monte Carlo casino | cmap:Payback period ; Sensitivity analysis ; Scenario analysis ; Monte Carlo simulation ; Break-even analysis
photo_from: corporate-finance-valuation/valuation-capital-2
builds_on: cash-flows
sources: Payback period, Wikipedia => https://en.wikipedia.org/wiki/Payback_period ;; Monte Carlo method, Wikipedia => https://en.wikipedia.org/wiki/Monte_Carlo_method ;; Sensitivity analysis, Wikipedia => https://en.wikipedia.org/wiki/Sensitivity_analysis
---

## Why it matters

In this lesson: the payback period, sensitivity analysis, scenario analysis and Monte Carlo simulation.

A single NPV hides a lot of uncertainty. Real managers want to know how quickly they get their money back, which assumptions matter most, and how likely they are to lose. These tools answer those questions, and they are used everywhere from small businesses to oil companies.

## The basic idea

The **payback period** is how long it takes to recover the initial investment from cash inflows. A $500,000 machine that brings in $150,000 a year pays back in about 3.3 years. Payback is simple and favours quick returns, which suits fast-changing industries and firms short of cash. But it ignores the time value of money and everything after the cut-off, so it can reject a project with huge later profits. A **discounted payback** fixes the first problem but not the second.

## How it works

**Sensitivity analysis** changes one input at a time, such as price, volume or costs, to see how NPV responds. If a 5 percent drop in price turns NPV negative but a 20 percent rise in costs barely matters, you know where to focus your research.

**Scenario analysis** changes several inputs together to build consistent stories: a recession case with lower prices and volumes, a base case and a boom case. Each scenario gives its own NPV, and managers can weigh them.

**Monte Carlo simulation** goes further. It gives each uncertain input a probability distribution and runs thousands of random trials, producing a whole spread of possible NPVs and the probability of losing money. Instead of "NPV is $2 million," you can say "NPV averages $2 million, with a 20 percent chance of being negative."

Example: Monte Carlo's origins. In 1946, the mathematician Stanislaw Ulam, recovering from an illness, wondered about the chance of winning a game of Canfield solitaire. Working it out exactly was hopeless, so he realized he could simply play many random games and count the wins. At Los Alamos, he and John von Neumann applied the idea to how neutrons travel through material in nuclear weapons research, using early computers such as ENIAC to run the random trials. Their colleague Nicholas Metropolis suggested the code name "Monte Carlo," after the casino in Monaco where Ulam's uncle liked to gamble. Today, banks use the same method to test portfolios, mining companies to value deposits, and engineers to estimate the chance a bridge or dam will fail.

Payback still has defenders. Surveys find many small firms rely on it, and some economists argue that for very uncertain or cash-strapped businesses, getting money back fast is a sensible rough guard against risk that NPV forecasts may miss.

## Watch out for

A simulation is only as good as the ranges fed into it. Ignoring that inputs move together, such as prices and volumes both falling in a recession, understates risk. So does using ranges that are too narrow because the team is overconfident.

## Questions

Type: short
Q: A $500,000 machine brings in $150,000 a year. What is its payback period?
A: About 3.3 years
Also: 3.33 years ; 3 and one third years
Choices: About 1.5 years ; About 5 years ; About 0.3 years
Why: $500,000 divided by $150,000 is about 3.33.

Type: short
Q: What is the main weakness of the payback period?
A: It ignores cash flows after the cut-off and the time value of money
Also: ignores later cash flows
Choices: It is too hard to calculate ; It always favours long projects ; It requires a discount rate
Why: A project with huge later profits can be wrongly rejected.

Type: short
Q: What does sensitivity analysis do?
A: Changes one input at a time to see how NPV responds
Also: varies one input at a time
Choices: Changes all inputs together randomly ; Calculates the payback period ; Sets the discount rate
Why: It shows which assumptions matter most.

Type: short
Q: A firm builds recession, base and boom cases with different prices and volumes. What is this?
A: Scenario analysis
Choices: Sensitivity analysis ; Payback analysis ; Ratio analysis
Why: Scenarios change several related inputs together.

Type: short
Q: What does a Monte Carlo simulation produce that a single NPV does not?
A: A distribution of possible NPVs and the chance of a loss
Also: range of outcomes ; probability of loss
Choices: A single exact NPV ; The payback period ; The company's credit rating
Why: Thousands of random trials show the spread of outcomes.

Type: short
Q: Which mathematician got the Monte Carlo idea while playing solitaire in 1946?
A: Stanislaw Ulam
Also: Ulam
Choices: John Nash ; Alan Turing ; Harry Markowitz
Why: He realized random trials could estimate probabilities too hard to calculate exactly.

Type: explain
Q: Why can a Monte Carlo simulation understate risk if inputs are treated as independent?
Model: In real life, some inputs move together, such as prices and sales volumes both falling in a recession. If the simulation draws them separately, a bad price is often paired with a good volume, so losses partly cancel out. That makes extreme bad outcomes look rarer than they are.
Why: Correlated risks produce bigger swings than independent ones.
