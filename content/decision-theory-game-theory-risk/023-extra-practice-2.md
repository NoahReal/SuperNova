---
id: extra-practice-2
title: Practice: base rates, framing and the prisoner's dilemma
unit: extra-practice
visuals: photo:Base rate fallacy | links
builds_on: extra-practice-1
photo_from: pre-course-logic-decision-theory/extra-practice-2
sources: Base rate fallacy, Wikipedia => https://en.wikipedia.org/wiki/Base_rate_fallacy ;; Framing effect (psychology), Wikipedia => https://en.wikipedia.org/wiki/Framing_effect_(psychology) ;; Prisoner's dilemma, Wikipedia => https://en.wikipedia.org/wiki/Prisoner%27s_dilemma ;; Opportunity cost, Wikipedia => https://en.wikipedia.org/wiki/Opportunity_cost
---

## Why it matters

In this lesson: base rate neglect, the framing effect, the prisoner's dilemma and opportunity framing.

These four ideas cause some of the most common exam mistakes and real-world errors. Each one is about context: how common something is, how options are described, what the other player will do, and what else you could do with the same money or time.

## The basic idea

**Base rate neglect** is ignoring how common something is when you judge a specific piece of evidence. Vivid evidence feels decisive, but if the thing it points to is rare, the evidence often points wrong.

The **framing effect** is choosing differently between identical options because of how they are described, such as "saves 200 of 600" versus "400 of 600 die". People tend to avoid risk when options are framed as gains and seek risk when they're framed as losses.

In a one-shot **prisoner's dilemma**, defecting is each player's best response whatever the other does, so rational players both defect and both end up worse than if they had cooperated.

**Opportunity framing** means comparing an option against the best alternative use of the same resources. Shoppers asked to pick between a pricier and a cheaper product choose the cheaper one more often when reminded that it "leaves you money to spend on other things", even though everyone already knows that. People tend to neglect opportunity costs unless prompted.

## How it works

Example: Daniel Kahneman and Amos Tversky's taxicab problem. A city's cabs are 85% Green and 15% Blue. A cab was in a hit-and-run at night, and a witness says it was Blue. Tested in the same conditions, the witness identifies colours correctly 80% of the time. Most people say the cab was probably Blue, around 80%. Work it out with 100 cabs: 15 are Blue, and the witness calls 12 of them Blue (80% of 15). 85 are Green, and the witness wrongly calls 17 of them Blue (20% of 85). That's 29 "Blue" calls, of which 12 are right: 12 / 29, about 41%. Even with the testimony, the cab was more likely Green, because Green cabs are so common.

## Watch out for

Don't treat the accuracy of evidence as the answer. "The witness is 80% reliable" and "there's an 80% chance the cab was Blue" are different statements. The second also depends on the base rate, and here the base rate wins.

## Questions

Type: short
Q: In the taxicab problem, what is the chance the cab was actually Blue?
A: About 41%
Also: 12/29 ; about 41 percent
Choices: About 80% ; About 15% ; About 59%
Why: 12 correct Blue calls out of 29 total Blue calls is about 41%.

Type: short
Q: In the taxicab problem, how many of 85 Green cabs does the witness wrongly call Blue?
A: 17
Also: seventeen
Choices: 12 ; 68 ; 3
Why: The witness errs 20% of the time, and 20% of 85 is 17.

Type: short
Q: What mistake do most people make on the taxicab problem?
A: They ignore that most cabs are Green
Also: base rate neglect ; ignoring the base rate
Choices: They overestimate the base rate ; They distrust the witness too much ; They add the probabilities
Why: The 85% Green base rate drags the answer well below the witness's accuracy.

Type: short
Q: Options framed as gains tend to make people do what?
A: Avoid risk
Also: play safe ; choose the sure thing
Choices: Seek risk ; Choose at random ; Refuse to choose
Why: Framed as losses, the same people tend to gamble instead.

Type: short
Q: Why do rational players defect in a one-shot prisoner's dilemma?
A: Defecting is the best response whatever the other does
Also: defection is dominant
Choices: Defecting gives the best joint result ; They expect to meet again ; Cooperating is impossible
Why: Each player's individual logic leads both to a worse outcome.

Type: short
Q: Reminding shoppers that a cheaper product "leaves money for other things" changes choices. What does that show?
A: People neglect opportunity costs unless prompted
Also: opportunity cost neglect
Choices: People can't do subtraction ; Prices don't matter ; Shoppers always pick the cheaper item
Why: The alternative use of money was obvious but not on their minds.

Type: order
Q: Put the steps for solving a base rate problem in order.
Items: Start from a round number of cases ; Split them using the base rate ; Apply the evidence's accuracy to each group ; Divide the true positives by all positives
Why: Counting cases makes Bayes' rule concrete and avoids swapping probabilities.

Type: explain
Q: Why is "the witness is 80% accurate" not the same as "the cab is 80% likely to be Blue"?
Model: Accuracy tells you how often the witness is right for a cab of a known colour, not how likely a cab is to be Blue given what the witness said. Because Green cabs are far more common, the witness's 20% errors on Green cabs produce more false "Blue" calls than the correct calls on the few Blue cabs. Combining the base rate with the accuracy gives about 41%, not 80%.
Why: The probability of the evidence given the cause is not the probability of the cause given the evidence.
