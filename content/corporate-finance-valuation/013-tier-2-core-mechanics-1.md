---
id: tier-2-core-mechanics-1
title: NPV, WACC, CAPM and the perpetuity formula
unit: tier-2-core-mechanics
visuals: photo:Perpetuity | links
photo_from: pre-course-finance/tier-2-core-mechanics-1
sources: Consol (bond), Wikipedia => https://en.wikipedia.org/wiki/Consol_(bond) ;; Perpetuity, Wikipedia => https://en.wikipedia.org/wiki/Perpetuity ;; Systematic risk, Wikipedia => https://en.wikipedia.org/wiki/Systematic_risk ;; Net present value, Wikipedia => https://en.wikipedia.org/wiki/Net_present_value
---

## Why it matters

In this lesson: the NPV rule, IRR, WACC, diversification and systematic risk, the CAPM and the perpetuity.

These are the working tools of a corporate finance analyst. Together they answer one practical question: what return should this investment earn, and does it beat that?

## The basic idea

A firm should accept a project when its **net present value (NPV)** is positive: the discounted value of the cash it brings in exceeds what it costs today. The **internal rate of return (IRR)** is the discount rate that sets NPV to zero; a project whose IRR beats the required return usually has a positive NPV.

The required return for an average project is the **WACC**, the blended cost of debt and equity. Because interest is tax-deductible, debt costs less after tax than its interest rate suggests.

The cost of equity depends on risk, but only one kind. **Diversification** removes firm-specific, or **unsystematic**, risk: one company's lawsuit or failed product is offset by others in a portfolio. It cannot remove **systematic** risk, such as recessions and interest-rate swings, that hits almost everything at once. Since investors can diversify away the first kind for free, the market pays them only for bearing the second. The **CAPM** captures this: expected return = risk-free rate + beta × market risk premium, where beta measures systematic risk.

## How it works

Many valuations rely on one neat shortcut, the **perpetuity**: a cash flow that continues forever. Its present value is simply cash flow ÷ discount rate. If it grows at a steady rate g, it becomes cash flow ÷ (r − g).

Example: Britain issued real perpetual bonds, called consols, and some dated back to the 1750s. One famous issue, the 3.5% War Loan, paid £3.50 a year on each £100 of face value with no maturity date. At a 2% market yield, the perpetuity formula values that payment at £3.50 ÷ 0.02 = £175. At a 4% yield it is worth £3.50 ÷ 0.04 = £87.50. Because there is no repayment date, the price swings sharply with interest rates. When rates were very low, the UK Treasury chose to repay these bonds, and in 2015 it redeemed the last of its perpetual debt, including the War Loan and the remaining consols.

## Watch out for

The perpetuity formula is very sensitive to the rate. Halving the rate from 4% to 2% doubles the value. In growing-perpetuity form, the growth rate must stay below the discount rate, or the formula breaks down. Always ask whether "forever" and "constant growth" are reasonable assumptions for the asset you are valuing.

## Questions

Type: short
Q: When should a firm accept a project under the NPV rule?
A: When NPV is positive
Also: positive NPV ; NPV above zero
Choices: When NPV is negative ; When IRR equals zero ; When payback is under one year
Why: Positive NPV means the project earns more than its cost of capital.

Type: short
Q: What type of risk does diversification remove?
A: Firm-specific risk
Also: unsystematic risk ; company-specific risk ; idiosyncratic risk
Choices: Systematic risk ; Market risk ; Interest-rate risk
Why: One firm's bad news is offset by others; market-wide shocks remain.

Type: short
Q: Why does the market reward only systematic risk?
A: Investors can diversify away firm-specific risk for free
Also: unsystematic risk can be diversified away
Choices: Systematic risk is smaller ; Regulators ban firm-specific risk ; Firm-specific risk always pays off
Why: No one pays you to take a risk you could easily eliminate.

Type: short
Q: What is the present value of £3.50 a year forever at a 2% discount rate?
A: £175
Also: 175
Choices: £70 ; £350 ; £87.50
Why: Perpetuity value is cash flow ÷ rate: 3.50 ÷ 0.02.

Type: short
Q: In what year did the UK redeem the last of its perpetual consols and War Loan?
A: 2015
Choices: 1945 ; 1999 ; 2008
Why: With rates low, the Treasury repaid the old perpetual debt.

Type: short
Q: The risk-free rate is 3%, beta is 0.8 and the market risk premium is 6%. What does CAPM predict?
A: 7.8%
Also: 7.8
Choices: 9.0% ; 4.8% ; 8.4%
Why: 3% + 0.8 × 6% = 7.8%.

Type: explain
Q: Why does a perpetual bond's price swing more with interest rates than a two-year bond's?
Model: A perpetual bond's value comes entirely from payments stretching forever, and every one of them is discounted at the new rate. A two-year bond repays its face value soon, so a rate change affects only a couple of payments. The longer the stream of payments, the more a change in the discount rate moves the price.
Why: Longer cash flows are more sensitive to discount-rate changes.
