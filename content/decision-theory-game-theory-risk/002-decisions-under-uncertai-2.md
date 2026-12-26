---
id: decisions-under-uncertai-2
title: Decision trees, the Kelly criterion and diversification
unit: decisions-under-uncertai
visuals: photo:Decision tree | links
builds_on: decisions-under-uncertai-1
sources: Decision tree, Wikipedia => https://en.wikipedia.org/wiki/Decision_tree ;; Kelly criterion, Wikipedia => https://en.wikipedia.org/wiki/Kelly_criterion ;; Value at risk, Wikipedia => https://en.wikipedia.org/wiki/Value_at_risk ;; The Black Swan (Taleb book), Wikipedia => https://en.wikipedia.org/wiki/The_Black_Swan:_The_Impact_of_the_Highly_Improbable
---

## Why it matters

In this lesson: decision trees, the Kelly criterion, diversification, black swans and value at risk.

Businesses, investors and poker players all face the same problem: several choices, each with uncertain results. These tools help you lay out the options, decide how much to risk, and remember what your model leaves out.

## The basic idea

A **decision tree** draws a choice as branches. Square nodes are your decisions, round nodes are chance events, and the tips are payoffs. You solve it by **folding back**: start at the tips, work out the expected value at each chance node, and at each decision node keep the best branch.

Once you know a bet is good, you still have to decide how big to make it. The **Kelly criterion**, published by John Kelly at Bell Labs in 1956, sizes bets to grow your money fastest over the long run. For a bet paying even money, the fraction to stake is your probability of winning minus your probability of losing.

**Diversification** spreads money across assets that don't move in lockstep. When one falls, another may hold or rise, so the total swings less than any single piece.

## How it works

Example: A small company is deciding whether to launch a product. Launching costs money up front; there is a 60% chance it earns a net $500,000 and a 40% chance it loses $200,000 overall. Not launching pays $0. The chance node is worth 0.6 x 500,000 + 0.4 x (-200,000) = $220,000, so folding back says launch. Now a gambler has a coin that lands heads 60% of the time and an even-money bet on heads. Kelly says stake 0.60 - 0.40 = 0.20, or 20% of the bankroll each flip.

Risk managers summarize danger with **value at risk** (VaR). A one-day 95% VaR of $1 million means that on 95% of days the loss should be no larger than $1 million. **Black swans**, a term made famous by Nassim Nicholas Taleb's 2007 book, are rare, huge events that seem predictable only afterwards, such as the 2008 financial crisis for many banks.

## Watch out for

Every one of these tools leans on estimates. The 60% in a decision tree or a Kelly bet is a guess, and overestimating your edge makes Kelly bet too much, so many professionals bet half-Kelly. Diversification cannot remove systematic risk that hits everything at once, like a recession. And VaR says nothing about how bad the other 5% of days can be.

## Questions

Type: short
Q: When you solve a decision tree, where do you start?
A: At the payoffs at the end, working backward
Also: at the end ; fold back ; from the tips
Choices: At the first decision, working forward ; At the most likely branch ; At the largest payoff only
Why: Folding back gives each chance node its expected value before you compare decisions.

Type: short
Q: A chance node has a 60% chance of $500,000 and a 40% chance of -$200,000. What is it worth?
A: $220,000
Also: 220000 ; 220,000
Choices: $300,000 ; $150,000 ; $380,000
Why: 0.6 x 500,000 = 300,000, minus 0.4 x 200,000 = 80,000, leaves 220,000.

Type: short
Q: You win an even-money bet 60% of the time. What fraction of your bankroll does full Kelly stake?
A: 20%
Also: 0.2 ; one fifth
Choices: 60% ; 10% ; 40%
Why: For even money, Kelly stakes the win probability minus the loss probability: 0.6 - 0.4.

Type: short
Q: Why do many professionals bet half-Kelly instead of full Kelly?
A: Full Kelly swings wildly and punishes overestimated edges
Also: it is too volatile ; to reduce risk
Choices: Full Kelly is illegal in casinos ; Half-Kelly grows money faster ; Full Kelly ignores the odds
Why: Your true edge is uncertain, and overbetting can shrink a bankroll even with an edge.

Type: short
Q: Which kind of risk can diversification NOT remove?
A: Systematic risk
Also: market risk ; risk that hits everything
Choices: Company-specific risk ; Idiosyncratic risk ; The risk of one factory fire
Why: A recession or market crash hurts almost every asset at once.

Type: short
Q: A one-day 95% VaR is $1 million. What does it tell you about the worst 5% of days?
A: Nothing about how large those losses can get
Also: nothing ; only that losses exceed $1 million
Choices: Losses are capped at $1 million ; Losses average $1 million ; Losses are exactly $2 million
Why: VaR marks a threshold, not the size of losses beyond it.

Type: short
Q: Who popularized the term "black swan" for rare, high-impact events?
A: Nassim Nicholas Taleb
Also: Taleb ; Nassim Taleb
Choices: John Kelly ; Harry Markowitz ; Daniel Kahneman
Why: His 2007 book The Black Swan argued that models underestimate extreme events.
