---
id: reasoning-under-uncertai-1
title: Monty Hall, birthdays, trials and expected-value decisions
unit: reasoning-under-uncertai
visuals: cmap:Randomized trials ; Birthday problem ; Monty Hall ; Expected value decisions | links
sources: Monty Hall problem, Wikipedia => https://en.wikipedia.org/wiki/Monty_Hall_problem ;; Birthday problem, Wikipedia => https://en.wikipedia.org/wiki/Birthday_problem ;; Randomized controlled trial, Wikipedia => https://en.wikipedia.org/wiki/Randomized_controlled_trial ;; Expected utility hypothesis, Wikipedia => https://en.wikipedia.org/wiki/Expected_utility_hypothesis
---

## Why it matters

In this lesson: randomized trials, the birthday problem, the Monty Hall problem and decisions based on expected value.

These four ideas show the same lesson from different angles: careful counting beats intuition. They come up in job interviews, game shows, medicine and everyday choices like whether to buy insurance.

## The basic idea

**Randomized trials** are the gold standard for showing cause and effect. Assigning a treatment by chance balances every other factor, measured or not, so a difference in outcomes can be traced to the treatment.

The **birthday problem** shows how intuition misses combinations. With just 23 people, there is about a 50 percent chance two share a birthday, because 23 people make 253 pairs.

For **expected-value decisions**, multiply each payoff by its probability and add them up, then compare options. But also weigh risk: a choice with a slightly lower expected value may be wiser if it avoids a loss you could not survive. That is why buying home insurance can make sense even though the insurer expects to profit.

The **Monty Hall problem** comes from the US game show *Let's Make a Deal*. There are three doors: one hides a car, two hide goats. You pick a door. The host, who knows where the car is, opens one of the other doors to show a goat and offers you a switch. You should switch: it wins two-thirds of the time.

## How it works

Example: In 1990 Marilyn vos Savant answered the Monty Hall question in her *Parade* magazine column and said to switch. She received thousands of letters, many from people with PhDs, insisting she was wrong. She was right. Count the cases. Your first pick is the car with probability 1/3, so sticking wins 1/3 of the time. With probability 2/3 your first pick is a goat; then the host must open the other goat door, and the remaining door is the car. So switching wins 2/3 of the time. Picture 100 doors: you pick one, the host opens 98 goat doors and leaves one closed. Your first pick still has a 1-in-100 chance; the other door has 99 in 100.

## Watch out for

The Monty Hall answer depends on the host knowing where the car is and always opening a goat door. If the host opened a door at random and happened to show a goat, switching and staying would each win half the time. The host's knowledge is what moves the probability.

## Questions

Type: short
Q: In the Monty Hall problem, how often does switching win?
A: Two-thirds of the time
Also: 2/3 ; two thirds ; 67 percent
Choices: One-third of the time ; Half the time ; Every time
Why: Switching wins whenever your first pick was a goat, which happens 2/3 of the time.

Type: short
Q: Which columnist correctly answered the Monty Hall problem in Parade in 1990?
A: Marilyn vos Savant
Also: vos Savant
Choices: Ann Landers ; Martin Gardner ; Dear Abby
Why: Thousands of readers wrote to say she was wrong, but switching does win 2/3 of the time.

Type: short
Q: What must be true of the host for switching to win 2/3 of the time?
A: The host knows where the car is and always shows a goat
Also: the host knows where the car is ; the host always opens a goat door
Choices: The host opens a door at random ; The host never offers a switch ; The host picks your door for you
Why: The host's knowledge is what gives the remaining door its 2/3 chance.

Type: short
Q: With 100 doors, after the host opens 98 goat doors, what is the chance the other closed door has the car?
A: 99 in 100
Also: 99% ; 99/100
Choices: 1 in 100 ; 1 in 2 ; 1 in 98
Why: Your first pick keeps its 1/100 chance; the rest goes to the other door.

Type: short
Q: How many people give about a 50 percent chance of a shared birthday?
A: 23
Choices: 50 ; 183 ; 12
Why: 23 people form 253 pairs, each a chance for a match.

Type: short
Q: Option A pays $100 for sure. Option B pays $250 with probability 0.5 and nothing otherwise. What is B's expected value?
A: $125
Also: 125
Choices: $250 ; $100 ; $50
Why: 0.5 × $250 = $125, which beats A on average, though B is riskier.

Type: short
Q: Why can buying home insurance be sensible even though its expected value is negative?
A: It protects against a loss you could not afford
Also: it avoids ruin ; it reduces risk
Choices: Insurers always lose money ; Its expected value is really positive ; It guarantees a profit
Why: Avoiding a catastrophic loss can be worth paying a little more on average.

Type: explain
Q: Why does the host opening a goat door make switching better, when it seems to leave two equal doors?
Model: Your first pick had a 1/3 chance and nothing the host does changes that, because he can always find a goat to show. The 2/3 chance that the car was behind one of the other two doors now sits entirely on the one door he left closed. The doors are not equal, because the host chose which one to open using his knowledge.
Why: Information from someone who knows the answer is not random.
