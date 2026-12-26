---
id: extra-depth-ii-1
title: Building a WACC, and why the tax shield favours debt
unit: extra-depth-ii
visuals: cmap:NPV ; IRR ; Payback ; WACC ; CAPM ; Beta ; Cost of debt ; Tax shield | links
sources: Weighted average cost of capital, Wikipedia => https://en.wikipedia.org/wiki/Weighted_average_cost_of_capital ;; Tax shield, Wikipedia => https://en.wikipedia.org/wiki/Tax_shield ;; Corporation tax rates, Canada Revenue Agency => https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/corporations/corporation-tax-rates.html ;; Capital asset pricing model, Wikipedia => https://en.wikipedia.org/wiki/Capital_asset_pricing_model
---

## Why it matters

In this lesson: NPV, IRR and payback, WACC, CAPM and beta, the cost of debt and the interest tax shield.

The discount rate is the single most powerful number in a valuation. Change it by one percentage point and a project can flip from worth doing to worth killing. This lesson shows how finance teams actually build that rate, step by step.

## The basic idea

Projects are judged with **NPV** (accept if positive), **IRR** (accept if it beats the required return) and sometimes **payback** (how fast the money comes back, ignoring time value). All of them need a required return, and for most companies that is the **weighted average cost of capital (WACC)**:

WACC = (equity share × cost of equity) + (debt share × cost of debt × (1 − tax rate)).

Debt is cheaper than equity for two reasons. Lenders are paid before shareholders, so they take less risk and accept a lower return. And interest is deductible from taxable income, which creates an **interest tax shield**: every dollar of interest saves the company its tax rate in tax.

## How it works

The cost of equity usually comes from the **CAPM**: risk-free rate + **beta** × market risk premium. The risk-free rate is typically a long-term government bond yield. Beta, estimated from past share prices, measures how much the stock moves with the market.

Example: An Ontario manufacturer is funded with $600 million of equity and $400 million of debt, so 60% equity and 40% debt. In Ontario, a large company's combined general corporate tax rate is 26.5%: 15% federal plus 11.5% provincial. Its bonds yield 5%, so the after-tax cost of debt is 5% × (1 − 0.265), about 3.68%. Government bonds yield 3.5%, the stock's beta is 1.1 and the market risk premium is 5.5%, so the cost of equity is 3.5% + 1.1 × 5.5% = 9.55%. WACC = 0.6 × 9.55% + 0.4 × 3.68%, about 7.2%. The tax shield is worth $400 million × 5% × 26.5%, or $5.3 million a year. If the debt is kept in place forever, the present value of that shield is the tax rate × debt, about $106 million.

## Watch out for

Use market values, not book values, for the weights, and never discount a project at the cost of debt alone because "that's what the loan costs". The project's risk is borne by shareholders too, so it must clear the blended rate. A project funded by a 5% loan that returns 6% still destroys value if the WACC is 7.2%.

## Questions

Type: short
Q: Why is debt cheaper than equity for most companies?
A: Lenders are paid first and interest is tax-deductible
Also: lower risk for lenders and the tax shield
Choices: Debt never needs to be repaid ; Shareholders accept lower returns ; Debt has no effect on risk
Why: Priority in repayment lowers lenders' required return, and the tax deduction lowers it further.

Type: short
Q: What is the combined general corporate tax rate for a large company in Ontario?
A: 26.5%
Also: 26.5
Choices: 15% ; 11.5% ; 33%
Why: It is 15% federal plus 11.5% provincial.

Type: short
Q: Bonds yield 5% and the tax rate is 26.5%. What is the after-tax cost of debt, to two decimals?
A: About 3.68%
Also: 3.68 ; 3.675%
Choices: 5.00% ; 1.33% ; 6.33%
Why: 5% × (1 − 0.265) is about 3.675%.

Type: short
Q: The risk-free rate is 3.5%, beta is 1.1 and the market risk premium is 5.5%. What is the cost of equity?
A: 9.55%
Also: 9.55
Choices: 10.1% ; 9.0% ; 6.05%
Why: 3.5% + 1.1 × 5.5% = 9.55%.

Type: short
Q: A company pays $20 million of interest a year at a 26.5% tax rate. How much tax does the interest save?
A: $5.3 million
Also: 5.3 million ; $5.3M
Choices: $20 million ; $2.65 million ; $14.7 million
Why: The tax shield is interest × tax rate: 20 × 0.265.

Type: short
Q: Which weights should be used in a WACC calculation?
A: Market values of debt and equity
Also: market values ; market value weights
Choices: Book values from the balance sheet ; Equal weights ; Last year's revenue split
Why: Investors' required returns relate to what their claims are worth today.

Type: explain
Q: Why shouldn't a company discount a project at its 5% borrowing rate just because a loan pays for it?
Model: The loan is backed by the whole company, and taking on debt makes the shares riskier, so shareholders demand more. The true cost of funding includes that equity cost, which the WACC captures. A project earning 6% looks fine against a 5% loan but destroys value if the blended cost of capital is 7.2%.
Why: Projects must clear the firm's overall cost of capital, not just one source of funds.
