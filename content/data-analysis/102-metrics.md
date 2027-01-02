---
id: metrics
title: Choosing and defining a measure
unit: ask
visuals: cmap:Measure ; Definition ; Rate ; Median ; Goodhart's law | links
builds_on: ask-question
sources: Goodhart's law, Wikipedia => https://en.wikipedia.org/wiki/Goodhart%27s_law ;; Guidance on Data Quality, Government of Canada => https://www.canada.ca/en/government/system/digital-government/digital-government-innovations/information-management/guidance-data-quality.html
---

## Why it matters

In this lesson: counts and rates, writing a definition, averages and medians, and targets that go wrong.

Two people can look at the same bookings and report different "fill rates", both calculated correctly. The difference is in what each one decided to count.

## The basic idea

A **measure** (also called a metric) is a number that stands for something you care about. It is only useful once it has a written **definition**: what goes on top, what goes underneath, which rows are left out and over what period.

A **count** says how many: 52 guests. A **rate** says how many out of how many possible: 52 of 68 seats. Rates let you compare a 20-seat walk with an 8-seat food tour.

## How it works

Write the definition as one sentence before you calculate. For example: "Fill rate is guests booked minus guests cancelled, divided by seats offered, for tours that actually ran." Now anyone can repeat your work and get your number.

Decide the awkward cases at the same time. Do free staff seats count? What about a no-show who paid, or a tour cancelled for a storm? There is rarely one right answer, but there must be one written answer.

Then pick how to summarise. The **mean** adds the values and divides by how many there are. The **median** is the middle value once sorted. If group sizes are 2, 2, 3, 4 and 39, the mean is 10 and the median is 3. One school trip pulled the mean far from a typical booking.

Example: Here are four runs (invented data). Three ghost or food tours were nearly or completely full, at 90, 90 and 100 per cent. One ghost tour had 8 guests in 20 seats, or 40 per cent. The average of the four rates is (90 + 90 + 100 + 40) divided by 4, which is 80 per cent. Counting seats instead gives 52 guests in 68 seats, about 76 per cent. The first treats the small food tour as equal to a big ghost tour. The second weighs every seat the same. If the question is "how much of what we offered did we sell?", use 76.

## Watch out for

**Goodhart's law** is usually put this way: when a measure becomes a target, it stops being a good measure. Reward guides only for fill rate, and someone may cancel quiet tours so they never count. Watch a second measure beside the first, such as the number of tours that ran. Also keep the definition fixed. If you start counting free staff seats in March, March will seem to improve for no real reason.

## Questions

Type: short
Q: What does a written definition of a measure let someone else do?
A: Repeat your work and get the same number
Choices: Change the number to suit their report ; Skip checking the data ; Avoid deciding on a time period
Why: Top, bottom, exclusions and period remove the guesswork.

Type: short
Q: Which of these is a rate?
A: 52 guests out of 68 seats
Choices: 52 guests ; 4 tours ; 68 seats
Why: A rate compares what happened with what was possible.

Type: short
Q: Group sizes are 2, 2, 3, 4 and 39. What is the median?
A: 3
Choices: 10 ; 2 ; 39
Why: It is the middle value of the sorted list, so one huge group barely matters.

Type: short
Q: Why was the average of the four fill rates higher than 52 out of 68?
A: It gave the small, full food tour the same weight as a large tour
Choices: It left out the cancelled guests twice ; It used the median by mistake ; It added seats that did not exist
Why: Averaging rates ignores how many seats sit behind each one.

Type: short
Q: A company rewards guides for fill rate alone and quiet tours start being cancelled. Which idea does this show?
A: Goodhart's law
Choices: The law of large numbers ; Simpson's paradox ; Moore's law
Why: People serve the target instead of the thing it stood for.

Type: short
Q: What is a sensible guard when you set a target?
A: Watch a second measure that would show gaming
Choices: Change the definition every month ; Hide how the number is calculated ; Report only the best week
Why: Tours that ran, next to fill rate, would reveal the cancellations.

Type: short
Q: Why keep a definition the same from month to month?
A: So changes in the number reflect changes in the business
Choices: So the number can only go up ; So you never need more data ; So every tour has equal seats
Why: A new rule can look like real improvement or decline.
