---
id: core-ideas-iii-2
title: The standard normal, binomial counts and Student's t
unit: core-ideas-iii
visuals: photo:Normal distribution | links
builds_on: core-ideas-iii-1
photo_from: pre-course-statistics-probabilit/core-ideas-iii-2
sources: Student's t-distribution, Wikipedia => https://en.wikipedia.org/wiki/Student%27s_t-distribution ;; William Sealy Gosset, Wikipedia => https://en.wikipedia.org/wiki/William_Sealy_Gosset ;; Binomial distribution, Wikipedia => https://en.wikipedia.org/wiki/Binomial_distribution ;; Stratified sampling, Wikipedia => https://en.wikipedia.org/wiki/Stratified_sampling
---

## Why it matters

In this lesson: the standard normal, probability rules, the binomial distribution, expected value, sampling methods, confidence levels, the t distribution and the one-sample test.

These tools turn raw data into probabilities and decisions. You will use them on statistics exams, and they sit behind quality checks in breweries, factories and labs.

## The basic idea

The **standard normal** distribution has mean 0 and standard deviation 1; any normal value converts to it with a z-score. The **addition rule** for "or" is P(A or B) = P(A) + P(B) − P(A and B), which avoids double counting.

A **binomial** setting has a fixed number of trials, two outcomes each time, the same probability of success and independent trials. The chance of exactly k successes in n trials is C(n, k) × p^k × (1 − p)^(n − k). For a player who makes 70 percent of free throws, the chance of exactly 4 out of 5 is 5 × 0.7⁴ × 0.3 ≈ 0.36. Its expected value is n × p, here 3.5 makes. In general, the **expected value** of a discrete variable is the sum of each value times its probability.

**Stratified sampling** divides the population into groups, such as provinces, and samples from each so every group is represented. A higher **confidence level** widens an interval: more certainty costs precision.

When the population standard deviation is unknown, you estimate it with s and use the **t distribution** instead of z. It looks like the normal curve but with heavier tails, which allow for the extra uncertainty; as the sample grows, it approaches the normal. A **one-sample t test** checks whether a mean differs from a claimed value: t = (x̄ − μ₀) ÷ (s ÷ √n).

## How it works

Example: William Sealy Gosset was a chemist at the Guinness brewery in Dublin who tested barley and hops using very small samples. He found the normal curve gave wrong answers when n was small and σ had to be estimated. In 1908 he published the fix, but Guinness did not let staff publish under their own names, so he signed the paper "Student." That is why it is still called Student's t. To see it at work, suppose 9 batches have a mean of 4.6 percent alcohol with s = 0.3, and the label claims 4.4. Then t = (4.6 − 4.4) ÷ (0.3 ÷ √9) = 0.2 ÷ 0.1 = 2.0, with 8 degrees of freedom. The critical value at α = 0.05 (two-sided) is about 2.31, so the difference is not significant.

## Watch out for

With small samples, using z instead of t makes intervals too narrow and tests too eager to reject. Use t whenever you estimate σ from the sample; with a large n, the two give nearly the same answer.

## Questions

Type: short
Q: What are the mean and standard deviation of the standard normal distribution?
A: Mean 0 and standard deviation 1
Also: 0 and 1
Choices: Mean 1 and SD 0 ; Mean 100 and SD 15 ; Mean 0 and SD 10
Why: Z-scores convert any normal distribution to this one.

Type: short
Q: Which is NOT a condition for a binomial setting?
A: The data must be normally distributed
Also: normal data
Choices: A fixed number of trials ; The same probability of success each trial ; Independent trials
Why: Binomial counts need fixed n, two outcomes, constant p and independence, not normality.

Type: short
Q: A 70 percent shooter takes 5 free throws. What is the expected number of makes?
A: 3.5
Choices: 5 ; 0.7 ; 4
Why: Expected value of a binomial is n × p = 5 × 0.7.

Type: short
Q: What does a higher confidence level do to a confidence interval?
A: It makes it wider
Also: widens it ; wider
Choices: It makes it narrower ; It moves its centre ; It has no effect
Why: Being more confident requires a bigger margin.

Type: short
Q: Under what name did William Gosset publish the t distribution?
A: Student
Choices: Guinness ; Fisher ; Pearson
Why: His employer, the Guinness brewery, did not allow staff to publish under their names.

Type: short
Q: Nine batches have mean 4.6, s = 0.3, and the claim is 4.4. What is the t statistic?
A: 2.0
Also: 2 ; t = 2
Choices: 0.67 ; 6.0 ; 0.2
Why: t = 0.2 ÷ (0.3 ÷ 3) = 0.2 ÷ 0.1 = 2.0.

Type: explain
Q: Why does the t distribution have heavier tails than the standard normal?
Model: When σ is unknown, you estimate it with the sample standard deviation s, which itself varies from sample to sample. That adds uncertainty, so extreme t values are more likely than extreme z values. With more data, s becomes a better estimate and the t distribution approaches the normal.
Why: The heavier tails are the price of not knowing the population spread.
