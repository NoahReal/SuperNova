---
id: extended-core-3
title: Conditions, counterexamples and base rates
unit: extended-core
visuals: cmap:Modus tollens ; Affirming consequent ; Quantifiers ; Counterexample ; Necessary condition ; Sufficient condition ; Base rates ; Bayes | links
builds_on: extended-core-2
sources: Necessity and sufficiency, Wikipedia => https://en.wikipedia.org/wiki/Necessity_and_sufficiency ;; Base rate fallacy, Wikipedia => https://en.wikipedia.org/wiki/Base_rate_fallacy ;; A rare bird: how Europeans got the black swan so wrong, The Conversation => https://theconversation.com/friday-essay-a-rare-bird-how-europeans-got-the-black-swan-so-wrong-161654
---

## Why it matters

In this lesson: Modus tollens, Affirming consequent, Quantifiers, Counterexample, Necessary condition, Sufficient condition, Base rates and Bayes.

"You need a ticket to get in" and "a ticket gets you in" sound alike but promise different things. Mixing them up causes real arguments. So does trusting an alarm or a medical test without asking how common the problem is in the first place.

## The basic idea

A **necessary condition** is required: without it, the outcome can't happen. A **sufficient condition** is enough by itself: with it, the outcome is guaranteed. Being divisible by 4 is sufficient for being even, but not necessary, since 6 is even. Being at least 30 is necessary to serve in the US Senate, but hardly sufficient.

**Quantifiers** say how much a claim covers. "For all" covers every case, so a single **counterexample** sinks it. "There exists" needs only one case to be true.

Europeans long used "black swan" to mean something impossible. In 1636 the Dutch mariner Antonie Caen recorded black birds as large as swans off the coast of western Australia. A thousand white swans could not prove "all swans are white". One black swan could disprove it.

## How it works

With the rule "if A then B" there are two valid moves and two traps. Affirming A (modus ponens) and denying B (**modus tollens**) are valid. **Affirming the consequent**, B so A, is a trap, and so is denying the antecedent, not A so not B.

Evidence usually comes in degrees, and then you need two numbers: how strong the evidence is, and the **base rate**, meaning how common the thing was before you looked. **Bayes' rule** combines them.

Example: Police stop drivers at random. Suppose 1 driver in 1,000 is drunk, the breath test catches every drunk driver, and it wrongly flags 5% of sober ones. Of 1,000 drivers, the 1 drunk driver tests positive. So do about 50 of the 999 sober ones. That makes 51 positives and only 1 real case, so a positive result means about a 2% chance that the driver is drunk. Most people guess 95%. They have swapped the chance of a positive given sober or drunk for the chance of being drunk given a positive.

If police stop only drivers who are weaving, the base rate is much higher, and the same test becomes far more convincing.

## Watch out for

Listen for "only if". "You pass only if you write the exam" makes writing it necessary, not sufficient. "You pass if you write the exam" makes it sufficient.

Don't reverse a probability. The chance of spots given measles is high, while the chance of measles given spots may be low.

## Questions

Type: short
Q: Being divisible by 4 is what kind of condition for being an even number?
A: Sufficient but not necessary
Also: sufficient ; sufficient, not necessary
Choices: Necessary but not sufficient ; Both necessary and sufficient ; Neither necessary nor sufficient
Why: Every multiple of 4 is even, but numbers such as 6 are even without being multiples of 4.

Type: short
Q: How many counterexamples does it take to disprove "all swans are white"?
A: One
Also: 1 ; a single one
Choices: More than half of all swans ; At least a hundred ; It can't be disproved
Why: A "for all" claim covers every case, so it fails as soon as one case fails.

Type: short
Q: If the alarm is set, the light blinks. The light is not blinking. What can you conclude?
A: The alarm is not set
Choices: The alarm is set ; The light is broken ; Nothing at all
Why: This is modus tollens, which is always valid.

Type: short
Q: "You can enter only if you have a ticket." What does the rule make a ticket?
A: A necessary condition
Also: necessary
Choices: A sufficient condition ; A counterexample ; A base rate
Why: Without a ticket you can't enter, though other rules might still keep you out.

Type: short
Q: In the breath test example, 51 of 1,000 drivers test positive. How many of them are actually drunk?
A: 1
Also: one
Choices: 50 ; 25 ; 48
Why: Drunk drivers are so rare here that false alarms swamp the one real case.

Type: short
Q: What is a base rate?
A: How common something is before you see new evidence
Also: the prior frequency ; how common something is
Choices: How often a test gives the right answer ; The lowest value in a set of data ; The chance that a rule has an exception
Why: It is the starting point that new evidence then shifts up or down.

Type: explain
Q: Why does the same breath test mean more when police stop only drivers who are weaving?
Model: Weaving drivers are much more likely to be drunk than drivers picked at random, so the base rate is higher. With more real cases in the group, a larger share of the positive results are true ones. The test itself has not changed, only the group it is used on.
Why: What a positive result means depends on the test and on the group being tested.
