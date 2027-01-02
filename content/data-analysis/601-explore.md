---
id: explore
title: A whole analysis, start to finish
unit: work
visuals: cmap:Question ; Measure ; Data check ; Exploration ; Decision | links
builds_on: write-up
sources: What is EDA?, NIST/SEMATECH e-Handbook of Statistical Methods => https://itl.nist.gov/div898/handbook/eda/section1/eda11.htm ;; The Aqua Book, GOV.UK => https://www.gov.uk/guidance/the-aqua-book ;; Writing about statistics, Government Analysis Function => https://analysisfunction.civilservice.gov.uk/policy-store/writing-about-statistics/
---

## Why it matters

In this lesson: framing, measuring, checking, exploring, testing your answer and reporting it.

So far you have learned the tools one at a time. On a real job you have to choose which to use first, join them up and decide when you have enough to answer.

## The basic idea

Agree what decision is being made before you touch the data. Then move from question to measure to checks to exploration to answer, and be ready to go back a step when something looks odd.

## How it works

1. **Frame**: what will the person do differently depending on the answer?
2. **Measure**: pick the number that would settle it, and the level that counts as "yes".
3. **Check**: count rows, look for duplicates and gaps, and compare a total with another source.
4. **Explore**: plot it, sort it and read the odd rows. This is often called exploratory data analysis.
5. **Challenge**: look for what would prove you wrong.
6. **Report**: answer, evidence, limits, next step.

Example: The owner asks, "Should we add a second Saturday Waterfront walk?" All figures are invented. A walk holds 12, costs 80 dollars in guide pay and sells at 20 a guest, so a new walk needs 4 guests to cover the guide. Over 10 summer Saturdays the counts were 12, 12, 9, 12, 12, 12, 7, 12, 12 and 10, for 110 guests, 92% of the seats. Seven Saturdays were full. That sounds like a clear yes.

Now challenge it. A full walk shows demand of at least 12, not how much more. The waiting list holds 23 people across those 7 full days, about 3 each, which is below the 4 needed. The list may also miss people who saw "sold out" and left.

You can't say yes or no yet, so say this: "Demand is probably higher than our seats, but we can't show a second walk would pay. Offer one on 3 Saturdays in July, keep it if it averages at least 4 new guests, and check that the first walk isn't simply splitting in two."

Keep notes as you go: what you checked, what you changed and what surprised you. Here one note matters a lot. The counts of 9, 7 and 10 deserve a look, because rain, a late start or a cancelled coach booking could explain them, and each would change what you recommend.

## Watch out for

It is easy to stop at the first number that supports what the owner hoped. Write down what would change your mind before you look.

Don't explore forever either. When more work would not change the decision, stop and report.

## Questions

Type: short
Q: What should you settle before opening the data?
A: What decision the answer will change
Also: the decision ; the question
Choices: Which chart colours to use ; Which software is newest ; How long the report will be
Why: The decision tells you which measure and how much precision you need.

Type: short
Q: A walk costs 80 in guide pay and tickets are 20. How many guests cover the guide?
A: 4
Also: four
Choices: 60 ; 12 ; 8
Why: 80 divided by 20 is 4.

Type: short
Q: Ten walks with 12 seats each carried 110 guests. What share of seats was filled?
A: 92%
Also: 92 percent ; about 92%
Choices: 110% ; 70% ; 85%
Why: 110 divided by 120 is about 0.92.

Type: short
Q: A walk with 12 seats sold out. What do you know about demand?
A: It was at least 12
Also: at least 12
Choices: It was exactly 12 ; It was under 12 ; It was 24
Why: A full walk hides everyone who could not book.

Type: short
Q: 23 people were on the waiting list over 7 full Saturdays. About how many is that per day?
A: 3
Also: about 3 ; 3.3
Choices: 23 ; 7 ; 12
Why: 23 divided by 7 is a little over 3.

Type: order
Q: Put these steps of an analysis in order.
Items: Frame the decision ; Choose the measure ; Check the data ; Explore ; Report
Why: Each step depends on the one before, though you may loop back.

Type: explain
Q: Seven of ten walks sold out. Why is that not enough to recommend a second weekly walk?
Model: Selling out shows demand reached the limit but not how many extra people would book a second time slot. The waiting list suggests about 3, below the 4 needed, so a short trial would settle it more safely.
Why: Good analysis separates what the data shows from what it only hints at.
