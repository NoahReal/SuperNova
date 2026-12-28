---
id: extra-practice-1
title: Practice with compounding frequency, annuities and NPV
unit: extra-practice
visuals: photo:Risk | links
sources: Time value of money, Wikipedia => https://en.wikipedia.org/wiki/Time_value_of_money ;; Annual percentage yield, Wikipedia => https://en.wikipedia.org/wiki/Annual_percentage_yield ;; Annuity, Wikipedia => https://en.wikipedia.org/wiki/Annuity_(finance_theory) ;; Interest Act, section 6, Justice Laws Website => https://laws-lois.justice.gc.ca/eng/acts/i-15/section-6.html
---

## Why it matters

In this lesson: the time value of money, compounding frequency, present and future value of annuities, the NPV rule, and matching the discount rate to risk.

Advanced time value questions rarely test a new idea. They test whether you can line up rates, periods and timing correctly when the problem has monthly payments, odd compounding or uneven cash flows. That is also where most real money decisions, like mortgages and retirement savings, get tricky.

## The basic idea

Every time value problem has the same parts: an amount, a rate, a number of periods and a direction (forward or back). The rule that prevents most errors: **the rate and the period must match**. Monthly payments need a monthly rate and a count of months.

When compounding happens more than once a year, the **effective annual rate** is (1 + APR/m)^m - 1. In the limit of continuous compounding it becomes e^APR - 1, so 5% continuous is 5.13% effective.

A stream of equal payments is an **annuity**. Its future value is C x [(1 + r)^n - 1] / r; its present value is C x [1 - (1 + r)^-n] / r. These replace dozens of separate discounting steps.

The **NPV rule** stays the same however messy the cash flows: discount every cash flow at a rate that reflects its risk, add them up, subtract the cost, and accept if the result is positive. Riskier projects get higher discount rates.

## How it works

Example: You save $200 a month in a TFSA earning 6% a year compounded monthly. The monthly rate is 0.5%. Over 40 years (480 months), FV = 200 x [(1.005)^480 - 1] / 0.005 = about $398,300. You contributed only 200 x 480 = $96,000; the rest is compounding. Start 10 years later and save for 30 years instead, and you end with about $200,900, roughly half, even though you put in 75% as much.

Canadian mortgages add a twist. Fixed-rate mortgages in Canada are conventionally quoted with semi-annual compounding, consistent with the Interest Act's requirement that the rate be stated yearly or half-yearly, not in advance. At 5% quoted, the effective monthly rate is (1.025)^(1/6) - 1 = 0.4124%, not 5% / 12 = 0.4167%. On a $400,000 mortgage over 25 years, that makes the payment about $2,326 a month rather than $2,338.

## Watch out for

Check when the first payment happens. The annuity formulas assume payments at the end of each period. If payments come at the start (an **annuity due**, like rent), multiply the answer by (1 + r).

## Questions

Type: short
Q: What is the effective annual rate of 12% APR compounded quarterly?
A: About 12.55%
Also: 12.55% ; 12.55
Choices: 12% ; 12.68% ; 3%
Why: (1 + 0.12/4)^4 - 1 = 1.03^4 - 1 = 0.1255.

Type: short
Q: What is the future value of $1,000 after one year at 5% compounded continuously?
A: About $1,051.27
Also: 1051.27 ; $1,051
Choices: $1,050.00 ; $1,051.16 ; $1,025.00
Why: 1,000 x e^0.05 = 1,051.27, slightly more than with monthly compounding.

Type: short
Q: What is the present value of $1,000 a year for 5 years at 6%, paid at the end of each year?
A: About $4,212
Also: 4212 ; $4,212.36
Choices: About $5,000 ; About $4,465 ; About $3,736
Why: 1,000 x [1 - 1.06^-5] / 0.06 = 4,212.36.

Type: short
Q: The same 5 payments of $1,000 at 6% are paid at the start of each year instead. What is their present value?
A: About $4,465
Also: 4465 ; $4,465.11
Choices: About $4,212 ; About $3,974 ; About $5,300
Why: An annuity due is worth the ordinary annuity times 1.06: 4,212.36 x 1.06.

Type: short
Q: You pay a monthly amount on a loan quoted at 9% APR. Which rate do you use per period?
A: 0.75% per month
Also: 0.75% ; 0.0075
Choices: 9% per month ; 9.38% per month ; 0.09% per month
Why: Match the rate to the period: 9% / 12 = 0.75%.

Type: short
Q: Two projects have identical cash flows, but one is much riskier. How should the riskier one's NPV compare?
A: Lower, because it is discounted at a higher rate
Also: lower ; smaller
Choices: Higher, because risk brings higher returns ; The same, because the cash flows match ; Undefined until the IRR is known
Why: The same cash discounted at a higher rate has a lower present value.

Type: explain
Q: Why does starting to save ten years earlier make such a large difference to a retirement balance, even if the extra contributions are modest?
Model: Money contributed early compounds for the longest time, and growth is exponential, so the earliest dollars end up multiplied the most. The extra decade adds a full round of growth on everything already saved, not just the extra deposits.
Why: In the TFSA example, 25% more contributions almost doubled the final balance.
