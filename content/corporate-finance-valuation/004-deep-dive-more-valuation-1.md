---
id: deep-dive-more-valuation-1
title: Leverage, beta and the traps in IRR and payback
unit: deep-dive-more-valuation
visuals: cmap:Capital structure ; Modigliani-Miller ; Beta ; CAPM ; IRR ; Payback period | links
sources: Bankruptcy of Lehman Brothers, Wikipedia => https://en.wikipedia.org/wiki/Bankruptcy_of_Lehman_Brothers ;; Capital structure, Wikipedia => https://en.wikipedia.org/wiki/Capital_structure ;; Internal rate of return, Wikipedia => https://en.wikipedia.org/wiki/Internal_rate_of_return ;; Beta (finance), Wikipedia => https://en.wikipedia.org/wiki/Beta_(finance)
---

## Why it matters

In this lesson: capital structure, the Modigliani-Miller theorem, beta, the CAPM, the internal rate of return and the payback period.

How much a company borrows decides how hard it falls in a bad year. And the shortcuts managers use to judge projects, a single percentage or a payback date, can point them the wrong way. Knowing the limits of each tool keeps you from trusting the wrong number.

## The basic idea

A company's **capital structure** is its mix of debt and equity. Debt is cheaper than equity, partly because interest is tax-deductible, but every extra dollar of debt raises the risk of financial distress. The **Modigliani-Miller theorem** says that, in a perfect market with no taxes or bankruptcy costs, the mix would not change the firm's total value. In the real world, taxes and distress costs are exactly why the mix matters.

Equity investors expect to be paid for risk they cannot diversify away. **Beta** measures that market risk: 1.0 moves with the market, 1.3 moves 30% more, 0.6 moves 40% less. The **CAPM** turns beta into a required return: risk-free rate + beta × market risk premium.

## How it works

Projects are often screened with the **internal rate of return (IRR)**, the rate that makes NPV zero, and compared with a hurdle rate. But IRR can break down. If cash flows change sign more than once, there can be more than one IRR. A project that costs $100, returns $230 next year and then needs $132 for cleanup the year after has two IRRs, 10% and 20%, so "the IRR" means nothing. The **payback period**, the time to earn back the investment, ignores the time value of money and everything after payback, so it can reject long-lived, valuable projects.

Example: Lehman Brothers shows what leverage does. At the end of 2007, the investment bank had roughly US$31 of assets for every $1 of equity, a leverage ratio of about 30 to 1. At that level, a fall of just 1 ÷ 31, about 3.2%, in the value of its assets would wipe out its equity entirely. Lehman held large amounts of real estate and mortgage securities, and when US housing prices dropped, its losses quickly ate through that thin cushion. Lenders pulled back, and Lehman filed for bankruptcy on September 15, 2008.

## Watch out for

Beta is estimated from past prices, and it changes. A company's beta measured over two years of calm markets can look very different from one measured through a crisis, and it shifts when the company borrows more or changes its business. Treat any single beta as an estimate with a wide margin of error.

## Questions

Type: short
Q: Why is debt usually cheaper for a company than equity?
A: Interest is tax-deductible and lenders are paid first
Also: tax-deductible interest ; lenders take less risk
Choices: Debt never has to be repaid ; Lenders share in profits ; Debt has no effect on risk
Why: Lenders face less risk than shareholders, and the tax deduction lowers the cost further.

Type: short
Q: What does the Modigliani-Miller theorem say about capital structure in a perfect market?
A: It does not change firm value
Also: it is irrelevant ; no effect on value
Choices: More debt always adds value ; All-equity firms are worth most ; Value is maximized at 50% debt
Why: Without taxes or distress costs, value depends only on the firm's assets.

Type: short
Q: A stock has a beta of 0.6. If the market falls 10%, what move would you expect?
A: A fall of about 6%
Also: -6% ; down 6%
Choices: A fall of about 16% ; A rise of about 6% ; A fall of about 10%
Why: Beta of 0.6 means the stock tends to move 60% as much as the market.

Type: short
Q: Why can a project with cash flows of −$100, +$230 and −$132 have two IRRs?
A: Its cash flows change sign more than once
Also: the cash flows switch signs twice ; non-conventional cash flows
Choices: It has a negative NPV ; Its payback is too long ; Its beta is above 1
Why: Each sign change can create another rate where NPV equals zero.

Type: short
Q: Lehman Brothers had about $31 of assets per $1 of equity. About what fall in asset value would wipe out its equity?
A: About 3%
Also: 3.2% ; about 3.2%
Choices: About 30% ; About 10% ; About 50%
Why: Equity was about 1/31 of assets, roughly 3.2%.

Type: short
Q: Which weakness of the payback period can cause it to reject valuable long-lived projects?
A: It ignores cash flows after the payback date
Also: ignores later cash flows
Choices: It uses too high a discount rate ; It counts sunk costs ; It double-counts taxes
Why: A project with big cash flows in later years can look poor on payback alone.

Type: short
Q: The risk-free rate is 3%, beta is 1.3 and the market risk premium is 6%. What is the CAPM cost of equity?
A: 10.8%
Also: 10.8
Choices: 9.0% ; 7.8% ; 11.7%
Why: 3% + 1.3 × 6% = 10.8%.
