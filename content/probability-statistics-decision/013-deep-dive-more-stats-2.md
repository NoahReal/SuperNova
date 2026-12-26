---
id: deep-dive-more-stats-2
title: Poisson counts, the St. Petersburg paradox and calibrated forecasts
unit: deep-dive-more-stats
visuals: photo:Poisson distribution | links
builds_on: deep-dive-more-stats-1
sources: Poisson distribution, Wikipedia => https://en.wikipedia.org/wiki/Poisson_distribution ;; St. Petersburg paradox, Wikipedia => https://en.wikipedia.org/wiki/St._Petersburg_paradox ;; Gambler's fallacy, Wikipedia => https://en.wikipedia.org/wiki/Gambler%27s_fallacy ;; Superforecaster, Wikipedia => https://en.wikipedia.org/wiki/Superforecaster
---

## Why it matters

In this lesson: the Poisson distribution, the expected value fallacy, the gambler's fallacy, Monty Hall and the birthday problem, the correlation coefficient, causal inference and forecast calibration.

Hospitals use Poisson counts to staff emergency rooms, and weather forecasters are judged on calibration. These tools help you think about rare events, risky bets and how much to trust a prediction.

## The basic idea

The **Poisson distribution** describes counts of rare, independent events in a fixed time or space: calls to a help line per hour, goals in a hockey game, typos per page. It has one number, the average rate, and its mean equals its variance.

Expected value is not always the right guide. In the **St. Petersburg paradox**, a coin is flipped until it lands heads, and the prize doubles with every tail: $2, $4, $8 and so on. The expected value is infinite, yet almost nobody would pay even $20 to play, because most games pay very little and you cannot survive the rare long losing runs needed to collect. Risk and ruin matter, not just averages.

The **gambler's fallacy** is believing past independent results change future ones. At the Monte Carlo Casino in 1913, black came up 26 times in a row at roulette, and gamblers lost fortunes betting that red was "due." The same counting discipline solves **Monty Hall** (switch, and win 2/3 of the time) and the **birthday problem** (23 people for even odds).

A **correlation coefficient** r near zero means no straight-line relationship, but there could still be a curved one. To learn about causes without experiments, researchers use **natural experiments**, situations where chance or policy split people into groups. A forecaster is well **calibrated** if events they call 70 percent likely happen about 70 percent of the time. Philip Tetlock's research found "superforecasters" who are unusually well calibrated.

## How it works

Example: In 1898 the statistician Ladislaus Bortkiewicz studied soldiers killed by horse kicks in 10 Prussian army corps over 20 years, 200 corps-years in all. There were 122 deaths, an average of 122 ÷ 200 = 0.61 per corps per year. The Poisson formula gives the chance of zero deaths in a year as e^(−0.61) ≈ 0.543. Multiply by 200 and you predict about 109 corps-years with no deaths. The real count was 109. Rare, random events followed the formula almost exactly.

## Watch out for

A correlation of zero does not mean two things are unrelated. If plant growth rises with temperature and then falls when it gets too hot, the straight-line correlation can be near zero even though temperature matters enormously. Always plot the data.

## Questions

Type: short
Q: What kind of data does the Poisson distribution describe?
A: Counts of rare events in a fixed time or space
Also: counts of rare events ; number of events per interval
Choices: Heights of adults ; Yes-or-no survey answers ; Exact measurements of weight
Why: It models how many times something happens, like calls per hour.

Type: short
Q: In a Poisson distribution, how does the mean compare with the variance?
A: They are equal
Also: equal ; the same
Choices: The variance is twice the mean ; The mean is always larger ; They are unrelated
Why: A single rate parameter sets both.

Type: short
Q: What was the average number of horse-kick deaths per corps per year in Bortkiewicz's data?
A: 0.61
Also: about 0.6
Choices: 1.22 ; 6.1 ; 0.122
Why: 122 deaths over 200 corps-years gives 0.61.

Type: short
Q: Why would almost no one pay a large amount to play the St. Petersburg game, despite its infinite expected value?
A: Most games pay very little and the big wins are too rare
Also: risk ; the huge payouts are extremely unlikely
Choices: The game is illegal ; The expected value is actually negative ; The coin is unfair
Why: Expected value ignores risk, ruin and the limits of real bankrolls.

Type: short
Q: At Monte Carlo in 1913, black came up 26 times in a row. What did gamblers wrongly believe?
A: That red was due
Also: red was due ; red had to come up
Choices: That black would keep winning forever ; That the wheel was rigged for red ; That the casino would close
Why: Each spin is independent; the wheel has no memory.

Type: short
Q: A forecaster's 70 percent predictions come true about 70 percent of the time. What is this called?
A: Good calibration
Also: calibration ; well calibrated
Choices: Overconfidence ; Statistical power ; Regression to the mean
Why: Calibration means stated probabilities match real frequencies.

Type: explain
Q: How can a natural experiment help show cause and effect without a randomized trial?
Model: In a natural experiment, chance or an outside rule splits people into groups that are otherwise similar, such as a lottery for school places or a policy that starts on one side of a border. Because the split was not chosen by the people themselves, differences in outcomes are more likely caused by the treatment than by confounders. It mimics random assignment.
Why: The key is that something other than the subjects' own choices decided who was treated.
