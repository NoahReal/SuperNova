---
id: extra-depth-4
title: Card counting, house edge and the classic family games
unit: extra-depth
visuals: photo:Casino game | links
builds_on: extra-depth-3
sources: Edward O. Thorp, Wikipedia => https://en.wikipedia.org/wiki/Edward_O._Thorp ;; Differences Between American and European Roulette, PokerNews => https://www.pokernews.com/casino/roulette/difference-american-european-roulette.htm ;; Klondike (solitaire), Wikipedia => https://en.wikipedia.org/wiki/Klondike_(solitaire) ;; Rules of cribbage, Wikipedia => https://wikipedia.com/wiki/Rules_of_cribbage
---

## Why it matters

In this lesson: Card counting, House edge, Solitaire, Rummy, Cribbage and Hearts.

Casino games and family card games look like different worlds, but both come down to the same question: who has the edge, and can skill change it? In most casino games the answer is fixed by the rules. In blackjack and in games like cribbage and hearts, careful players can tilt the odds in their favour.

## The basic idea

The **house edge** is the casino's average profit as a share of each bet. It comes from paying winners slightly less than the true odds. Over thousands of bets, that small gap guarantees the casino a profit, no matter how individual nights go.

**Card counting** in blackjack tracks which cards have left the shoe. When many low cards are gone, the rest is rich in tens and aces, which favours the player, so a counter bets more. Edward Thorp showed this mathematically in his 1962 book *Beat the Dealer*. Counting in your head is legal, but casinos can refuse to deal to counters.

The family games reward a different kind of counting. **Solitaire** usually means Klondike, a one-player game where you build four suit piles from ace to king, moving cards among seven columns in descending, alternating colours. In **rummy**, players draw and discard to form melds: sets of one rank or runs in one suit. In **cribbage**, players score fifteens, pairs and runs, moving pegs toward 121. In **hearts**, each heart costs a point and the queen of spades 13, so the lowest score wins.

## How it works

Example: American roulette has 38 pockets: 1 to 36, plus 0 and 00. A $10 bet on red wins on 18 pockets and loses on 20, and pays even money. Expected value = (18/38 x $10) - (20/38 x $10) = -$20/38, about -$0.53. That is a house edge of 2/38, or 5.26%. European roulette has only one zero, 37 pockets, so the edge drops to 1/37, about 2.70%. No betting system changes these numbers, because every spin is independent.

Blackjack is different because the cards are not replaced after each hand. What has been dealt changes what can come next, and that memory is exactly what card counting exploits. With basic strategy the edge is about 0.5%; with counting and bigger bets at high counts, a skilled player can push it slightly in their own favour.

## Watch out for

Don't confuse "games of skill" with "games you can beat." Skill matters in roulette not at all, in blackjack a lot, and in cribbage and hearts a great deal, but only blackjack among casino table games lets a player gain an edge, and casinos act to stop it.

## Questions

Type: short
Q: What is the house edge?
A: The casino's average profit as a share of each bet
Choices: The maximum bet allowed ; The dealer's advantage in seeing cards ; The commission on winning hands only
Why: Paying less than true odds gives the casino a steady average gain.

Type: short
Q: What is the house edge on a bet on red in American roulette?
A: About 5.26%
Also: 5.26% ; 2/38
Choices: About 2.70% ; About 0.5% ; About 10%
Why: Two green pockets out of 38 give the house 2/38.

Type: short
Q: Why can card counting work in blackjack but not in roulette?
A: Dealt cards are not replaced, so the odds change
Choices: Blackjack pays higher odds ; Roulette has no zero ; Dealers in blackjack can make mistakes
Why: Each roulette spin is independent, but each blackjack hand changes what is left in the shoe.

Type: short
Q: Who first showed card counting could beat blackjack, in a 1962 book?
A: Edward Thorp
Also: Thorp ; Ed Thorp
Choices: John von Neumann ; Doyle Brunson ; Charles Goren
Why: Beat the Dealer used computer analysis to show a rich deck favours the player.

Type: short
Q: In Klondike solitaire, what are the four foundation piles built from?
A: Ace to king by suit
Choices: King to ace in alternating colours ; Any cards of the same colour ; Pairs and runs
Why: Each foundation starts with an ace and climbs to the king in one suit.

Type: short
Q: In hearts, who wins?
A: The player with the lowest score
Choices: The player with the most hearts ; The player who takes the queen of spades ; The player with the highest score
Why: Hearts and the queen of spades are penalty points, so you want as few as possible.

Type: explain
Q: Why can no betting system overcome the house edge in roulette?
Model: Every spin is independent, so each bet has the same negative expected value no matter what came before. A system only rearranges the size and timing of bets, and the sum of many negative-EV bets is still negative. Over time the casino collects about 5.26% of everything wagered on an American wheel.
Why: Changing how you bet cannot change the odds of each bet.
