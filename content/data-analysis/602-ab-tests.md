---
id: ab-tests
title: Did the change work? A/B tests
unit: work
visuals: cmap:A/B test ; Random assignment ; Conversion rate ; z-score ; p-value | links
builds_on: explore
sources: How Not To Run an A/B Test, Evan Miller => https://www.evanmiller.org/how-not-to-run-an-ab-test.html ;; statistics, Python documentation => https://docs.python.org/3/library/statistics.html ;; math, Python documentation => https://docs.python.org/3/library/math.html
---

## Why it matters

In this lesson: fair groups, choosing the measure, the size of the difference, chance and stopping rules.

Something changed and bookings went up. Was it your change, the weather or a cruise ship in port? An A/B test is how you find out.

## The basic idea

Split people **at random** into two groups, change one thing for one group, and compare one measure chosen in advance. Random assignment, which you met in the statistics course, makes the weather and the ships hit both groups alike.

## How it works

Before you start, write down the measure, the smallest difference worth acting on and how many people you need. Then wait until you have them.

At the end, report the difference and how sure you are. A **z-score** says how many standard errors apart two rates are. About 1.96 or more, either way, gives a **p-value** under 0.05: a gap that large would be unusual if the change did nothing.

```python
from math import sqrt
def z_score(a, na, b, nb):
    pa, pb = a / na, b / nb
    p = (a + b) / (na + nb)
    se = sqrt(p * (1 - p) * (1 / na + 1 / nb))
    return (pb - pa) / se
print(round(z_score(340, 400, 364, 400), 2))
```

`p` is the show-up rate of both groups together, and `se` is the standard error, the usual size of a chance gap.

Example: A walking tour company tests a reminder email on 800 bookings, split at random, with invented results. Without it, 340 of 400 showed up, which is 85%. With it, 364 of 400 did, or 91%. The difference is 6 percentage points and the code prints `2.61`, a p-value of about 0.009. A rough 95% range for the gain is 1.5 to 10.5 points. Keep the email, and expect the true gain to be anywhere in that range.

Then ask whether the gain is worth it. A significant difference can still be too small to matter, and a reminder that annoys guests has a cost that a show-up rate does not record.

## Watch out for

Don't check every day and stop the moment the result looks good. This **peeking** makes false wins far more likely. Fix the sample size first. Here, spotting a rise from 85% to 91% reliably (an 80% chance) needs about 460 bookings per group, so 400 was a little short and the exact gain is shaky.

Testing many measures has the same problem: try twenty and one may pass by luck. A result that is not significant does not prove there is no effect.

## Questions

Type: short
Q: Why split guests into the two groups at random?
A: So other differences are spread evenly between them
Choices: So the test runs faster ; So one group gets the best guests ; So fewer guests are needed
Why: Random assignment balances things you did not think of, as well as those you did.

Type: short
Q: 340 of 400 guests showed up. What is the show-up rate?
A: 85%
Also: 85 percent ; 0.85
Choices: 34% ; 60% ; 91%
Why: 340 divided by 400 is 0.85.

Type: short
Q: Rates of 85% and 91% differ by how many percentage points?
A: 6
Also: six ; 6 points
Choices: 7 ; 0.6 ; 91
Why: Subtract one rate from the other. The relative rise, about 7%, is a different figure.

Type: short
Q: What is stopping a test as soon as it looks good called?
A: Peeking
Also: early stopping
Choices: Sampling ; Blinding ; Rounding
Why: Each extra look is another chance for luck to pass as a result.

Type: short
Q: When should you choose the main measure?
A: Before the test starts
Also: before
Choices: After seeing which one improved ; Halfway through ; When writing the report
Why: Choosing afterwards lets chance pick your winner.

Type: short
Q: A test finds no significant difference. What can you say?
A: The test could not tell the change apart from chance
Choices: The change certainly has no effect ; The change made things worse ; The groups were not random
Why: A real but small effect can be missed when the groups are too small.

Type: explain
Q: Bookings rose the week after a new booking page went live for everyone. Why is that weak evidence, and what would you do instead?
Model: Season, weather or events could have caused the rise, since there is no group that kept the old page at the same time. Show the old and new pages to random halves of visitors over the same period and compare booking rates.
Why: A comparison group running at the same time separates your change from everything else.
