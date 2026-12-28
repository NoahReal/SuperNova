---
id: extended-core-5
title: Loans, APR vs APY, payback and working capital
unit: extended-core
visuals: cmap:Amortization ; APR vs APY ; Payback ; Profitability index ; Capital rationing ; Working capital ; Cash conversion | links
builds_on: extended-core-4
sources: Annual percentage yield, Wikipedia => https://en.wikipedia.org/wiki/Annual_percentage_yield ;; Amortization calculator, Wikipedia => https://en.wikipedia.org/wiki/Amortization_calculator ;; Payback period, Wikipedia => https://en.wikipedia.org/wiki/Payback_period ;; Cash conversion cycle, Wikipedia => https://en.wikipedia.org/wiki/Cash_conversion_cycle
---

## Why it matters

In this lesson: loan amortization, APR versus APY, the payback period, the profitability index, capital rationing, working capital and the cash conversion cycle.

Your car loan, mortgage and credit card all run on amortization and compounding, and the rate in the ad is rarely the rate you actually pay. Inside a business, the same cash-timing logic decides which projects get funded and how much cash is tied up in day-to-day operations.

## The basic idea

An **amortizing loan** is repaid with equal payments that cover interest plus some principal. Early payments are mostly interest; later ones are mostly principal, because interest is charged on a shrinking balance.

The **APR** (annual percentage rate) is a yearly rate that ignores compounding within the year. The **APY** (annual percentage yield, also called the effective annual rate) includes it: APY = (1 + APR/m)^m - 1, where m is the number of compounding periods. A credit card at 19.99% APR compounded monthly really costs about 21.9% a year.

For projects, the **payback period** is how long it takes to earn back the initial cost. It is simple, but it ignores the time value of money and anything after the cutoff. The **profitability index (PI)** is PV of future cash flows / initial cost; above 1 means positive NPV. Under **capital rationing**, when a firm cannot fund every good project, ranking by PI gets the most NPV per dollar of budget.

**Working capital** is current assets minus current liabilities, the cushion that pays the bills. The **cash conversion cycle** measures how many days cash is tied up: days of inventory + days to collect from customers - days the firm takes to pay its suppliers.

## How it works

Example: You borrow $20,000 for a car at 6% APR over 60 months. The monthly rate is 0.5%, and the payment formula gives $386.66 a month. In month one, interest is 20,000 x 0.005 = $100, so only $286.66 reduces the balance. Over five years you pay 386.66 x 60 = $23,199.60, so total interest is $3,199.60. That same 6% APR compounded monthly is an APY of 1.005^12 - 1 = 6.17%.

A store that holds inventory for 45 days, collects from customers in 30 days and pays suppliers in 40 days has a cash conversion cycle of 45 + 30 - 40 = 35 days. Shortening it frees up cash without borrowing.

## Watch out for

Do not compare an APR with an APY. A savings account advertising a 5% APY and a loan at 5% APR are not the same rate. Convert both to effective annual rates before you compare, and make sure rate and periods match (monthly rate with months).

## Questions

Type: short
Q: Why is most of an early mortgage payment interest rather than principal?
A: Interest is charged on the balance, which is largest at the start
Also: the balance is highest early on
Choices: Lenders collect interest first by law ; Principal payments are deferred for the first year ; The interest rate is higher early in the loan
Why: As principal is repaid, the interest portion of each fixed payment shrinks.

Type: short
Q: A loan has a 12% APR compounded monthly. What is its APY?
A: About 12.68%
Also: 12.68% ; 12.7%
Choices: 12% ; 1% ; 13.5%
Why: 1.01^12 - 1 = 0.1268.

Type: short
Q: A machine costs $30,000 and saves $8,000 a year. What is its payback period?
A: 3.75 years
Also: 3.75 ; three and three-quarter years
Choices: 2.67 years ; 4 years ; 3.25 years
Why: 30,000 / 8,000 = 3.75 years.

Type: short
Q: What is the main weakness of the payback period?
A: It ignores the time value of money and cash flows after the cutoff
Also: it ignores discounting and later cash flows
Choices: It is too hard to calculate ; It always favours long projects ; It requires knowing the IRR
Why: A project that pays back slowly but earns huge later profits can be wrongly rejected.

Type: short
Q: A project costs $50,000 and the PV of its cash flows is $60,000. What is its profitability index?
A: 1.2
Also: 1.20
Choices: 0.83 ; 10,000 ; 1.1
Why: PI = 60,000 / 50,000 = 1.2, meaning $1.20 of value for every dollar invested.

Type: short
Q: A firm has 60 days of inventory, collects in 25 days and pays suppliers in 35 days. What is its cash conversion cycle?
A: 50 days
Also: 50
Choices: 120 days ; 70 days ; 10 days
Why: 60 + 25 - 35 = 50 days of cash tied up.

Type: explain
Q: Under capital rationing, why might a firm choose several small projects over one large project with a higher NPV?
Model: When the budget is fixed, the goal is the most total NPV the budget can buy. Ranking by profitability index shows NPV per dollar, so a set of smaller projects with high PIs can together create more value than one big project that uses up the whole budget.
Why: With limited capital, value per dollar matters as much as value per project.
