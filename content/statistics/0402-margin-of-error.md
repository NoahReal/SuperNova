---
id: margin-of-error
title: Margins of error and confidence intervals
unit: inference
visuals: photo:Margin of error | cmap:Sampling error ; Margin of error ; Confidence interval ; Sample size ; 19 times out of 20
photo_from: pre-course-statistics-probabilit/core-ideas-ii-3
builds_on: sampling
sources: Margin of error, Wikipedia => https://en.wikipedia.org/wiki/Margin_of_error ;; Confidence interval, Wikipedia => https://en.wikipedia.org/wiki/Confidence_interval ;; Sampling error, Wikipedia => https://en.wikipedia.org/wiki/Sampling_error
---

## Why it matters

In this lesson: sampling error, the margin of error, 95 percent confidence intervals, the square-root rule and subgroups.

Canadian polls usually end with a line like "accurate within 3 percentage points, 19 times out of 20". Knowing what that means tells you when a lead in a poll is real and when it is just noise, which is most of what election coverage is about.

## The basic idea

Even a perfect random sample will not match the population exactly. The gap that comes from chance alone is **sampling error**. The **margin of error** estimates how large that gap is likely to be.

A **95 percent confidence interval** is the poll's result plus or minus the margin of error. "Nineteen times out of twenty" is the 95 percent part: if you repeated the same poll many times, about 19 of every 20 intervals you built would contain the true value. It does not promise that this particular poll is right.

## How it works

For a percentage, the margin at 95 percent confidence is about 1.96 x the square root of p(1 - p) / n, where p is the share and n the sample size. It is largest when p is 50 percent, so pollsters quote that worst case.

The key fact is the square root. The margin shrinks with the square root of n, so to halve it you need four times as many people. A sample of 1,000 gives about plus or minus 3.1 points; 4,000 gives about 1.5. Going from 1,000 to 4,000 people roughly quadruples the cost to gain 1.5 points of precision, which is why national polls rarely go far past a few thousand.

Example: How many people do you need to poll Prince Edward Island, with fewer than 200,000 people, compared with all of Canada, with more than 41 million? Almost exactly the same number. With n = 1,000 and p = 0.5, the margin is 1.96 x the square root of (0.5 x 0.5 / 1,000) = 1.96 x 0.0158, about 3.1 points, for both. A small correction for PEI's smaller population trims the margin by less than 1 percent. What counts is the size of the sample, not the size of the population, as long as the population is much bigger than the sample.

So if a poll shows Party A at 34 percent and Party B at 31 percent with a margin of plus or minus 3, the race is a statistical tie: the true values could easily be the other way round.

## Watch out for

Two traps catch even reporters. First, the margin for a subgroup, such as voters under 30, is much larger, because that part of the sample might be only 250 people, giving about plus or minus 6 points. Second, the margin covers only random sampling error. It says nothing about bias from who answered or how questions were worded, which is often bigger.

## Questions

Type: short
Q: What does "19 times out of 20" mean in a poll report?
A: 95 percent confidence
Also: 95 percent ; 95% confidence level
Choices: The poll was repeated 20 times ; 19 of 20 people answered ; The margin is 19 percent
Why: About 95 percent of intervals built this way would contain the true value.

Type: short
Q: About what is the margin of error for a random sample of 1,000 people?
A: About plus or minus 3 points
Also: 3 percentage points ; 3.1 ; 3
Choices: About plus or minus 1 point ; About plus or minus 10 points ; About plus or minus 0.3 points
Why: 1.96 x the square root of (0.25 / 1,000) is about 0.031.

Type: short
Q: To cut a poll's margin of error in half, how much bigger must the sample be?
A: Four times bigger
Also: 4 times ; quadruple
Choices: Twice as big ; Eight times bigger ; Ten times bigger
Why: The margin shrinks with the square root of n, and the square root of 4 is 2.

Type: short
Q: A poll of 1,000 in PEI and a poll of 1,000 across Canada have margins that are how different?
A: Almost exactly the same
Also: the same ; about equal
Choices: Canada's is much larger ; PEI's is much larger ; Canada's is about 200 times smaller
Why: Sample size drives precision; population size barely matters if it is much bigger than the sample.

Type: short
Q: Party A has 34 percent and Party B 31 percent, with a margin of plus or minus 3. How should you describe the race?
A: A statistical tie
Also: too close to call ; a tie
Choices: A clear lead for Party A ; A landslide ; A clear lead for Party B
Why: The intervals overlap heavily, so the order could be reversed.

Type: short
Q: About what is the margin of error for a subgroup of 250 people within a poll?
A: About plus or minus 6 points
Also: 6 ; 6 percentage points
Choices: About plus or minus 3 points ; About plus or minus 1.5 points ; About plus or minus 12 points
Why: A quarter of the sample doubles the margin.

Type: explain
Q: A poll's margin of error is plus or minus 3 points, but the result missed by 8. How can both be true?
Model: The margin only measures random sampling error. If the sample was biased, for example because certain voters refused to answer or the wording nudged responses, the error can be far larger than the stated margin.
Why: Bias is not included in the margin of error.
