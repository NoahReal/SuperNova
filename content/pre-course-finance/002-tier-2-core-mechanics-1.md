---
id: tier-2-core-mechanics-1
title: NPV, IRR, WACC, CAPM and perpetuities
unit: tier-2-core-mechanics
visuals: photo:Perpetuity | links
sources: Net present value, Wikipedia => https://en.wikipedia.org/wiki/Net_present_value ;; Internal rate of return, Wikipedia => https://en.wikipedia.org/wiki/Internal_rate_of_return ;; Weighted average cost of capital, Wikipedia => https://en.wikipedia.org/wiki/Weighted_average_cost_of_capital ;; Capital asset pricing model, Wikipedia => https://en.wikipedia.org/wiki/Capital_asset_pricing_model
---

## Why it matters

In this lesson: the NPV rule, IRR, WACC, diversification, CAPM and the perpetuity formula.

These are the tools a company uses to decide whether to build a plant, buy a rival or launch a product. They also show up on nearly every corporate finance exam, often in the same question.

## The basic idea

**Net present value (NPV)** is the present value of a project's future cash flows minus what it costs today. If NPV is positive, the project earns more than investors require and adds value, so you accept it. If it is negative, it destroys value.

The rate you discount at is the firm's **cost of capital**, usually its **weighted average cost of capital (WACC)**: the cost of equity and the cost of debt, each weighted by how much of the firm's financing it makes up. Debt is counted after tax, at r_d x (1 - tax rate), because interest is tax-deductible.

The cost of equity often comes from the **capital asset pricing model (CAPM)**: expected return = risk-free rate + beta x (market return - risk-free rate). Only **beta**, a stock's sensitivity to the market, earns a premium. That is because **diversification** removes firm-specific risk such as one lawsuit or one failed product, but not market-wide risk such as a recession.

The **internal rate of return (IRR)** is the discount rate that makes NPV exactly zero. If IRR is above the cost of capital, NPV is positive.

## How it works

A **perpetuity** pays the same cash flow forever. Its present value is simply C / r, where the first payment arrives one period from now. If the cash flow grows at rate g, it becomes C / (r - g), which is the basis of many stock valuations.

Example: A firm can spend $10,000 today on a machine that saves $4,000 a year for 3 years. Its WACC is 8%. PV of savings = 4,000/1.08 + 4,000/1.08^2 + 4,000/1.08^3 = 3,703.70 + 3,429.36 + 3,175.33 = $10,308.39. NPV = 10,308.39 - 10,000 = $308.39, so accept. The IRR is about 9.7%, above 8%, which agrees. To get the 8% itself: with a risk-free rate of 3%, beta of 1.2 and market return of 7%, CAPM gives 3% + 1.2 x 4% = 7.8% for equity.

## Watch out for

IRR and NPV can disagree when you must pick one of two projects of very different size or timing. A $1,000 project with a 40% IRR can add less value than a $100,000 project with a 15% IRR. When they conflict, trust NPV, because it measures value in dollars.

## Questions

Type: short
Q: A project costs $50,000 and its future cash flows have a present value of $47,000. Should the firm accept it?
A: No, its NPV is negative
Also: no ; reject
Choices: Yes, because it still earns cash ; Yes, if its IRR is positive ; Only if the firm has spare cash
Why: NPV = 47,000 - 50,000 = -$3,000, so it earns less than investors require.

Type: short
Q: What is the internal rate of return of a project?
A: The discount rate that makes NPV zero
Also: rate where NPV equals zero
Choices: The firm's after-tax cost of debt ; The rate that maximizes NPV ; The average accounting return on the project
Why: At the IRR, the present value of the cash flows exactly equals the cost.

Type: short
Q: Why is the cost of debt multiplied by (1 - tax rate) in WACC?
A: Interest payments are tax-deductible
Also: interest is deductible ; the interest tax shield
Choices: Lenders pay tax on interest ; Debt is less risky than equity ; Governments subsidize corporate loans
Why: Each dollar of interest lowers taxable income, so debt's true cost is lower.

Type: short
Q: What kind of risk can diversification remove?
A: Firm-specific (unsystematic) risk
Also: unsystematic risk ; idiosyncratic risk ; specific risk
Choices: Market (systematic) risk ; Interest rate risk on all bonds ; Inflation risk
Why: Bad news at one firm is offset by good news at others, but a recession hits them all.

Type: short
Q: With a 2% risk-free rate, a beta of 1.5 and an expected market return of 8%, what does CAPM give as the expected return?
A: 11%
Also: 11 ; 0.11
Choices: 12% ; 9.5% ; 14%
Why: 2% + 1.5 x (8% - 2%) = 2% + 9% = 11%.

Type: short
Q: What is the present value of $500 a year forever, starting next year, at a 5% discount rate?
A: $10,000
Also: 10000 ; 10,000
Choices: $2,500 ; $25,000 ; $5,000
Why: A perpetuity is worth C / r = 500 / 0.05.
