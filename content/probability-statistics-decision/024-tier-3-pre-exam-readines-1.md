---
id: tier-3-pre-exam-readines-1
title: Exam readiness: hypothesis tests, errors, sample size and base rates
unit: tier-3-pre-exam-readines
visuals: cmap:Hypothesis test ; Type I and II errors ; Sample size and error ; Base rate fallacy | links
photo_from: pre-course-statistics-probabilit/tier-3-pre-exam-readines-1
sources: Statistical hypothesis test, Wikipedia => https://en.wikipedia.org/wiki/Statistical_hypothesis_test ;; Sample size determination, Wikipedia => https://en.wikipedia.org/wiki/Sample_size_determination ;; Type I and type II errors, Wikipedia => https://en.wikipedia.org/wiki/Type_I_and_type_II_errors ;; Base rate fallacy, Wikipedia => https://en.wikipedia.org/wiki/Base_rate_fallacy
---

## Why it matters

In this lesson: the steps of a hypothesis test, Type I and Type II errors, sample size and margin of error, and the base rate fallacy.

Almost every statistics exam asks you to interpret a test, name an error, plan a sample size or untangle a base-rate question. These four skills also cover most of the statistical reasoning you need to read research critically.

## The basic idea

A **hypothesis test** follows the same steps every time. State the null hypothesis (no effect) and the alternative. Choose a significance level, usually α = 0.05. Compute a test statistic from the data and find the **p-value**, the chance of data this extreme if the null were true. If p < α, reject the null; otherwise, fail to reject it. Then state the conclusion in plain words about the context.

A **Type I error** rejects a true null, a false positive, with probability α. A **Type II error** fails to reject a false null, a false negative, with probability β. A Canadian criminal trial is a handy picture: the null is "innocent." Convicting an innocent person is a Type I error; acquitting a guilty one is Type II. The system sets a high bar, "beyond a reasonable doubt," because it treats Type I errors as worse.

**Sample size** controls the margin of error, which shrinks in proportion to 1 ÷ √n. To estimate a mean within a margin E, plan n = (z × σ ÷ E)², rounding up.

The **base rate fallacy** is ignoring how common something is. A positive test for a rare disease can still probably be false, because false positives from the many healthy people outnumber true positives from the few sick ones.

## How it works

Example: A polling firm wants a margin of error of 3 percentage points at 95 percent confidence for a yes-or-no question. With no prior estimate, it uses p = 0.5, which gives the largest standard deviation, √(0.5 × 0.5) = 0.5. Then n = (1.96 × 0.5 ÷ 0.03)² = (32.67)² ≈ 1,067.1, so it rounds up to 1,068 respondents. That is why so many national polls interview about 1,000 people. For a 2-point margin, n = (1.96 × 0.5 ÷ 0.02)² = 2,401, more than double, because the margin enters the formula squared.

## Watch out for

Never write "we accept the null hypothesis" or "the null is proven." A non-significant result means the data did not provide enough evidence against it. Also always round a sample size up, not to the nearest whole number; rounding down would miss the target margin.

## Questions

Type: short
Q: If the p-value is 0.03 and α = 0.05, what do you conclude?
A: Reject the null hypothesis
Also: reject the null ; reject H0
Choices: Accept the null hypothesis ; Fail to reject the null ; Prove the alternative is true
Why: p is below α, so the data are surprising enough under the null.

Type: short
Q: In a criminal trial where the null is "innocent," what is convicting an innocent person?
A: A Type I error
Also: Type I ; false positive
Choices: A Type II error ; Correct decision ; A sampling error
Why: Rejecting a true null is a Type I error.

Type: short
Q: What happens to the margin of error if the sample size is multiplied by 4?
A: It is cut in half
Also: halves ; it halves
Choices: It is cut to a quarter ; It doubles ; It stays the same
Why: The margin shrinks with 1 ÷ √n, and √4 = 2.

Type: short
Q: What sample size gives a 3-point margin of error at 95 percent confidence with p = 0.5?
A: 1,068
Also: 1068 ; about 1,068
Choices: 1,067 ; 400 ; 3,000
Why: (1.96 × 0.5 ÷ 0.03)² ≈ 1,067.1, which rounds up to 1,068.

Type: short
Q: What sample size gives a 2-point margin of error at 95 percent confidence with p = 0.5?
A: 2,401
Also: 2401
Choices: 1,601 ; 1,068 ; 4,802
Why: (1.96 × 0.5 ÷ 0.02)² = 49² = 2,401.

Type: short
Q: Why can a positive result for a rare disease still probably be false?
A: False positives from the many healthy people outnumber true positives
Also: low base rate ; few people have the disease
Choices: The test must be broken ; The sample was too small ; Positive results are always false
Why: A small error rate applied to a large healthy group creates many false alarms.

Type: order
Q: Put the steps of a hypothesis test in order.
Items: State the null and alternative hypotheses ; Choose the significance level ; Compute the test statistic and p-value ; Compare p with α and state a conclusion in context
Why: The hypotheses and α come first so the data cannot shape them.

Type: explain
Q: Why is "fail to reject the null" the correct wording instead of "accept the null"?
Model: A hypothesis test only measures evidence against the null. If the evidence is weak, the null might still be false, for example because the sample was too small to detect a real effect. Saying "fail to reject" admits that we have not proven the null, only that we could not rule it out.
Why: Absence of evidence is not evidence of absence.
