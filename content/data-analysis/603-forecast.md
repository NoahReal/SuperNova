---
id: forecast
title: Simple forecasts, and how wrong they can be
unit: work
visuals: cmap:Forecast ; Naive forecast ; Moving average ; Error ; Seasonality | links
builds_on: ab-tests
sources: The forecaster's toolbox, Forecasting Principles and Practice => https://otexts.com/fpp3/toolbox.html ;; Evaluating point forecast accuracy, Forecasting Principles and Practice => https://otexts.com/fpp3/accuracy.html
---

## Why it matters

In this lesson: naive forecasts, moving averages, measuring error, seasons and ranges.

Someone has to decide how many guides to schedule before the guests arrive. A forecast can help, as long as you also say how far off it is likely to be.

## The basic idea

Start with a simple method, test it on the past, and report its usual error. A fancier method has to beat the simple one to earn its place.

## How it works

The **naive forecast** says the next period will equal the last one. A **seasonal naive forecast** says it will equal the same period in the previous cycle, such as the same week last year. A **moving average** uses the mean of the last few periods, which smooths out noise but lags behind a steady rise.

The **error** is the actual value minus the forecast. To sum up many errors, drop the signs and average them. This is the **mean absolute error**, or MAE, and it is in the same units as your data.

Example: Here are invented weekly guest counts for eight weeks: 82, 90, 86, 96, 92, 104, 100, 108. Test both methods on weeks 4 to 8. The naive forecast for week 4 is week 3's 86, and 96 arrived, an error of 10. Its five errors are 10, 4, 12, 4 and 8, so the MAE is 7.6. A 3-week average forecasts 86 for week 4 and has an MAE of 7.2. It does slightly better, on very little evidence.

For week 9 the average gives (104 + 100 + 108) ÷ 3 = 104. Tell the owner "about 104, and past misses were around 7 either way". That is a guide to the likely size of a miss, not a limit. Some weeks will miss by more.

Keep a small log of each forecast beside what really happened. After a few weeks you will know whether your method runs high or low. If most errors point the same way, such as guests beating the forecast week after week, the method is **biased** and you should change it, even when the average miss looks small.

## Watch out for

Judge a method only on weeks it had not seen when it made the forecast. A method tuned to fit the past perfectly often fails on the next week.

Seasons break simple averages. An August average says little about November for a walking tour, so compare with the same time last year. One-off events, such as a storm or a festival, should be noted and not treated as the new normal.

## Questions

Type: short
Q: Last week had 108 guests. What is the naive forecast for next week?
A: 108
Choices: 104 ; 100 ; 82
Why: The naive method repeats the most recent value.

Type: short
Q: What is the 3-week average of 104, 100 and 108?
A: 104
Choices: 108 ; 312 ; 100
Why: The three add to 312, and 312 divided by 3 is 104.

Type: short
Q: The forecast was 86 and 96 guests came. What is the absolute error?
A: 10
Also: ten
Choices: 182 ; 86 ; 96
Why: Take the difference and ignore its sign.

Type: short
Q: Errors are 10, 4, 12, 4 and 8. What is the MAE?
A: 7.6
Choices: 38 ; 12 ; 8
Why: The errors total 38, and 38 divided by 5 is 7.6.

Type: short
Q: Which forecast fits a business with a strong summer peak, predicting July?
A: Seasonal naive, using last July
Also: seasonal naive ; last July
Choices: The value from last November ; The average of January to March ; Zero
Why: Comparing like with like keeps the season in the forecast.

Type: short
Q: How should you present a forecast?
A: With its typical error
Also: with an error range ; with the MAE
Choices: As a single certain number ; With as many decimals as possible ; Without saying which method was used
Why: The reader needs to know how much to rely on it when planning.

Type: explain
Q: Guests are climbing steadily week after week. Why would a long moving average tend to forecast too low?
Model: It averages in older, smaller weeks, so it trails behind the rise. A shorter window or a method that includes the trend would sit closer to the latest level.
Why: Smoothing removes noise but also delays the response to real change.
