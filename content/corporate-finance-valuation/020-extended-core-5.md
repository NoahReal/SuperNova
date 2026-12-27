---
id: extended-core-5
title: Amortization, APR vs APY, payback and working capital
unit: extended-core
visuals: cmap:Amortization ; APR vs APY ; Payback ; Profitability index ; Capital rationing ; Working capital ; Cash conversion | links
builds_on: extended-core-4
photo_from: pre-course-finance/extended-core-5
sources: Interest Act, section 6, Justice Laws Website => https://laws-lois.justice.gc.ca/eng/acts/i-15/section-6.html ;; Annual percentage yield, Wikipedia => https://en.wikipedia.org/wiki/Annual_percentage_yield ;; Profitability index, Wikipedia => https://en.wikipedia.org/wiki/Profitability_index ;; Cash conversion cycle, Wikipedia => https://en.wikipedia.org/wiki/Cash_conversion_cycle
---

## Why it matters

In this lesson: loan amortization, APR vs APY, the payback period, the profitability index, capital rationing, working capital and the cash conversion cycle.

These are the everyday mechanics of money: how a mortgage gets paid off, why two loans with the same quoted rate can cost different amounts, and how a company decides which projects to fund when cash is short.

## The basic idea

An **amortizing loan** is repaid with equal payments that each cover that period's interest plus some principal. Early payments are mostly interest; later ones are mostly principal, because the balance has shrunk.

The **APR** (annual percentage rate) is the quoted yearly rate without compounding. The **APY**, or effective annual rate, includes compounding. A credit card at 12% APR charged 1% a month really costs 1.01¹² − 1 ≈ 12.68% a year.

The **payback period** counts how long it takes to earn back the initial cost. It is simple, but it ignores the time value of money and everything after the cutoff. The **profitability index (PI)** is the present value of future cash flows ÷ the initial cost; above 1 means positive NPV. Under **capital rationing**, when a firm cannot fund every good project, ranking by PI gets the most value per dollar.

**Working capital** is current assets minus current liabilities, the cushion that pays wages and suppliers. The **cash conversion cycle** = days of inventory + days to collect receivables − days to pay suppliers. A firm that holds stock 45 days, collects in 30 and pays in 40 has cash tied up for 35 days.

## How it works

Example: Canadian fixed-rate mortgages are compounded semi-annually, not monthly. The federal Interest Act requires a blended-payment mortgage to state its rate calculated yearly or half-yearly, not in advance, and lenders quote half-yearly. A 5% rate therefore means 2.5% every six months, an effective annual rate of 1.025² − 1 = 5.0625%. The equivalent monthly rate is 1.025^(1/6) − 1 ≈ 0.4124%. On a $400,000 mortgage amortized over 25 years (300 payments), the monthly payment is about $2,326. In the first month, interest is $400,000 × 0.4124% ≈ $1,650, so only about $677 reduces the balance. Over 25 years you pay about $698,000 in total, nearly $298,000 of it interest, if the rate never changed.

## Watch out for

Payback and PI can disagree with NPV. A project with a fast payback may be worth less than one that pays off slowly but for much longer. Use PI only to rank projects when money is limited; when it is not, take every positive-NPV project.

## Questions

Type: short
Q: A loan charges 1.5% a month. What is its effective annual rate, to one decimal?
A: About 19.6%
Also: 19.6 ; 19.6%
Choices: 18.0% ; 21.5% ; 15.0%
Why: 1.015¹² − 1 ≈ 0.196; the APR would be just 1.5% × 12 = 18%.

Type: short
Q: How are fixed-rate mortgage rates compounded in Canada?
A: Semi-annually
Also: half-yearly ; twice a year
Choices: Monthly ; Daily ; Annually
Why: The Interest Act requires the rate to be stated yearly or half-yearly, and lenders use half-yearly.

Type: short
Q: Early in a 25-year mortgage, most of each payment goes to what?
A: Interest
Also: paying interest
Choices: Principal ; Property tax ; Insurance
Why: The balance is still large, so interest takes most of the payment.

Type: short
Q: A project costs $200,000 and returns $50,000 a year. What is its payback period?
A: Four years
Also: 4 ; 4 years
Choices: Two years ; Five years ; Ten years
Why: 200,000 ÷ 50,000 = 4 years, ignoring discounting.

Type: short
Q: A project's future cash flows are worth $130,000 today and it costs $100,000. What is its profitability index?
A: 1.3
Also: 1.30
Choices: 0.77 ; 30 ; 0.3
Why: PI = 130,000 ÷ 100,000 = 1.3; above 1 means positive NPV.

Type: short
Q: Inventory is held 60 days, customers pay in 25 days and suppliers are paid in 35 days. What is the cash conversion cycle?
A: 50 days
Also: 50
Choices: 120 days ; 70 days ; 20 days
Why: 60 + 25 − 35 = 50 days of cash tied up.

Type: explain
Q: Why does a firm under capital rationing rank projects by profitability index rather than by NPV alone?
Model: When cash is limited, the goal is the most value from each dollar invested. A huge project with the largest NPV can use up the budget that several smaller projects would have turned into more total NPV. The profitability index shows value created per dollar spent, so ranking by it fills the budget more efficiently.
Why: PI is a tool for allocating a fixed budget, not a replacement for NPV.
