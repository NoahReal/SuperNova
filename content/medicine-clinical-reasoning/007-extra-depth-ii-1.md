---
id: extra-depth-ii-1
title: Thinking in probabilities: base rates, PPV and Hickam's dictum
unit: extra-depth-ii
visuals: cmap:Sensitivity ; Specificity ; PPV ; Base rate ; Differential ; Occam ; Red flag | links
sources: Hickam's dictum, Life in the Fast Lane => https://litfl.com/hickams-dictum/ ;; Reckoning with risk, Plus Magazine => https://plus.maths.org/reckoning-risk ;; Third International Consensus Definitions for Sepsis, Washington University => https://profiles.wustl.edu/en/publications/the-third-international-consensus-definitions-for-sepsis-and-sept/
---

## Why it matters

In this lesson: base rates, sensitivity and specificity, PPV, the differential, Occam's razor, Hickam's dictum and red flags.

Diagnosis is a chain of bets made with incomplete information. The best clinicians aren't the ones who know the rarest diseases. They're the ones who start from sensible odds, update them properly and know when to stop trusting a tidy answer. This is general education, not medical advice.

## The basic idea

Start with the **base rate**: how common the disease is among people like this patient. That's your probability before testing. A test result then moves it up or down. How far it moves depends on **sensitivity** (how many sick people test positive) and **specificity** (how many healthy people test negative).

A strong test can't rescue a tiny starting probability in one step. That is the idea behind the medical saying, "When you hear hoofbeats, think horses, not zebras."

## How it works

Run the numbers. Suppose a disease affects 1 in 1,000 people, and a test has 99% sensitivity and 99% specificity. Test 100,000 people:

- 100 have the disease, and 99 of them test positive.
- 99,900 don't, and 1% of them, 999, test positive as well.
- PPV = 99 / (99 + 999) = 9%.

Now test only people whose symptoms put their odds at 1 in 2. The same test gives a PPV of 99%. That's why clinicians take a history first: it raises the starting probability, and a positive result then means something.

The list of candidates is the **differential diagnosis**, ordered by likelihood and by danger. **Red flags** can push an unlikely cause to the top. Sudden "worst ever" headache or unexplained weight loss are examples. They don't prove a serious disease, but they change how fast you look.

Two rules of thumb pull in opposite directions. **Occam's razor** prefers one explanation for everything. **Hickam's dictum**, credited to the American physician John Hickam, answers that patients can have as many diseases as they please.

Example: In 2004 the New England Journal of Medicine discussed a 60-year-old woman with a weakened immune system who was short of breath. One cause was found: *Pneumocystis* pneumonia, a lung infection seen in people with low immunity. It fit neatly. But she also had a pulmonary embolism, a clot in the lung. Stopping at the first answer would have left the second untreated.

## Watch out for

Don't turn base rates into an excuse. "It's rare" lowers the odds, but the cost of missing it still counts. A 2% chance of something fatal and treatable may deserve a test before a 60% chance of something mild. Likelihood and danger are two separate questions, so ask both.

## Questions

Type: short
Q: What does the base rate tell a clinician?
A: How common the disease is before any test result
Choices: How accurate the test is ; How severe the disease will become ; How many tests have been ordered
Why: It is the starting probability that a test result then adjusts.

Type: short
Q: A disease affects 1 in 1,000 people. A 99% sensitive, 99% specific test is positive in someone picked at random. Roughly how likely is the disease?
A: 9%
Also: about 9%
Choices: 99% ; 50% ; 1%
Why: Among 100,000 people there are 99 true positives and 999 false ones, so 99 out of 1,098.

Type: short
Q: Using that same test, why is a positive more convincing in a patient with typical symptoms?
A: Symptoms raise the probability of disease before the test
Choices: Symptoms raise the specificity of the test ; Symptoms make false positives impossible ; Symptoms lower the prevalence
Why: The test hasn't changed. The starting odds have, and PPV follows them.

Type: short
Q: Which rule says a patient may have several diseases at once?
A: Hickam's dictum
Choices: Occam's razor ; Bayes' rule ; The Hippocratic oath
Why: It's the counterweight to Occam's razor, which favours a single explanation.

Type: short
Q: What does a red flag symptom do?
A: It signals that a serious cause needs to be checked quickly
Choices: It confirms a serious disease ; It rules out common causes ; It shows the treatment is failing
Why: Red flags change urgency. They don't settle the diagnosis.

Type: short
Q: How is a differential diagnosis usually ordered?
A: By likelihood and by danger
Choices: Alphabetically ; By the cost of treatment ; By how recently each disease was discovered
Why: A less likely cause can rank high when missing it would be disastrous.

Type: explain
Q: In the 2004 case, one diagnosis already explained the woman's breathlessness. Why was it still right to keep looking?
Model: One finding that fits doesn't prove nothing else is wrong, especially in a patient whose weak immune system and illness raise several risks at once. Hickam's dictum reminds clinicians that diseases can coexist, and here a clot in the lung was present along with the infection. Each needed its own treatment.
Why: A tidy single answer can hide a second dangerous one.
