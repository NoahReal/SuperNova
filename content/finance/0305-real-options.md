---
id: real-options
title: Real options
unit: budgeting
visuals: cmap:Option to expand ; Option to abandon ; Option to wait ; Flexibility ; Call and put options
builds_on: payback-risk
sources: Real options valuation, Wikipedia => https://en.wikipedia.org/wiki/Real_options_valuation ;; Black–Scholes model, Wikipedia => https://en.wikipedia.org/wiki/Black%E2%80%93Scholes_model ;; Amazon Web Services, Wikipedia => https://en.wikipedia.org/wiki/Amazon_Web_Services
---

## Why it matters

In this lesson: calls and puts, real options to expand, abandon and wait, why uncertainty adds option value, and Amazon Web Services.

Standard NPV assumes a company makes one decision today and then sits still. Real managers can expand what works, shut down what fails and wait for better information. That flexibility has value, and ignoring it can make companies turn down their best opportunities.

## The basic idea

A financial **option** gives the right, but not the obligation, to buy (a **call**) or sell (a **put**) an asset at a set price. Because the holder can walk away from bad outcomes, options have value even when the expected outcome is mediocre.

**Real options** apply the same logic to business decisions. The **option to expand** lets a company scale up a small pilot if it succeeds. The **option to abandon** lets it sell or shut a failing project. The **option to wait** lets it delay until uncertainty clears.

## How it works

Suppose a pilot store has an NPV of −$100,000. If it succeeds, which has a 30 percent chance, the company can open 50 more stores, each worth $50,000 in NPV; if it fails, it closes the pilot and walks away. The expansion option adds 0.3 × 50 × $50,000, or $750,000 in expected value, before discounting. The whole strategy is clearly worth doing, even though the pilot alone fails the NPV test.

Option value rises with uncertainty: the more widely outcomes could vary, the more valuable the right to act only on the good ones. That is the reverse of normal intuition, where uncertainty is simply bad.

Fischer Black and Myron Scholes published their option pricing formula in 1973, with Robert Merton extending it. Scholes and Merton received the 1997 Nobel Prize; Black had died in 1995. The same idea underlies venture capital: many small bets, most of which fail, for the option on a few huge winners.

Example: Amazon Web Services. In the early 2000s, Amazon built computing infrastructure to run its own online store. In March 2006 it began renting storage to outside developers through a service called S3, and soon added rented computing power. At the time, it was a small side business with uncertain demand. But it gave Amazon an option: if outside customers wanted cloud computing, Amazon could expand fast using systems it already had. They did. By 2024, Amazon Web Services brought in about $107.6 billion in revenue, and it has often earned most of Amazon's operating profit. A narrow NPV of the 2006 service would have missed most of that value, which lay in the chance to grow.

Not everyone is convinced by real options in practice. Critics note that business "options" are hard to value, because there is no traded market price for the underlying asset, and the Black-Scholes assumptions fit factories and stores poorly. Supporters reply that even a rough estimate is better than pretending flexibility is worth nothing.

## Watch out for

Real options can be used to justify any pet project by claiming "strategic value." Insist that the future choices be real, specific and likely to be exercised, and put a number, however rough, on them.

## Questions

Type: short
Q: What does a call option give its holder?
A: The right, but not the obligation, to buy an asset at a set price
Also: right to buy
Choices: The obligation to buy an asset ; The right to sell an asset ; A share of company profits
Why: The holder can walk away if buying would lose money.

Type: short
Q: A company runs a small pilot it can scale up if it succeeds. Which real option is this?
A: The option to expand
Also: expansion option
Choices: The option to abandon ; The option to wait ; A put option
Why: Success unlocks a bigger investment.

Type: short
Q: A mining company can close a mine if metal prices collapse. Which real option is this?
A: The option to abandon
Also: abandonment option
Choices: The option to expand ; The option to wait ; A call option
Why: It can cut losses when outcomes are bad.

Type: short
Q: How does greater uncertainty affect the value of an option?
A: It increases it
Also: raises option value
Choices: It decreases it ; It has no effect ; It makes it zero
Why: The holder benefits from good outcomes and can avoid bad ones.

Type: short
Q: A pilot has a 30 percent chance of unlocking 50 stores worth $50,000 each. What is the expansion option's expected value before discounting?
A: $750,000
Also: 750000 ; 750,000
Choices: $75,000 ; $2.5 million ; $150,000
Why: 0.3 times 50 times $50,000 equals $750,000.

Type: short
Q: About how much revenue did Amazon Web Services bring in during 2024?
A: About $107.6 billion
Also: 107.6 billion ; over $100 billion
Choices: About $1 billion ; About $10 billion ; About $500 billion
Why: A small 2006 side service grew into a giant business.

Type: explain
Q: Why might a company accept a pilot project with a negative NPV?
Model: The pilot's own cash flows may not cover its cost, but success could open the way to much larger, profitable investments. If the pilot fails, the company can stop and limit its losses. The value of that option to expand can outweigh the pilot's negative NPV.
Why: Flexibility has value that a static NPV misses.
