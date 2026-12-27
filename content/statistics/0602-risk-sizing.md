---
id: risk-sizing
title: Risk, odds and how much to bet
unit: decisions
visuals: photo:Kelly criterion | cmap:Odds ; Variance ; Ruin ; Kelly criterion ; Diversification
photo_from: probability-statistics-decision/estimation-expected-valu-1
builds_on: bayes
sources: Kelly criterion, Wikipedia => https://en.wikipedia.org/wiki/Kelly_criterion ;; Odds, Wikipedia => https://en.wikipedia.org/wiki/Odds ;; Gambler's ruin, Wikipedia => https://en.wikipedia.org/wiki/Gambler%27s_ruin ;; SPIVA research, S&P Dow Jones Indices => https://spglobal.com/spdji/en/research-insights/spiva
---

## Why it matters

In this lesson: odds and implied probability, the bookmaker's margin, risk of ruin, the Kelly criterion and diversification.

Finding a bet with a positive expected value is only half the job. Stake too much and a bad streak can wipe you out before the long run ever arrives. How much you risk matters as much as what you bet on, in investing, business and life.

## The basic idea

**Odds** are another way to write probability. Odds of 3 to 1 against mean three failures for every success, a probability of 1/4. Bookmakers often quote decimal odds, where the implied probability is 1 divided by the odds. If both sides of a game are offered at 1.90, each implies 1 / 1.90, about 52.6 percent, and the two add to about 105 percent. The extra 5 percent is the bookmaker's margin, built in so they profit whichever side wins.

Even a favourable bet can ruin you if the stake is too large. Bet everything on a 60 percent chance and you lose it all 40 percent of the time. Keep doing it and ruin is close to certain.

## How it works

In 1956 John Kelly, a scientist at Bell Labs, worked out the fraction of your money to bet to make it grow fastest over many rounds. For an even-money bet, the **Kelly criterion** says bet your edge: your chance of winning minus your chance of losing.

Example: You have $1,000 and a coin that lands your way 60 percent of the time, at even money. Kelly says bet 0.60 - 0.40 = 0.20, so $200 on the first flip, then 20 percent of whatever you have after that. Over 100 flips with a typical 60 wins and 40 losses, your money multiplies by 1.2^60 x 0.8^40, about 7.5 times, to roughly $7,500. Bet 40 percent each time instead and the same 60 wins and 40 losses leave you with about $780, a loss. Bet 50 percent and you are down to about $33. Same edge, same luck; only the stake size changed.

Many professionals bet **half-Kelly** or less. Their estimates of the true probability are uncertain, and full Kelly produces stomach-churning swings even when the estimate is right.

**Diversification**, spreading money across many independent bets or investments, cuts the risk that one loss ruins you. Index funds apply the idea by holding hundreds of companies, so a single collapse barely matters. S&P Dow Jones Indices' SPIVA reports have found, year after year, that most actively managed funds trail their benchmark index over periods of 10 years or more, which is one reason many investors simply buy the whole market.

## Watch out for

Diversification only works when the parts are close to independent. Holding 50 different bank stocks, or a dozen funds that own the same big companies, gives far less protection than it seems, because in a crisis they all fall together.

## Questions

Type: short
Q: Odds of 3 to 1 against correspond to what probability of winning?
A: 1/4
Also: 25 percent ; 0.25
Choices: 1/3 ; 3/4 ; 1/2
Why: One success for every three failures is one in four tries.

Type: short
Q: What is the implied probability of decimal odds of 1.90?
A: About 52.6 percent
Also: 0.526 ; about 53 percent
Choices: 19 percent ; 90 percent ; 47.4 percent
Why: Implied probability is 1 / 1.90.

Type: short
Q: Why do a bookmaker's implied probabilities add up to more than 100 percent?
A: They include the bookmaker's margin
Also: the bookmaker's profit ; the overround ; vig
Choices: The odds are rounded ; Some games end in ties ; Bettors pay tax
Why: The extra is the bookmaker's built-in edge.

Type: short
Q: For an even-money bet you win 60 percent of the time, what fraction does the Kelly criterion say to bet?
A: 20 percent
Also: 0.2 ; one-fifth
Choices: 60 percent ; 40 percent ; 100 percent
Why: Bet your edge: 0.60 - 0.40 = 0.20.

Type: short
Q: Who devised the Kelly criterion in 1956?
A: John Kelly
Also: John L. Kelly Jr. ; Kelly
Choices: John Nash ; Claude Shannon ; Harry Markowitz
Why: Kelly was a scientist at Bell Labs working on information theory.

Type: short
Q: With a 60 percent coin, betting 50 percent of your money each flip for 100 typical flips leaves $1,000 at about what?
A: About $33
Also: 33 ; about 3 percent of the start
Choices: About $7,500 ; About $1,000 ; About $5,000
Why: Overbetting turns a winning edge into a loss: 1.5^60 x 0.5^40 is about 0.03.

Type: explain
Q: Why does owning 50 different bank stocks protect you less than it seems?
Model: Diversification only cuts risk when the holdings move independently. Banks are exposed to the same economy and credit conditions, so in a financial crisis they tend to fall together, and the 50 stocks behave much like one big bet.
Why: Correlated investments give little diversification.
