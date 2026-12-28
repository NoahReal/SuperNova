---
id: extra-depth-3
title: Kickers, draws, variance and GTO play
unit: extra-depth
visuals: photo:Variance | links
builds_on: extra-depth-2
sources: CMU and Facebook AI beats poker pros in six-player game, Carnegie Mellon University => https://www.cmu.edu/news/stories/archives/2019/july/cmu-facebook-ai-beats-poker-pros.html ;; Pluribus, first AI to beat pros in 6-player poker, Meta AI => https://ai.meta.com/blog/pluribus-first-ai-to-beat-pros-in-6-player-poker/ ;; List of poker hands, Wikipedia => https://en.wikipedia.org/wiki/List_of_poker_hands ;; Edward O. Thorp, Wikipedia => https://en.wikipedia.org/wiki/Edward_O._Thorp
---

## Why it matters

In this lesson: Kicker, Draw, Variance, GTO, Exploitative, Bridge, Blackjack and Basic strategy.

Small edges decide most card games: a kicker one rank higher, a draw priced correctly, a strategy just slightly better than your opponent's. But luck hides those edges in the short run. Understanding variance, and the difference between balanced and exploitative play, is what lets you keep making good decisions while results swing.

## The basic idea

A **kicker** is the highest card not used in your pair, two pair or three of a kind, and it breaks ties. On a board of A-7-4-9-2, A-K beats A-Q: both have a pair of aces, but the king kicker outranks the queen.

A **draw** is an unfinished hand. A flush draw (four of one suit) has 9 outs; an open-ended straight draw has 8; a gutshot (needing one inside card) has 4.

**Variance** is how widely results swing around their average. A winning player can lose for weeks; a losing player can win for a month. **Game theory optimal** (GTO) play aims for a balanced strategy that can't be exploited, the poker version of a Nash equilibrium. **Exploitative** play deliberately departs from balance to punish a specific opponent's leaks, at the cost of becoming exploitable itself.

The same "best play under uncertainty" idea runs through blackjack, where **basic strategy** gives the mathematically best move for each hand and lowers the house edge to about 0.5%, and through **bridge**, a partnership trick-taking game where bidding and play both reward careful counting.

## How it works

Example: In 2019, Carnegie Mellon University and Facebook AI revealed Pluribus, the first program to beat top professionals at six-player no-limit Hold'em. In one test, 13 pros played 10,000 hands, five at a time, against one copy of Pluribus. In another, Darren Elias and Chris Ferguson each played 5,000 hands against five copies. Pluribus won by a statistically significant margin. Its core strategy was computed in eight days using 12,400 core hours, and it ran on just 28 cores during play. Pluribus didn't try to read its opponents; it played a near-balanced strategy and let the humans' small mistakes add up.

The size of the tests shows how strong variance is. Thousands of hands were needed, plus statistical checks, to show the win was skill and not a lucky streak. A human pro trying to judge their own win rate faces the same problem with far less data.

## Watch out for

Don't assume GTO always earns the most. Against a player who folds far too often, bluffing much more than "balanced" makes more money. GTO is the safe default against unknown or strong opponents; exploitation pays against weak, predictable ones.

## Questions

Type: short
Q: On a board of A-7-4-9-2, who wins between A-K and A-Q?
A: A-K
Also: AK ; ace-king
Choices: A-Q ; Split pot ; Whoever bet first
Why: Both have a pair of aces, and the king kicker beats the queen.

Type: short
Q: How many outs does a gutshot straight draw have?
A: 4
Also: four
Choices: 8 ; 9 ; 2
Why: Only one rank completes it, and there are four cards of that rank.

Type: short
Q: What is variance in poker?
A: How widely short-term results swing around the average
Choices: The house's built-in edge ; The number of players at the table ; The gap between blinds and antes
Why: Luck makes results scatter widely, even for skilled players.

Type: short
Q: Which approach aims for an unexploitable, balanced strategy?
A: Game theory optimal play
Also: GTO
Choices: Exploitative play ; Tilt ; Slow playing
Why: GTO approximates a Nash equilibrium, so no opponent strategy can beat it in the long run.

Type: short
Q: How many hands did 13 pros play against Pluribus in the five-humans-versus-one-AI test?
A: 10,000
Also: 10000
Choices: 500 ; 1 million ; 120,000
Why: Even 10,000 hands needed statistical checks to separate skill from luck.

Type: short
Q: What does blackjack basic strategy provide?
A: The best play for each hand against each dealer card
Choices: A way to beat the house every time ; A method of counting cards ; A betting progression
Why: It minimizes the house edge but doesn't remove it.

Type: explain
Q: Why might a skilled player switch from balanced GTO play to an exploitative strategy against a particular opponent?
Model: GTO protects you against any opponent but only profits from their mistakes passively. If an opponent has a clear leak, such as folding too often to bets, deliberately bluffing more earns more than balance would. The cost is that you become exploitable, so it works best against weak or predictable opponents who won't adjust.
Why: Balance is a defence; exploitation is an attack aimed at a specific weakness.
