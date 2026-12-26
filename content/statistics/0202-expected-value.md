---
id: expected-value
title: Expected value
unit: probability
visuals: cmap:Expected value ; Lotteries ; Insurance ; House edge ; Risk
builds_on: basic-probability
sources: Expected value, Wikipedia => https://en.wikipedia.org/wiki/Expected_value ;; Roulette, Wikipedia => https://en.wikipedia.org/wiki/Roulette ;; Lotto 6/49, Wikipedia => https://en.wikipedia.org/wiki/Lotto_6/49
---

## Why it matters

In this lesson: expected value, the house edge, lotteries, insurance and the limits of the long-run average.

Should you buy the extended warranty? Is a lottery ticket worth it? Expected value is the standard tool for comparing choices whose outcomes are uncertain. It is also how casinos and insurers make sure they profit year after year, even though they lose to some customers every day.

## The basic idea

The **expected value (EV)** of a gamble is the average result per play if you played it a huge number of times. To find it, multiply each possible outcome by its probability and add the results.

Suppose a bet pays you $10 with probability 0.2 and costs you $2 otherwise. EV = 0.2 x $10 + 0.8 x (-$2) = $2 - $1.60 = +$0.40. You will never win exactly 40 cents on one play, but over 1,000 plays you would expect to be ahead by about $400.

A positive EV means a bet favours you in the long run, a negative EV means it favours the other side, and an EV of zero is a fair bet.

## How it works

Example: An American roulette wheel has 38 pockets: 18 red, 18 black and two green (0 and 00). Bet $1 on red and you win $1 with probability 18/38 or lose $1 with probability 20/38. EV = 18/38 - 20/38 = -2/38, about -5.3 cents per dollar. A bet on a single number pays 35 to 1: EV = (1/38)(35) + (37/38)(-1) = -2/38 again. Almost every bet on the table carries the same edge. A European wheel has only one zero, which cuts the edge to 1/37, about 2.7 cents per dollar. Any one night a player can win, but over millions of spins the casino's share of all the money bet is very close to 5.3 percent.

Lotteries work the same way with a much bigger edge, because only part of ticket sales comes back as prizes. Canada's Lotto 6/49 asks you to pick 6 numbers from 49, and there are 13,983,816 possible combinations, so one ticket has about a 1 in 14 million chance at the jackpot.

**Insurance** also has a negative EV for the buyer: insurers pay out less, on average, than they collect, or they could not cover their costs. It can still be the right choice, because it protects you against a loss you could not survive, like a house fire. Small losses you could easily absorb, like a $200 phone repair, are usually cheaper to cover yourself over a lifetime.

## Watch out for

Expected value is a long-run average, not a prediction for one play, and it ignores how much the worst case would hurt you. A bet with a positive EV can still be a bad idea if losing would ruin you, and an EV may not even be a possible result, the same way no family has 2.5 children.

## Questions

Type: short
Q: A bet pays $10 with probability 0.2 and loses $2 otherwise. What is its expected value?
A: +$0.40
Also: 40 cents ; 0.40 ; $0.40
Choices: +$8.00 ; -$0.40 ; +$2.00
Why: 0.2 x 10 + 0.8 x (-2) = 2 - 1.60 = 0.40.

Type: short
Q: On an American roulette wheel, how many pockets are there in total?
A: 38
Also: thirty-eight
Choices: 36 ; 37 ; 40
Why: 18 red, 18 black and two green pockets, 0 and 00.

Type: short
Q: About what is the expected value of a $1 bet on red in American roulette?
A: About -5.3 cents
Also: -2/38 ; -0.053 ; minus 5 cents
Choices: Zero ; About +5.3 cents ; About -50 cents
Why: You win with probability 18/38 and lose with 20/38, so you lose 2/38 of a dollar on average.

Type: short
Q: Why does a European roulette wheel give players better odds than an American one?
A: It has only one green zero instead of two
Also: one zero ; single zero
Choices: It pays 36 to 1 on single numbers ; It has more red pockets ; It has fewer black pockets
Why: With one zero the house edge falls from 2/38 to 1/37.

Type: short
Q: How many different combinations can be drawn in Lotto 6/49?
A: 13,983,816
Also: about 14 million ; 13983816
Choices: 49 x 6 = 294 ; About 1 million ; About 140 million
Why: Choosing 6 numbers from 49 gives 13,983,816 combinations.

Type: short
Q: Insurance has negative expected value for the buyer. When does it still make sense to buy?
A: When it protects against a loss you could not afford
Also: catastrophic losses ; losses you could not survive
Choices: When the premium is small compared with the payout ; Whenever the EV is negative ; Only for items under $500
Why: The EV ignores how badly one large loss would hurt you.

Type: short
Q: The casino loses to some players every night. Why can it still count on profit?
A: Every bet has a negative EV for players, and over millions of bets results settle close to that edge
Also: the house edge ; the law of large numbers
Choices: Its wheels are rigged ; It only pays winners in chips ; Players always lose on the first spin
Why: Expected value describes the long run, and a casino lives in the long run.
