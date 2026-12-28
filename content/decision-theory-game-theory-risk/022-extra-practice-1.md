---
id: extra-practice-1
title: Practice: validity, modus ponens, ad hominem and expected value
unit: extra-practice
visuals: cmap:Valid vs sound ; Modus ponens ; Ad hominem ; Expected value ; Decision tree | links
photo_from: pre-course-logic-decision-theory/extra-practice-1
sources: Validity (logic), Wikipedia => https://en.wikipedia.org/wiki/Validity_(logic) ;; Ad hominem, Wikipedia => https://en.wikipedia.org/wiki/Ad_hominem ;; Lotto 6/49, Wikipedia => https://en.wikipedia.org/wiki/Lotto_6/49 ;; Expected value, Wikipedia => https://en.wikipedia.org/wiki/Expected_value
---

## Why it matters

In this lesson: valid versus sound arguments, modus ponens, ad hominem, expected value and decision trees.

This practice lesson brings together the logic and decision tools you use most. Being able to check an argument's form and price a gamble quickly will help you on exams and in everyday choices, from lottery tickets to job offers.

## The basic idea

An argument is **valid** when its conclusion must follow if the premises are true. It is **sound** when it is valid and the premises really are true. Validity is about structure; soundness adds truth.

**Modus ponens** is the basic valid step: if P then Q; P; therefore Q. Its look-alike, "if P then Q; Q; therefore P", is the fallacy of affirming the consequent.

**Ad hominem** attacks the person instead of the argument. It is a fallacy because a claim's truth doesn't depend on who says it, though a speaker's conflicts of interest can matter when you are relying on their testimony.

**Expected value** is the sum of each outcome times its probability. A **decision tree** lays out choices, chance events and payoffs in sequence, and you solve it from the end backward, computing expected values at chance points and picking the best branch at each choice.

## How it works

Example: In Canada's Lotto 6/49 you pick 6 numbers from 1 to 49. There are 13,983,816 possible combinations, so one ticket's chance of the jackpot is 1 in 13,983,816. If the jackpot were $5 million, the jackpot's contribution to a ticket's expected value would be $5,000,000 / 13,983,816, about 36 cents. Smaller prizes add a little more, but the expected value of a ticket is well below what it costs, which is how lotteries fund government programs. As a decision tree: one branch is "don't buy" with a payoff of $0; the other is "buy", with a chance node worth less than the ticket price. Folding back, "don't buy" wins on expected value. People still buy for the fun of hoping, which is a fair reason, but not a profitable one.

Now an argument: "If the jackpot is large, buying a ticket has positive expected value. The jackpot is large. So buying has positive expected value." The form is modus ponens and valid. It is not sound, because the first premise is false: even a large jackpot is often split among winners and usually doesn't overcome the odds.

## Watch out for

Don't call a valid argument true. Validity only guarantees that true premises would lead to a true conclusion. Check every premise before you accept the conclusion.

## Questions

Type: short
Q: How many possible combinations are there in Lotto 6/49?
A: 13,983,816
Also: 13983816 ; about 14 million
Choices: 49 ; 294 ; 1,000,000
Why: Choosing 6 numbers from 49 without order gives 13,983,816 combinations.

Type: short
Q: With a $5 million jackpot, about how much does the jackpot add to one ticket's expected value?
A: About 36 cents
Also: $0.36 ; 36 cents
Choices: About $5 ; About $3.60 ; About 3.6 cents
Why: $5,000,000 divided by 13,983,816 is about $0.36.

Type: short
Q: "If P then Q. P. Therefore Q." What is this form called?
A: Modus ponens
Also: affirming the antecedent
Choices: Modus tollens ; Affirming the consequent ; Denying the antecedent
Why: It is the most basic valid inference.

Type: short
Q: An argument has a valid form but a false premise. What is it?
A: Valid but unsound
Also: unsound
Choices: Sound ; Invalid ; Both valid and sound
Why: Soundness needs a valid form and true premises.

Type: short
Q: "Her budget plan can't work; she's never run a business." Which fallacy is this?
A: Ad hominem
Also: attacking the person
Choices: Straw man ; Modus ponens ; Equivocation
Why: It dismisses the plan by attacking the speaker, not the plan's numbers.

Type: short
Q: A bet pays $50 with probability 0.1, $10 with probability 0.3, and nothing otherwise. What is its expected value?
A: $8
Also: 8 ; 8 dollars
Choices: $60 ; $20 ; $5
Why: 0.1 x 50 = 5 and 0.3 x 10 = 3, for a total of $8.

Type: short
Q: At a decision node in a tree, what do you do?
A: Choose the branch with the best value
Also: pick the best option
Choices: Average all branches ; Multiply by probabilities ; Pick at random
Why: Averaging with probabilities happens at chance nodes; at decision nodes you choose.

Type: explain
Q: Why can buying a lottery ticket be a reasonable choice even though its expected value is below its price?
Model: Expected value measures only the average money return, and for a lottery ticket that average is a loss. But the cost of a ticket is small enough that losing it doesn't hurt, and some people value the entertainment of hoping. It becomes unreasonable when someone spends money they can't afford expecting to come out ahead.
Why: Expected value is a guide to money, not the only thing people care about.
