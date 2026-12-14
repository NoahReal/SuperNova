---
id: margin-of-error
title: Margins of error and confidence intervals
unit: inference
visuals: photo:Margin of error | cmap:Sampling error ; Margin of error ; Confidence interval ; Sample size ; 19 times out of 20
photo_from: pre-course-statistics-probabilit/core-ideas-ii-3
builds_on: sampling
---

## Why it matters

Every Canadian poll ends with a phrase like 'accurate within 3 percentage points, 19 times out of 20'. Understanding it tells you when a lead is real and when it is noise.

## The basic idea

Even a perfect random sample will not match the population exactly; the difference due to chance is sampling error. The margin of error estimates how big that error is likely to be.

A 95 percent confidence interval is the result plus or minus the margin of error. 'Nineteen times out of twenty' means that if you repeated the poll many times, about 95 percent of such intervals would contain the true value.

## How it works

The margin shrinks with the square root of the sample size: to halve it, you need four times as many people. A sample of about 1,000 gives roughly ±3 points; 4,000 gives about ±1.5. This is why national polls rarely go much beyond a few thousand people.

Population size barely matters once the population is much larger than the sample: 1,000 people describe Prince Edward Island or all of Canada about equally well.

## A closer look

If a poll shows Party A at 34 percent and Party B at 31 percent with a ±3 point margin, the race is a statistical tie: the true values could easily be reversed. The margin also only covers random sampling error, not bias from who answered or how questions were worded, which is often larger.

## Watch out for

The margin of error for a subgroup, like voters under 30, is much larger than for the whole poll, because the subgroup sample is smaller.
## Questions

Type: short
Q: A poll of 1,000 has a margin of error of about 3 points. Roughly how many people would halve it?
A: About 4,000.
Also: 4,000 ; 4000 ; about 4,000
Why: Margin shrinks with the square root of sample size.

Type: short
Q: Party A polls 40 percent and Party B 38 percent, margin of error ±3. Is A clearly ahead?
A: No; the difference is within the margin of error, so it is a statistical tie.
Also: no
Why: Intervals overlap.

Type: recall
Q: What does "accurate within 3 points, 19 times out of 20" mean?
A: About 95 percent of polls done this way would be within 3 points of the true value.
Why: A 95 percent confidence interval.

Type: short
Q: Does the margin of error account for biased questions?
A: No; it only covers random sampling error.
Also: no
Why: Bias needs separate scrutiny.

Type: explain
Q: In two to four sentences of your own, explain margins of error and confidence intervals, with one specific example.
Model: Even a perfect random sample will not match the population exactly; the difference due to chance is sampling error. The margin of error estimates how big that error is likely to be.
