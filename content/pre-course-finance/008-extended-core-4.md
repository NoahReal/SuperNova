---
id: extended-core-4
title: P/E, market cap, enterprise value and DCF valuation
unit: extended-core
visuals: photo:Price–earnings ratio | links
builds_on: extended-core-3
sources: Enterprise value, Wikipedia => https://en.wikipedia.org/wiki/Enterprise_value ;; Valuation using discounted cash flows, Wikipedia => https://en.wikipedia.org/wiki/Valuation_using_discounted_cash_flows ;; Terminal value (finance), Wikipedia => https://en.wikipedia.org/wiki/Terminal_value_(finance) ;; Annuity, Wikipedia => https://en.wikipedia.org/wiki/Annuity_(finance_theory)
---

## Why it matters

In this lesson: the P/E ratio, market capitalization, enterprise value, discounted cash flow (DCF) valuation, terminal value, annuities and perpetuities.

Every takeover price, IPO price and analyst target comes from one of two approaches: compare the company with similar ones using multiples, or estimate its future cash and discount it. You need both to read a deal announcement or an equity research report.

## The basic idea

**Market capitalization** is share price x shares outstanding: what the market says the equity is worth. The **price-to-earnings (P/E) ratio** is share price / earnings per share. A P/E of 20 means investors pay $20 for each $1 of yearly profit, usually because they expect growth.

**Enterprise value (EV)** is the value of the whole business, owed to lenders as well as shareholders: EV = market cap + debt - cash. A buyer who takes over a company takes on its debt but also gets its cash, which is why EV, not market cap, is the real price tag. Analysts often compare EV to EBITDA (earnings before interest, taxes, depreciation and amortization).

A **DCF** values a business directly: forecast free cash flows for a few years, then estimate everything after that as a **terminal value**, and discount it all at the WACC. The terminal value is usually a **growing perpetuity**: TV = next year's cash flow / (r - g).

Two shortcut formulas do the heavy lifting. A **perpetuity** paying C forever is worth C / r. An **annuity** paying C for n periods is worth C x [1 - (1 + r)^-n] / r. For $1,000 a year for 5 years at 6%, that is $4,212.36.

## How it works

Example: A firm will produce free cash flow of $100 million, $105 million and $110 million over the next three years, then grow 2% a year forever. Its WACC is 9%.
PV of years 1 to 3 = 100/1.09 + 105/1.09^2 + 110/1.09^3 = $265.1 million.
Terminal value at year 3 = 110 x 1.02 / (0.09 - 0.02) = $1,602.9 million; discounted back, 1,602.9 / 1.09^3 = $1,237.7 million.
Enterprise value = 265.1 + 1,237.7 = about $1,503 million. If the firm has $300 million of debt and $50 million of cash, equity is worth 1,503 - 300 + 50 = $1,253 million.

Notice that over 80% of the value sits in the terminal value. Small changes in g or r swing the answer a lot.

## Watch out for

The growing perpetuity formula only works when r is larger than g, and g should be a modest long-run rate, close to the economy's growth. Plugging in g = 8% with r = 9% gives a terminal value of 100 times next year's cash flow, which is almost never believable.

## Questions

Type: short
Q: A company has 50 million shares trading at $40. What is its market capitalization?
A: $2 billion
Also: 2 billion ; $2,000 million
Choices: $200 million ; $1.25 billion ; $20 billion
Why: 50 million x $40 = $2,000 million.

Type: short
Q: A stock trades at $60 and earned $3 per share last year. What is its P/E ratio?
A: 20
Also: 20x ; twenty
Choices: 5 ; 18 ; 180
Why: P/E = 60 / 3 = 20; investors pay $20 for each $1 of earnings.

Type: short
Q: Market cap is $800 million, debt is $300 million and cash is $100 million. What is enterprise value?
A: $1 billion
Also: 1,000 million ; $1,000 million
Choices: $1.2 billion ; $600 million ; $800 million
Why: EV = 800 + 300 - 100 = 1,000.

Type: short
Q: In a DCF, what does the terminal value represent?
A: The value of all cash flows beyond the forecast period
Also: value after the forecast years
Choices: The scrap value of the company's equipment ; The final year's accounting profit ; The price paid in the last share trade
Why: Explicit forecasts stop after a few years, so one number captures everything after.

Type: short
Q: A cash flow of $50 next year grows 3% a year forever. At an 8% discount rate, what is it worth today?
A: $1,000
Also: 1000 ; 1,000
Choices: $625 ; $1,030 ; $454.55
Why: Growing perpetuity = 50 / (0.08 - 0.03) = 50 / 0.05.

Type: short
Q: Which pays a fixed amount for a set number of periods, rather than forever?
A: An annuity
Also: annuity
Choices: A perpetuity ; A growing perpetuity ; A zero-coupon bond
Why: An annuity has an end date; its value uses C x [1 - (1 + r)^-n] / r.

Type: explain
Q: Why do acquirers look at enterprise value instead of market capitalization when pricing a takeover?
Model: Market cap only values the shares, but a buyer of the whole company also takes on its debt and gets its cash. Enterprise value adds debt and subtracts cash, so it shows the true cost of acquiring the business and allows fair comparison between firms with different amounts of borrowing.
Why: Two firms with the same market cap can cost very different amounts to buy outright.
