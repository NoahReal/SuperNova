---
id: blackjack-1
title: Blackjack rules, house edge and basic strategy
unit: blackjack
visuals: photo:Blackjack | links
sources: Edward O. Thorp, Wikipedia => https://en.wikipedia.org/wiki/Edward_O._Thorp ;; A winning hand, UC Irvine Libraries exhibit => https://exhibits.lib.uci.edu/thorp/winning ;; Basic strategy, Las Vegas Advisor => https://www.lasvegasadvisor.com/gambling-with-an-edge/blackjack/basic-strategy
---

## Why it matters

In this lesson: Blackjack rules, House edge, Basic strategy, Hit or stand 12 vs 2, Soft totals, Always split aces and eights, Never take insurance and Hi-Lo card counting.

Blackjack is the casino game where your choices matter most. Played by gut feel, it can cost you several percent of every bet. Played by the book, the house edge drops to around half a percent, which makes it one of the best bets in a casino.

## The basic idea

You try to beat the dealer by finishing closer to 21 without going over (**busting**). Number cards count face value, face cards count 10, and an ace counts 1 or 11. An ace plus a 10-value card on the first two cards is a **blackjack**, usually paid 3 to 2.

The dealer has no choices: they must hit until 17 or more, then stand. The house's edge comes from one rule: **you act first**. If you bust, you lose, even if the dealer later busts too.

**Basic strategy** is a table, worked out by computer, that tells you the best move for every hand against every dealer upcard. A **soft** hand has an ace counted as 11, like A-6 (soft 17); it cannot bust on the next card, so you can hit or double more freely. A **hard** hand has no ace, or an ace that must count as 1.

## How it works

A few rules carry most of the value. Hit hard 12 against a dealer 2 or 3, but stand against 4, 5 or 6, because those dealer cards bust most often. Always split aces (two shots at 21) and eights (16 is the worst total; two hands starting with 8 are much better). Never take **insurance**.

Insurance pays 2 to 1 if the dealer, showing an ace, has a 10-value card underneath. About 4 cards in 13 are worth 10, so the chance is roughly 4/13. Per $1 bet, EV = (4/13 x 2) - (9/13 x 1) = -1/13, a loss of about 7.7% on every insurance bet.

Example: In 1962, math professor Edward Thorp published *Beat the Dealer*, building on a 1956 basic-strategy paper by Roger Baldwin and three colleagues. Thorp used computer runs to show that when many low cards have been dealt, the remaining deck favours the player. Casinos responded by adding more decks and shuffling more often. Today's most popular system, **Hi-Lo**, counts 2-6 as +1, 7-9 as 0 and 10-A as -1. A high running count means the deck is rich in tens and aces, which produce more blackjacks and successful doubles, so a counter raises bets.

## Watch out for

Card counting is not illegal, since you are only using your memory, but casinos are private businesses and can ban counters or limit their bets. And a 6-to-5 payout on blackjack, instead of 3 to 2, adds well over 1% to the house edge, wiping out most of what basic strategy saves you.

## Questions

Type: short
Q: Why does the house have an edge in blackjack even though the dealer follows fixed rules?
A: The player acts first and can bust before the dealer plays
Choices: The dealer sees the player's cards ; Aces always count for the dealer ; The dealer wins all ties
Why: If you bust, you lose immediately, even if the dealer would have busted too.

Type: short
Q: With basic strategy, about how big is the house edge in a typical blackjack game?
A: About 0.5%
Also: half a percent ; 0.5
Choices: About 5% ; About 15% ; Zero
Why: Perfect basic strategy cuts the edge to around half a percent under common rules.

Type: short
Q: You have hard 12 and the dealer shows a 5. What does basic strategy say?
A: Stand
Choices: Hit ; Double ; Surrender
Why: The dealer busts often with a 5, so you let them take the risk.

Type: short
Q: Which pairs should you always split?
A: Aces and eights
Choices: Tens and fives ; Fours and nines ; Kings and queens
Why: Aces give two chances at 21, and splitting eights escapes the weak total of 16.

Type: short
Q: About how much does the player lose per insurance bet on average?
A: About 7.7%
Also: 7.7% ; about 8%
Choices: About 0.5% ; About 25% ; Nothing, it breaks even
Why: The 2-to-1 payout is lower than the true odds of about 9 to 4.

Type: short
Q: In the Hi-Lo count, what value does a 5 get?
A: +1
Also: plus one ; 1
Choices: 0 ; -1 ; +2
Why: Low cards (2 to 6) leaving the deck make it richer in tens and aces, which helps the player.

Type: explain
Q: Why does a deck rich in tens and aces favour the player rather than the dealer?
Model: More tens and aces mean more blackjacks, which pay the player 3 to 2 but pay the dealer only even money. Doubling down on 10 or 11 also succeeds more often. And because the dealer must hit stiff hands like 12 to 16, extra tens make the dealer bust more, while the player can choose to stand.
Why: The rules treat player and dealer differently, so the same cards help one side more.
