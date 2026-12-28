---
id: poker-math-strategy-2
title: Expected value, fold equity and how often to bluff
unit: poker-math-strategy
visuals: cmap:Expected value ; Fold equity ; Bluffing frequency ; GTO vs exploitative ; Bankroll management ; Tilt | links
builds_on: poker-math-strategy-1
sources: Carnegie Mellon Artificial Intelligence Beats Top Poker Pros, Carnegie Mellon University => https://www.cmu.edu/news/stories/archives/2017/january/AI-beats-poker-pros.html ;; Libratus, Wikipedia => https://en.wikipedia.org/wiki/Libratus ;; Pot odds, Wikipedia => https://en.wikipedia.org/wiki/Pot_odds
---

## Why it matters

In this lesson: Expected value, Fold equity, Bluffing frequency, GTO vs exploitative, Bankroll management and Tilt.

In poker, you can make the right decision and lose the hand, or the wrong decision and win it. Over thousands of hands, though, only good decisions pay. Expected value is how you judge a decision on its merits rather than its result, and it explains when bluffing works and why pros keep money in reserve.

## The basic idea

**Expected value** (EV) is the average result of a decision if you could repeat it many times: each possible outcome multiplied by its chance, then added up. A **+EV** play makes money on average, even if it loses this time.

**Fold equity** is the extra value a bet gets from the chance that your opponent folds. A bluff has no chance at showdown, so all its value is fold equity.

How often to bluff depends on bet size. If you bet the size of the pot, your opponent risks 1 to win 2, so they need to win one time in three to call. To leave them with no good choice, about one bet in three should be a bluff: roughly 1 bluff for every 2 value bets.

## How it works

Example: The pot is $100. You bluff $50 with nothing. If your opponent folds 40% of the time, you win $100; the other 60% they call and you lose $50. EV = 0.40 x 100 - 0.60 x 50 = 40 - 30 = +$10. The bluff makes money on average, even though it fails more often than it works.

A **game theory optimal** (GTO) strategy is a balanced mix of bets, bluffs and calls that no opponent can exploit. **Exploitative** play deviates from that to punish a particular player's mistakes, such as bluffing more against someone who folds too often. In January 2017, a program called Libratus, built by Tuomas Sandholm and Noam Brown at Carnegie Mellon University, played 120,000 hands of heads-up no-limit Hold'em against four top pros over 20 days at Rivers Casino in Pittsburgh. It finished ahead by $1,766,250 in chips by playing a near-equilibrium strategy and patching its own weaknesses each night.

Because luck swings results so much, even strong players have long losing runs. **Bankroll management** means keeping many buy-ins in reserve, often 20 or more for tournaments or cash games, so a bad week doesn't end your playing. **Tilt** is when frustration takes over and you start chasing losses with bad plays.

## Watch out for

Don't judge a decision by one result. Calling with the right odds and losing is still a good call; bluffing into a calling station and winning once is still a bad habit. Think in averages over many hands.

## Questions

Type: short
Q: What is expected value in poker?
A: The average result of a decision over many repeats
Choices: The amount in the pot right now ; The most you can win in one hand ; The chance you hold the best hand
Why: EV weighs every outcome by its probability, so it judges decisions rather than results.

Type: short
Q: You bet $50 into a $100 pot as a pure bluff, and your opponent folds half the time. What is the EV?
A: +$25
Also: 25 ; $25
Choices: -$25 ; +$50 ; $0
Why: 0.5 x 100 - 0.5 x 50 = 50 - 25 = +$25.

Type: short
Q: What is fold equity?
A: Value gained from the chance an opponent folds
Choices: Chips left after folding ; The pot share you keep on a fold ; The money in the blinds
Why: A bet can win right away, without a showdown, if the other player gives up.

Type: short
Q: With a pot-sized bet, roughly how many value bets should go with each bluff?
A: Two
Also: 2
Choices: One ; Four ; Ten
Why: A pot-sized bet gives the caller 2-to-1, so one bluff in three keeps them indifferent.

Type: short
Q: Which approach changes strategy to punish a specific opponent's mistakes?
A: Exploitative play
Also: exploitative
Choices: GTO play ; Bankroll management ; Slow playing
Why: GTO is balanced and unexploitable; exploitative play targets a particular weakness.

Type: short
Q: Which poker program beat four top pros over 120,000 hands in 2017?
A: Libratus
Choices: Deep Blue ; AlphaGo ; Watson
Why: Libratus, from Carnegie Mellon, won by $1,766,250 in chips.

Type: short
Q: A player loses a big pot and starts calling everything to win it back. What is this?
A: Tilt
Also: on tilt ; tilting
Choices: Variance ; Fold equity ; Slow play
Why: Tilt is emotional play that replaces good decisions with chasing losses.
