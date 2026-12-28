---
id: core-ideas-ii-1
title: Compounding, present value, NPV and IRR
unit: core-ideas-ii
visuals: photo:Compounding | links
sources: Time value of money, Wikipedia => https://en.wikipedia.org/wiki/Time_value_of_money ;; Present value, Wikipedia => https://en.wikipedia.org/wiki/Present_value ;; Net present value, Wikipedia => https://en.wikipedia.org/wiki/Net_present_value ;; Internal rate of return, Wikipedia => https://en.wikipedia.org/wiki/Internal_rate_of_return
---

## Why it matters

In this lesson: the time value of money, compounding, present value, NPV, IRR, and the link between risk and return.

Compounding is why starting to save at 20 beats starting at 35, and discounting is why a lottery's "$1 million over 20 years" is worth far less than $1 million. The same two operations decide which projects companies fund.

## The basic idea

Money has a time value because it can earn a return. **Compounding** means you earn returns on your past returns, not just on your original deposit, so growth speeds up over time. That is the difference from **simple interest**, which only ever pays on the starting amount.

**Present value** runs compounding backwards: PV = FV / (1 + r)^n. It tells you what a future amount is worth today, given the return you could otherwise earn.

Put several present values together and you get **net present value (NPV)**: the PV of all future cash flows minus the upfront cost. A positive NPV means the project beats the return you require, so it adds value. The **internal rate of return (IRR)** is the discount rate at which NPV equals zero, the project's own break-even rate.

Which rate do you require? It depends on **risk**. Safer cash flows are discounted at lower rates; riskier ones at higher rates. Investors are only rewarded for risk they cannot diversify away.

## How it works

Example: Put $10,000 in an investment earning 7% a year and leave it for 30 years. With compounding it grows to 10,000 x 1.07^30 = about $76,123. With simple interest you would earn $700 a year, or $21,000, for a total of $31,000. More than $45,000 of the difference is interest earned on interest. The **rule of 72** gives a quick check: 72 / 7 is about 10, so the money doubles roughly every 10 years, three doublings in 30 years (10,000 to 80,000, close to the exact answer).

Now a project. It costs $1,000 and pays $300, $400 and $500 over the next three years. At an 8% required return: 300/1.08 + 400/1.08^2 + 500/1.08^3 = 277.78 + 342.94 + 396.92 = $1,017.63. NPV = $17.63, positive, so accept. Its IRR works out to about 8.9%, just above 8%.

## Watch out for

A project can be profitable in plain dollars and still have a negative NPV. The project above returns $1,200 on $1,000, but if your required return were 10%, its NPV would be negative. "It makes money" is not the test; "it makes more than the required return" is.

## Questions

Type: short
Q: What does compounding mean?
A: Earning returns on both the original amount and past returns
Also: interest on interest ; earning interest on interest
Choices: Earning interest only on the original deposit ; Adding inflation to a return ; Paying interest monthly instead of yearly
Why: Reinvested returns earn their own returns, so growth accelerates.

Type: short
Q: Roughly how long does money take to double at 6% a year, using the rule of 72?
A: 12 years
Also: 12 ; twelve years
Choices: 6 years ; 18 years ; 7 years
Why: 72 / 6 = 12.

Type: short
Q: What is the present value of $2,000 received in 3 years at a 6% discount rate?
A: About $1,679
Also: 1679 ; $1,679.24 ; 1679.24
Choices: About $2,382 ; About $1,640 ; About $1,887
Why: 2,000 / 1.06^3 = 2,000 / 1.191 = $1,679.24.

Type: short
Q: What does a positive NPV tell you about a project?
A: It earns more than the required return and adds value
Also: it adds value ; accept it
Choices: It will make an accounting profit every year ; Its IRR is below the cost of capital ; It has no risk
Why: NPV already subtracts the cost and charges for the required return, so anything left over is extra value.

Type: short
Q: A project's IRR is 12% and the firm's required return is 9%. What does that imply about its NPV at 9%?
A: It is positive
Also: positive ; above zero
Choices: It is negative ; It is exactly zero ; It cannot be known without more data
Why: For a normal project, discounting at a rate below the IRR leaves a positive NPV.

Type: short
Q: Which kind of risk are investors rewarded for bearing?
A: Risk they cannot diversify away
Also: systematic risk ; market risk ; undiversifiable risk
Choices: Any risk a single company faces ; Risk from owning only one stock ; Risk that can be removed by holding more stocks
Why: Diversifiable risk can be eliminated for free, so markets do not pay a premium for it.
