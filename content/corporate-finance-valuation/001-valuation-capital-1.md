---
id: valuation-capital-1
title: NPV, IRR, payback and the inputs to a DCF
unit: valuation-capital
visuals: cmap:NPV rule ; IRR pitfalls ; Payback period ; WACC ; CAPM ; Beta ; Terminal value ; Free cash flow | links
sources: Net present value, Wikipedia => https://en.wikipedia.org/wiki/Net_present_value ;; Internal rate of return, Wikipedia => https://en.wikipedia.org/wiki/Internal_rate_of_return ;; Payback period, Wikipedia => https://en.wikipedia.org/wiki/Payback_period ;; Terminal value (finance), Wikipedia => https://en.wikipedia.org/wiki/Terminal_value_(finance)
---

## Why it matters

In this lesson: the NPV rule, IRR pitfalls, the payback period, WACC, CAPM and beta, terminal value and free cash flow.

Every big corporate decision, from opening a plant to buying a rival, comes down to one question: is the money we get back worth more than the money we put in today? These tools are how finance teams answer it, and how they sometimes fool themselves.

## The basic idea

The **net present value (NPV) rule** says: discount every future cash flow to today at the cost of capital, subtract the upfront cost, and accept the project if the result is positive. A positive NPV means the project earns more than investors require, so it adds value.

The discount rate is usually the **weighted average cost of capital (WACC)**, a blend of the after-tax cost of debt and the cost of equity. The cost of equity often comes from the **CAPM**: risk-free rate + **beta** × market risk premium. Beta measures how much a stock moves with the market; above 1 means it swings more.

The cash being discounted is **free cash flow**: operating cash flow minus capital spending. It is cash, not accounting profit, that can be paid to investors.

## How it works

The **internal rate of return (IRR)** is the discount rate that makes NPV zero. It is popular because a percentage is easy to explain, but it misleads in two cases. Projects whose cash flows switch sign more than once can have several IRRs. And when you must choose between projects of different size, the higher IRR is not always the better choice.

Example: A company with a 10% cost of capital can do only one of two projects. Project A costs $1,000 and pays $700 a year for two years: NPV $214.88, IRR 25.7%. Project B costs $10,000 and pays $6,000 a year for two years: NPV $413.22, IRR 13.1%. IRR prefers A, but B adds almost twice as much value. NPV gets it right. The **payback period** is even cruder: A pays back in about 1.4 years and B in about 1.7, but payback ignores the time value of money and anything after the payback date.

For a whole company, analysts forecast five to ten years of free cash flow and then add a **terminal value** for everything after. Using the Gordon growth formula, terminal value = next year's cash flow ÷ (WACC − growth). With $100 of cash flow, a 9% WACC and 2% growth, that is $102 ÷ 0.07, about $1,457.

## Watch out for

Terminal value often makes up more than half of a DCF valuation, and it is extremely sensitive. Raise the growth rate in the example from 2% to 3% and terminal value jumps from about $1,457 to about $1,717, an 18% rise from one small assumption. Always test a range.

## Questions

Type: short
Q: Under the NPV rule, when should a firm accept a project?
A: When NPV is positive
Also: positive NPV ; NPV above zero
Choices: When IRR is above 5% ; When payback is under 10 years ; When accounting profit is positive
Why: Positive NPV means the project earns more than the cost of capital.

Type: short
Q: What is the internal rate of return?
A: The discount rate that makes NPV zero
Also: the rate where NPV equals zero
Choices: The cost of debt after tax ; The risk-free rate ; The average accounting return
Why: IRR is the project's own break-even rate of return.

Type: short
Q: Project A has an IRR of 25.7% and NPV of $215; Project B has an IRR of 13.1% and NPV of $413. Which should a firm pick if it can do only one?
A: Project B
Also: B
Choices: Project A ; Neither ; Whichever pays back faster
Why: NPV measures value added in dollars; B adds more even though its IRR is lower.

Type: short
Q: What is the main weakness of the payback period?
A: It ignores the time value of money and later cash flows
Also: ignores time value ; ignores cash after payback
Choices: It is too hard to calculate ; It needs a beta estimate ; It only works for bonds
Why: Payback treats a dollar in year three like a dollar today and stops counting after payback.

Type: short
Q: The risk-free rate is 4%, beta is 1.5 and the market risk premium is 5%. What cost of equity does CAPM give?
A: 11.5%
Also: 11.5
Choices: 9.5% ; 7.5% ; 10%
Why: 4% + 1.5 × 5% = 11.5%.

Type: short
Q: How is free cash flow usually calculated?
A: Operating cash flow minus capital expenditure
Also: operating cash flow less capex
Choices: Net income plus dividends ; Revenue minus cost of goods sold ; Total assets minus total debt
Why: It is the cash left after investing to keep and grow the business.

Type: short
Q: With next year's cash flow of $102, a 9% WACC and 2% growth, what is the terminal value?
A: About $1,457
Also: 1457 ; $1,457
Choices: About $1,133 ; About $1,020 ; About $5,100
Why: $102 ÷ (0.09 − 0.02) is about $1,457.
