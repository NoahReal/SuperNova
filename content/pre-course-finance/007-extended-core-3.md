---
id: extended-core-3
title: Sharpe ratio, CAPM, WACC, leverage and payouts
unit: extended-core
visuals: cmap:Sharpe ratio ; CAPM ; WACC ; Capital structure ; Leverage ; Dividends ; Share buyback | links
builds_on: extended-core-2
sources: Sharpe ratio, Wikipedia => https://en.wikipedia.org/wiki/Sharpe_ratio ;; Weighted average cost of capital, Wikipedia => https://en.wikipedia.org/wiki/Weighted_average_cost_of_capital ;; Modigliani-Miller theorem, Wikipedia => https://en.wikipedia.org/wiki/Modigliani%E2%80%93Miller_theorem ;; Apple's $110 Billion Stock Buyback Plan Is Largest in US History, BNN Bloomberg => https://bnnbloomberg.ca/apple-s-110-billion-stock-buyback-plan-is-largest-in-us-history-1.2068329
---

## Why it matters

In this lesson: the Sharpe ratio, CAPM, WACC, capital structure, leverage, dividends and share buybacks.

These ideas connect an investor's question (was that return worth the risk?) to a company's questions (what does our money cost, how much should we borrow, and what do we do with spare cash?). Analysts use them every day to judge funds and value firms.

## The basic idea

The **Sharpe ratio** measures return per unit of risk: (portfolio return - risk-free rate) / standard deviation. A higher ratio means more reward for each unit of volatility, so it lets you compare a calm fund with a wild one fairly.

**CAPM** prices the risk that cannot be diversified: expected return = risk-free rate + beta x market risk premium. Companies use it to estimate their **cost of equity**.

A firm's **capital structure** is its mix of debt and equity. The **WACC** blends their costs: WACC = (E/V) x r_e + (D/V) x r_d x (1 - t), where E and D are the market values of equity and debt, V = E + D and t is the tax rate.

**Leverage** means using debt. It magnifies results: good years look better for shareholders and bad years look worse. Some debt lowers WACC because debt is cheaper and interest is tax-deductible, but too much raises the risk of financial distress, so both debt and equity become more expensive. Franco Modigliani and Merton Miller showed that, in a world without taxes or bankruptcy costs, capital structure would not change a firm's value at all; real-world taxes and distress costs are what make it matter.

Spare cash can go back to shareholders as **dividends** (cash paid per share) or **share buybacks** (the firm purchases its own shares, so each remaining share owns a bigger slice). In May 2024 Apple announced a $110 billion buyback plan, reported as the largest in US history.

## How it works

Example: A company is financed 60% by equity and 40% by debt. The risk-free rate is 3%, its beta is 1.2 and the market risk premium is 5%, so CAPM gives r_e = 3% + 1.2 x 5% = 9%. It borrows at 5% and pays 26.5% tax, so after-tax debt costs 5% x 0.735 = 3.675%. WACC = 0.6 x 9% + 0.4 x 3.675% = 5.4% + 1.47% = 6.87%. Projects must earn more than about 6.9% to add value.

For the Sharpe ratio: a fund earning 10% with a 14% standard deviation, when treasury bills pay 3%, scores (10 - 3) / 14 = 0.5.

## Watch out for

Use market values, not book values, for the WACC weights, and use the after-tax cost of debt. Another common slip is treating leverage as free money: more debt lowers WACC only up to a point, after which distress costs win.

## Questions

Type: short
Q: A fund returned 12% with a standard deviation of 20%, and the risk-free rate was 2%. What is its Sharpe ratio?
A: 0.5
Also: .5 ; 0.50
Choices: 0.6 ; 0.4 ; 5.0
Why: (12 - 2) / 20 = 0.5.

Type: short
Q: In a WACC calculation, why is the cost of debt multiplied by (1 - t)?
A: Interest is tax-deductible
Also: the interest tax shield ; interest lowers taxes
Choices: Debt is repaid before equity ; Lenders pay the firm's taxes ; Debt has no risk
Why: Each dollar of interest reduces taxable income, cutting the real cost of borrowing.

Type: short
Q: Equity is 70% of a firm's value at a cost of 10%; debt is 30% at an after-tax cost of 4%. What is the WACC?
A: 8.2%
Also: 8.2 ; 0.082
Choices: 7.0% ; 14.0% ; 9.4%
Why: 0.7 x 10% + 0.3 x 4% = 7% + 1.2% = 8.2%.

Type: short
Q: What does financial leverage do to shareholders' returns?
A: Magnifies both gains and losses
Also: amplifies them ; makes them more volatile
Choices: Reduces both gains and losses ; Guarantees higher returns ; Has no effect on returns
Why: Lenders get a fixed payment, so all the variation in results lands on the smaller equity base.

Type: short
Q: How does a share buyback return cash to shareholders?
A: The company purchases its own shares, so each remaining share owns more of the firm
Also: the company repurchases shares
Choices: It pays a fixed cash amount per share ; It issues new shares to existing owners ; It converts shares into bonds
Why: Fewer shares outstanding means a bigger slice of future earnings for those who stay.

Type: short
Q: In Modigliani and Miller's world with no taxes and no bankruptcy costs, how does capital structure affect firm value?
A: It has no effect
Also: none ; it doesn't matter
Choices: More debt always increases value ; More equity always increases value ; Value is highest at 50% debt
Why: Without taxes or distress costs, splitting the same cash flows differently cannot change their total value.

Type: explain
Q: Why doesn't a company simply finance itself entirely with debt if debt is cheaper than equity?
Model: As debt rises, the chance of financial distress or bankruptcy rises too. Lenders and shareholders then demand higher returns, so beyond some point the extra risk outweighs the tax benefit and WACC goes back up.
Why: The best capital structure balances tax savings against distress costs.
