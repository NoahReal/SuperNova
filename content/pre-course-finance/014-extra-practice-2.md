---
id: extra-practice-2
title: Practice with diversification, bond risk, cost of capital and leverage
unit: extra-practice
visuals: cmap:Diversification ; Bond price and rates ; Cost of capital ; Leverage ; Efficient markets | links
builds_on: extra-practice-1
sources: Modern portfolio theory, Wikipedia => https://en.wikipedia.org/wiki/Modern_portfolio_theory ;; Duration (finance), Wikipedia => https://en.wikipedia.org/wiki/Bond_duration ;; Cost of capital, Wikipedia => https://en.wikipedia.org/wiki/Cost_of_capital ;; Collapse of Silicon Valley Bank, Wikipedia => https://en.wikipedia.org/wiki/Collapse_of_Silicon_Valley_Bank
---

## Why it matters

In this lesson: how correlation drives diversification, why long bonds fall more when rates rise, project-specific cost of capital, leverage, and what efficient markets imply.

These are the ideas behind real blow-ups. A bank that ignored how far long bonds can fall, a firm that judged every project at one company-wide rate, an investor who thought ten tech stocks were a diversified portfolio. Advanced questions test whether you can see the mechanism, not just recite the rule.

## The basic idea

**Diversification works through correlation.** Combine two assets that do not move perfectly together, and the portfolio's volatility is less than the average of their volatilities. The lower the correlation, the bigger the benefit. Ten stocks from one industry are highly correlated and diversify poorly.

**Longer bonds are more sensitive to rates.** A bond's **duration** measures, roughly, the percentage price change for a 1-point change in yield. Payments far in the future are discounted over more periods, so a rate change moves their present value more.

**Cost of capital belongs to the project, not the company.** The right discount rate reflects the risk of the cash flows being valued. A utility launching a risky tech venture should not discount it at the utility's low WACC.

**Leverage** raises the risk and required return on equity. More debt makes equity riskier, which is why the cost of equity rises as a firm borrows more.

**Efficient markets** imply that past prices and public news are already priced in, so a strategy that looks like free money usually hides a risk.

## How it works

Example: Two stocks each have a 20% standard deviation and you hold 50% of each. If their correlation is 1, the portfolio's standard deviation is still 20%. At a correlation of 0.3 it drops to about 16.1%, and at 0 it falls to about 14.1%. Same expected return, less risk.

Rate risk in real life: a 10-year zero-coupon bond paying $1,000 is worth $744.09 at a 3% yield and $613.91 at 5%, a 17.5% drop. A 2-year zero falls only 3.8% for the same rate rise. Silicon Valley Bank learned this the hard way. It had loaded up on long-term bonds while rates were low; as rates rose in 2022, it carried more than $15 billion of unrealized losses on bonds it planned to hold to maturity. When depositors pulled $42 billion in a single day, it could not cover them, and regulators seized it on March 10, 2023.

## Watch out for

Using the firm's overall WACC for every project is a classic error. It makes risky projects look too good and safe projects look too bad, so over time the firm drifts toward riskier investments. Match the rate to each project's risk.

## Questions

Type: short
Q: Two assets with the same volatility are combined 50/50. Which correlation gives the largest diversification benefit?
A: -0.5
Also: negative 0.5 ; the negative one
Choices: 1.0 ; 0.8 ; 0.3
Why: The lower the correlation, the more the assets' swings offset each other.

Type: short
Q: Interest rates rise 2 percentage points. Which bond's price falls the most?
A: A 30-year zero-coupon bond
Also: the 30-year zero
Choices: A 2-year coupon bond ; A 10-year coupon bond ; A 3-month treasury bill
Why: It has the longest duration, with all its cash far in the future.

Type: short
Q: A bond has a duration of 7 years. Roughly how much will its price change if yields rise by 1 percentage point?
A: Fall about 7%
Also: -7% ; down 7%
Choices: Rise about 7% ; Fall about 1% ; Fall about 0.7%
Why: Price change is about minus duration times the yield change: -7 x 1% = -7%.

Type: short
Q: A low-risk utility with a 6% WACC evaluates a risky tech venture. What discount rate should it use?
A: A higher rate that reflects the venture's own risk
Also: the project's own risk-adjusted rate
Choices: The 6% company WACC ; The risk-free rate ; The utility's cost of debt
Why: The discount rate belongs to the cash flows being valued, not to whoever owns them.

Type: short
Q: What happens to a firm's cost of equity as it takes on more debt?
A: It rises
Also: increases ; goes up
Choices: It falls ; It stays the same ; It becomes equal to the cost of debt
Why: Shareholders face more volatile returns and demand more compensation.

Type: short
Q: A strategy based only on past price patterns appears to earn excess returns. What does market efficiency suggest?
A: The returns are likely compensation for hidden risk or will disappear
Also: it hides risk ; it won't last
Choices: It is a guaranteed arbitrage ; Markets are always wrong about prices ; It should be leveraged as much as possible
Why: Weak-form efficiency says past prices are already priced in.

Type: explain
Q: Why did rising interest rates in 2022 create such large losses for a bank holding long-term bonds?
Model: Long-term bonds have high duration, so their prices fall sharply when rates rise. A bank that funded those bonds with deposits that could be withdrawn at any time faced losses that became real once it had to sell the bonds to pay depositors.
Why: Duration risk plus short-term funding turned paper losses into a failure at Silicon Valley Bank.
