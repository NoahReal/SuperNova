---
id: extra-practice-1
title: Practice: testing arguments and pricing choices
unit: extra-practice
visuals: cmap:Valid vs sound ; Modus ponens ; Ad hominem ; Expected value ; Decision tree | links
sources: Validity and Soundness, Internet Encyclopedia of Philosophy => https://iep.utm.edu/val-snd ;; Fallacies, Internet Encyclopedia of Philosophy => https://iep.utm.edu/fallacy/ ;; Expected value, Wikipedia => https://en.wikipedia.org/wiki/Expected_value
---

## Why it matters

In this lesson: Valid vs sound, Modus ponens, Ad hominem, Expected value and Decision tree.

You have met these ideas already. Here you practise using them on problems that are a little messier, because real arguments don't come labelled and real choices have more than one step.

## The basic idea

Use a fixed routine for arguments:

1. Find the conclusion. Look for "so", "therefore" or "that's why".
2. List the premises.
3. Ask whether the conclusion must follow if the premises are true. That is **validity**.
4. Ask whether the premises are true. A valid argument that passes is **sound**.

And one for choices:

1. Draw your decisions as squares and chance events as circles.
2. Put a payoff at every tip and a probability on every chance branch. The probabilities leaving one circle must add up to 1.
3. Work from right to left, averaging at circles and picking the best at squares.

## How it works

Try the first routine. "Anyone who trains daily improves. Leo improved. So Leo trains daily." The form is: if A then B; B; so A. That is affirming the consequent, so it is invalid, even if Leo does train daily. Change the second line to "Leo trains daily" and the conclusion to "Leo improved", and you have **modus ponens**, which is valid. Whether it is sound depends on whether daily training really does help everyone.

A common dodge is **ad hominem**: "Leo's coach sells training plans, so ignore his argument." His interest is a good reason to check his facts. It is not a reason to say the argument fails.

Example: Sam runs a food stall and must choose tonight between an outdoor festival and an indoor market. The market earns a sure $600. At the festival Sam earns $1,000 if it is dry, with probability 0.6, and $100 if it rains, with probability 0.4. The festival is worth 0.6 × 1,000 + 0.4 × 100 = $640, so it wins by $40. Now add a step. Suppose Sam could wait until morning, when the forecast will be certain, and still book either one. On dry days Sam picks the festival for $1,000, and on wet days the market for $600. That averages 0.6 × 1,000 + 0.4 × 600 = $840. Waiting is worth $840 minus $640, or $200. If the market charges $50 to hold the spot, paying it is a good deal.

## Watch out for

A tree is only as good as its probabilities. Before you trust the answer, change one of them and see if the choice flips. Here, if the chance of dry weather falls below about 56%, the sure $600 wins.

Expected value also leaves out how you feel about risk. If Sam can't afford a $100 night, the market may still be the better choice.

## Questions

Type: short
Q: "Anyone who trains daily improves. Leo improved. So Leo trains daily." Is this valid?
A: No, it affirms the consequent
Also: no ; invalid ; affirming the consequent
Choices: Yes, it is modus ponens ; Yes, it is modus tollens ; No, because the first premise is false
Why: Leo could have improved for another reason, so the premises don't force the conclusion.

Type: short
Q: Which second premise turns "anyone who trains daily improves" into modus ponens?
A: Leo trains daily
Choices: Leo improved ; Leo did not improve ; Leo does not train daily
Why: Modus ponens affirms the "if" part and concludes the "then" part.

Type: short
Q: An argument is valid and you find that its conclusion is false. What must be true?
A: At least one premise is false
Also: a premise is false ; one of the premises is false
Choices: All the premises are false ; The argument is actually sound ; The conclusion contradicts itself
Why: True premises in a valid argument can never lead to a false conclusion.

Type: short
Q: Festival income is $1,000 with probability 0.6 and $100 with probability 0.4. What is the expected value?
A: $640
Also: 640
Choices: $550 ; $600 ; $1,100
Why: 0.6 × 1,000 is 600 and 0.4 × 100 is 40.

Type: short
Q: If Sam can choose after seeing the weather, the average rises from $640 to $840. What is the most Sam should pay for that chance, on average?
A: $200
Also: 200
Choices: $40 ; $240 ; $840
Why: Information is worth the improvement it makes to your decision and no more.

Type: short
Q: What must be true of the probabilities on the branches leaving a single chance circle?
A: They add up to 1
Also: they sum to 1 ; they add to 100%
Choices: They are all equal ; They are all above 0.5 ; They multiply to 1
Why: Exactly one of the branches will happen, so together they cover every possibility.

Type: explain
Q: A columnist writes that a scientist's climate paper is wrong because the scientist flies often. What is wrong with this, and what would be a fair criticism?
Model: Flying often has no bearing on whether the paper's data and reasoning are right, so this is an ad hominem. It might show that the scientist does not live by the conclusion, which is a different point. A fair criticism would look at the evidence, the method or the logic of the paper.
Why: An argument stands or falls on its reasons, whoever gives them.
