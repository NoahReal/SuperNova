---
id: deep-dive-more-clinical-1
title: Reading test results and trial claims with numbers
unit: deep-dive-more-clinical
visuals: photo:Randomized controlled trial | links
sources: How accurate are rapid antigen tests for COVID-19?, Cochrane => https://www.cochrane.org/CD013705/INFECTN_how-accurate-are-rapid-antigen-tests-diagnosing-covid-19 ;; ISIS-2, Wiki Journal Club => https://www.wikijournalclub.org/wiki/ISIS-2 ;; Antimicrobial resistance, World Health Organization => https://who.int/news-room/fact-sheets/detail/antimicrobial-resistance
---

## Why it matters

In this lesson: sensitivity, specificity, positive predictive value, randomised trials, the placebo effect, absolute vs relative risk and adverse events.

During the pandemic, millions of people held a test strip and wondered how much to trust it. The answer depends on more than the test. It depends on how common the infection is around you, and you can work that out with simple arithmetic. This is general education, not medical advice.

## The basic idea

A test result doesn't give you certainty. It shifts a probability you already had.

**Sensitivity** tells you how many infected people the test catches. When it is high, a negative result is reassuring. **Specificity** tells you how many uninfected people it clears. When it is high, a positive result carries weight. Both describe the test. The **positive predictive value** (PPV) describes your result, and it moves with **prevalence**, the share of tested people who really have the disease.

## How it works

Example: Cochrane pooled studies of rapid COVID-19 antigen tests. When people without symptoms were tested widely, average sensitivity was 53% and specificity 99.6%. Picture 10,000 such people with a prevalence of 0.5%, so 50 are infected. The test finds about 27 of them and misses about 23. Of the 9,950 who aren't infected, 0.4%, about 40, test positive anyway. Total positives: 67, of which 27 are real, so the PPV is about 40%. Now raise prevalence to 10%. There are 530 true positives and 36 false ones, and the PPV jumps to 94%. Same strip, very different meaning.

Treatment claims need the same care:

- **Randomised trials** use chance to form groups, which balances factors nobody measured.
- The **placebo effect** is improvement that comes from expecting to improve. Giving the comparison group a look-alike treatment lets researchers subtract it.
- **Relative risk** can make a small gain sound large. A drop from 2 in 10,000 to 1 in 10,000 is "50% lower," yet it helps 1 person in 10,000.
- **Adverse events** are recorded because a benefit means little without the harms beside it. A harm that strikes 1 in 10,000 may never show up in a trial of 1,000 people, so monitoring continues after approval.

One claim fails before any numbers: antibiotics for a virus. They act on bacteria, so a cold gets the side effects and no benefit.

## Watch out for

Don't read specificity as PPV. "99.6% specific" sounds like "99.6% sure," but in the low-prevalence example most positives were false. Always ask, "How common is this in people like me?" And notice the 23 missed cases: with a sensitivity near 50%, a single negative test doesn't rule infection out.

## Questions

Type: short
Q: Which measure tells you how many uninfected people a test correctly clears?
A: Specificity
Choices: Sensitivity ; Prevalence ; Positive predictive value
Why: Specificity looks only at people without the disease.

Type: short
Q: Out of 200 infected people, a test is positive for 106. What is its sensitivity?
A: 53%
Choices: 47% ; 94% ; 106%
Why: Sensitivity is true positives over everyone infected: 106 divided by 200.

Type: short
Q: Same test, but the infection becomes much more common. What happens to the positive predictive value?
A: It rises
Also: goes up ; increases
Choices: It falls ; It stays the same ; It becomes equal to the specificity
Why: With more real cases, true positives make up a larger share of all positives.

Type: short
Q: In a group of 10,000 people, a test gives 27 true positives and 40 false positives. What is the PPV?
A: About 40%
Also: 40%
Choices: About 99.6% ; About 53% ; About 67%
Why: 27 divided by 67 is about 0.40.

Type: short
Q: A drug cuts a risk from 2 in 10,000 to 1 in 10,000. What is the absolute risk reduction?
A: 1 in 10,000
Choices: 50% ; 1 in 2 ; 2 in 10,000
Why: The 50% figure is the relative reduction. The absolute drop is what each person can expect to gain.

Type: short
Q: Why can a trial with 1,000 people miss a serious side effect?
A: The side effect may be too rare to appear in a group that small
Choices: Trials do not record side effects ; Randomisation hides side effects ; Side effects occur only in the placebo group
Why: A harm affecting 1 in 10,000 people would probably not appear at all, so monitoring goes on after approval.

Type: explain
Q: A friend without symptoms tests positive with a 99.6% specific test at a time when the infection is rare. Why might the result still be wrong?
Model: Specificity only says how often uninfected people test negative. When the infection is rare, nearly everyone tested is uninfected, so even a 0.4% error rate can produce more false positives than there are true cases. A second, more accurate test would settle it.
Why: The meaning of a positive depends on prevalence as well as on the test.
