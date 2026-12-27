---
id: deep-dive-applied-strate-1
title: Applying expected value, risk aversion and equilibrium
unit: deep-dive-applied-strate
visuals: cmap:Expected value ; Risk aversion ; Nash equilibrium ; Prisoner's dilemma ; Repeated games | links
sources: Expected value, Wikipedia => https://en.wikipedia.org/wiki/Expected_value ;; Risk aversion, Wikipedia => https://en.wikipedia.org/wiki/Risk_aversion ;; Bread price-fixing in Canada, Wikipedia => https://en.wikipedia.org/wiki/Bread_price-fixing_in_Canada ;; Loblaw, George Weston to pay $500M for bread price-fixing scheme, CBC News => https://www.cbc.ca/1.7274820
---

## Why it matters

In this lesson: expected value, risk aversion, Nash equilibrium, the prisoner's dilemma and repeated games.

These five ideas form the core toolkit of decision and game theory. Here you apply them: pricing a gamble, explaining why people pay to avoid risk, and seeing how rival firms can end up cooperating when the law says they shouldn't.

## The basic idea

To compute **expected value**, multiply each outcome by its probability and add the results. It is the fair price of a bet you can repeat many times.

**Risk aversion** explains why people don't simply chase expected value. If each extra dollar adds less happiness than the one before, a sure amount beats a gamble with the same average. Economists capture this with a curved utility function. With the common square-root utility, $10,000 gives 100 "utils" and $0 gives 0, so a 50-50 gamble between them is worth 50 utils on average. A sure $2,500 also gives 50 utils (the square root of 2,500 is 50), so this person would trade the $5,000-average gamble for just $2,500 in cash.

A **Nash equilibrium** is a set of choices where nobody gains by switching alone. In a one-shot **prisoner's dilemma**, defecting is each player's best response whatever the other does, so both defect and both do worse than if they had cooperated. In **repeated games**, future punishment can make cooperation pay.

## How it works

Example: From 2001 to 2015, Canada's major bread producers and grocers raised packaged bread prices in step with one another. In December 2017 Loblaw and its parent George Weston admitted taking part and offered customers $25 Loblaw gift cards. Seen as a game, each company could have grabbed sales by quietly cutting its price, the "defect" move in a prisoner's dilemma. Because they faced each other week after week, though, a price cut would likely set off a price war, so keeping prices high was stable. That is the repeated-game logic, and it is exactly why competition law bans price-fixing: the cooperation helps the firms and hurts shoppers.

The same logic explains good outcomes too, like suppliers who keep their promises because they want the next contract.

## Watch out for

Don't treat risk aversion as irrational. Paying a little to avoid ruin can be the smart choice, especially for one-off decisions where you cannot average out bad luck over many tries. Expected value is the right guide only when the stakes are small relative to what you can afford to lose.

## Questions

Type: short
Q: A bet pays $90 with probability 0.2 and $10 otherwise. What is its expected value?
A: $26
Also: 26 ; 26 dollars
Choices: $50 ; $18 ; $100
Why: 0.2 x 90 = 18 and 0.8 x 10 = 8, so the total is $26.

Type: short
Q: With square-root utility, what sure amount is as good as a 50-50 gamble between $10,000 and $0?
A: $2,500
Also: 2500 ; 2,500
Choices: $5,000 ; $7,500 ; $100
Why: The gamble gives 50 utils on average, and the square root of $2,500 is 50.

Type: short
Q: What makes a utility function produce risk aversion?
A: Each extra dollar adds less satisfaction than the last
Also: diminishing marginal utility ; a concave utility curve
Choices: Each dollar adds more than the last ; All dollars add the same ; Utility ignores money
Why: Losing a dollar then hurts more than gaining one helps, so gambles look worse.

Type: short
Q: In a one-shot prisoner's dilemma, why do both players defect?
A: Defecting is the best response whatever the other does
Also: defection is dominant
Choices: Defecting gives the best joint outcome ; They are forced by a contract ; Cooperating is illegal
Why: Each player reasons alone, and the result is worse for both.

Type: short
Q: Between which years did Canada's bread price-fixing arrangement run?
A: 2001 to 2015
Also: 2001-2015
Choices: 1985 to 1995 ; 2010 to 2020 ; 1971 to 1981
Why: Loblaw and George Weston admitted their part in December 2017.

Type: short
Q: Why could the bread price-fixing last without any written contract?
A: The firms met repeatedly, so a price cut risked a price war
Also: repeated game ; fear of retaliation
Choices: Bread prices are set by the government ; Each firm had a dominant strategy to cooperate ; The game was zero-sum
Why: In repeated games, future punishment can sustain cooperation.

Type: short
Q: What does a Nash equilibrium guarantee?
A: No player gains by changing their move alone
Also: stability ; no profitable solo deviation
Choices: The best total payoff ; Equal payoffs for all ; That everyone cooperates
Why: Stable is not the same as best; the prisoner's dilemma equilibrium is bad for both.
