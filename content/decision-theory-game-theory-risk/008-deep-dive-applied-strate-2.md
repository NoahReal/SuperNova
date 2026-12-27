---
id: deep-dive-applied-strate-2
title: Sunk costs, base rates, minimax and decision trees
unit: deep-dive-applied-strate
visuals: cmap:Sunk cost ; Base rate ; Minimax ; Decision tree | links
builds_on: deep-dive-applied-strate-1
sources: Sunk cost, Wikipedia => https://en.wikipedia.org/wiki/Sunk_cost ;; Concorde, Wikipedia => https://en.wikipedia.org/wiki/Concorde ;; Minimax, Wikipedia => https://en.wikipedia.org/wiki/Minimax ;; Base rate fallacy, Wikipedia => https://en.wikipedia.org/wiki/Base_rate_fallacy
---

## Why it matters

In this lesson: sunk costs, base rates, minimax and decision trees.

Each of these is a habit of mind that keeps you from a predictable mistake: throwing good money after bad, panicking over a test result, or betting the farm when you don't know the odds. They apply to everything from personal finance to medicine to government projects.

## The basic idea

A **sunk cost** is money, time or effort already spent that you can't recover. Since it is gone whatever you do next, a good decision ignores it and compares only future costs and benefits. The **sunk cost fallacy** is letting past spending push you to continue.

A **base rate** is how common something is before you see any specific evidence. **Base rate neglect** is judging a case only by the evidence in front of you. If only 1 in 1,000 people has a condition, even a fairly accurate positive test usually points to a false alarm.

**Minimax** is a cautious rule for when you can't trust the probabilities: for each option, find its worst outcome, then choose the option whose worst outcome is least bad. A **decision tree** is the opposite approach when you do have probabilities: draw every choice and chance event, then fold back from the end using expected values.

## How it works

Example: The Concorde, the supersonic airliner built by Britain and France, cost far more than planned during the 1960s and 1970s. Both governments kept paying partly because so much had already been spent, and economists still call the sunk cost fallacy the "Concorde fallacy". The plane entered service in 1976 and only 20 were built. The right question at each stage was "from here on, do future benefits beat future costs?", not "how much have we already spent?"

Minimax in numbers: a farmer picks a crop without knowing the weather. Wheat earns $40,000 in a wet year and $10,000 in a dry one. Corn earns $70,000 wet and -$20,000 dry. The worst cases are $10,000 for wheat and -$20,000 for corn, so minimax picks wheat. If the farmer knew dry years come 30% of the time, a decision tree would give wheat 0.7 x 40,000 + 0.3 x 10,000 = $31,000 and corn 0.7 x 70,000 + 0.3 x (-20,000) = $43,000, and corn would win on expected value.

## Watch out for

Minimax and expected value can disagree, as the farm shows. Minimax suits situations where a bad outcome would be ruinous or the odds are unknown. When you have reliable probabilities and can absorb a bad year, folding back a decision tree is usually the better guide.

## Questions

Type: short
Q: You've spent $3,000 fixing an old car and it needs $2,500 more. Which number should NOT drive your decision?
A: The $3,000 already spent
Also: 3000 ; the past repairs
Choices: The $2,500 repair ; The price of a replacement car ; How long the car will last after repair
Why: The $3,000 is sunk; only future costs and benefits matter.

Type: short
Q: Why is the sunk cost fallacy also called the Concorde fallacy?
A: Britain and France kept funding Concorde partly because so much had been spent
Also: because of the Concorde airliner
Choices: Concorde was cancelled before it flew ; Concorde made huge profits ; Concorde was built by one company only
Why: The project became a famous example of letting past spending drive new spending.

Type: short
Q: What is a base rate?
A: How common something is before you see specific evidence
Also: the prior ; the background frequency
Choices: The accuracy of a test ; The interest rate on a loan ; The share of positive tests that are correct
Why: Rare conditions stay fairly unlikely even after a positive test.

Type: short
Q: Using minimax, which crop does the farmer choose?
A: Wheat
Also: wheat, with a worst case of $10,000
Choices: Corn ; Neither ; Whichever earns more in a wet year
Why: Wheat's worst case ($10,000) beats corn's (-$20,000).

Type: short
Q: If dry years come 30% of the time, what is corn's expected value?
A: $43,000
Also: 43000 ; 43,000
Choices: $31,000 ; $50,000 ; $25,000
Why: 0.7 x 70,000 = 49,000, minus 0.3 x 20,000 = 6,000, gives $43,000.

Type: short
Q: When does minimax make the most sense?
A: When the odds are unknown or a bad outcome would be ruinous
Also: under uncertainty ; when you can't survive the worst case
Choices: When probabilities are known exactly and stakes are small ; When you can repeat the choice thousands of times ; When every outcome is positive
Why: It protects against the worst case instead of maximizing the average.

Type: short
Q: In which direction do you evaluate a decision tree?
A: From the end backward
Also: backward ; fold back
Choices: From the start forward ; From the biggest payoff outward ; In any order
Why: Each branch's value depends on what comes after it.
