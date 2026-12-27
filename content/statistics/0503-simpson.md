---
id: simpson
title: Simpson's paradox and confounders
unit: relationships
visuals: photo:Simpson's paradox | cmap:Simpson's paradox ; Confounding variables ; Stratifying ; Aggregation ; Lurking variables
photo_from: probability-statistics-decision/sampling-correlation-cau-1
builds_on: regression
sources: Simpson's paradox, Wikipedia => https://en.wikipedia.org/wiki/Simpson%27s_paradox ;; Sex Bias in Graduate Admissions: Data from Berkeley, Science => https://www.science.org/doi/10.1126/science.187.4175.398
---

## Why it matters

In this lesson: Simpson's paradox, confounding variables, stratifying data, the kidney stone study and the Berkeley admissions case.

A treatment can do better in every group of patients and still look worse overall. That sounds impossible, but it happens in real medical, hiring and sports data. Simpson's paradox teaches you to ask how data were grouped before you trust any overall percentage.

## The basic idea

**Simpson's paradox** is when a trend that holds in each of several groups reverses, or vanishes, once the groups are combined. It is caused by a **confounding variable** that is spread unevenly across the groups being compared.

The fix is to **stratify**: compare like with like inside each group, then think hard about which comparison answers your real question.

## How it works

The overall rate for a treatment is a weighted average of its rates in each group, and the weights are how many of its cases fall in each group. If one treatment is mostly given to easy cases and the other mostly to hard cases, their overall rates mainly reflect case difficulty, not treatment quality.

Example: In 1986 Clive Charig and colleagues published a study in the BMJ comparing two treatments for kidney stones. Open surgery (A) succeeded in 81 of 87 small-stone cases (93 percent) and 192 of 263 large-stone cases (73 percent). A less invasive method (B) succeeded in 234 of 270 small-stone cases (87 percent) and 55 of 80 large-stone cases (69 percent). So A did better for small stones and for large stones. Yet overall, A succeeded in 273 of 350 cases (78 percent) and B in 289 of 350 (83 percent), so B looked better. The reason: doctors used A mostly on the harder large stones, which fail more often whatever the treatment. Stone size was the confounder.

The Berkeley case is the most famous example. In the fall of 1973, the University of California, Berkeley admitted about 44 percent of men who applied to graduate school, against about 35 percent of women. In 1975 the statistician Peter Bickel and colleagues analysed the data department by department in the journal Science. Most departments admitted women at similar or higher rates than men. Women had applied more often to very competitive departments that turned down most applicants of either sex, while men applied more to departments that accepted most applicants.

## Watch out for

Simpson's paradox does not mean the combined figure is always wrong and the split one always right. Which comparison is fair depends on the causal story. If a confounder like stone size affects both the choice of treatment and the outcome, split by it. If the variable is itself caused by the treatment, splitting by it can create a false picture.

## Questions

Type: short
Q: What is Simpson's paradox?
A: A trend in each group reverses when the groups are combined
Also: reversal on combining groups
Choices: A correlation with r near zero ; A sample too small to trust ; A result that cannot be replicated
Why: The overall figure tells a different story from every group.

Type: short
Q: What usually causes Simpson's paradox?
A: A confounding variable spread unevenly across groups
Also: a confounder ; a lurking variable
Choices: Rounding errors ; Too many decimal places ; A biased question
Why: The confounder shifts the weights in the overall average.

Type: short
Q: In the 1986 kidney stone study, which treatment had the higher success rate for both small and large stones?
A: Treatment A, open surgery
Also: A ; open surgery
Choices: Treatment B ; Both were equal ; Neither, it depended on the doctor
Why: A scored 93 percent on small stones and 73 percent on large stones, beating B in both.

Type: short
Q: Treatment B succeeded in 289 of 350 cases overall. About what is that rate?
A: About 83 percent
Also: 83% ; 82.6 percent
Choices: About 78 percent ; About 87 percent ; About 69 percent
Why: 289 divided by 350 is about 0.826.

Type: short
Q: What was the confounder in the kidney stone study?
A: Stone size
Also: size of the stone ; the difficulty of the case
Choices: Patient age ; Hospital location ; Year of treatment
Why: A was used mostly on large stones, which have lower success with any treatment.

Type: short
Q: Why did Berkeley appear to favour men in 1973 graduate admissions?
A: Women applied more to highly competitive departments
Also: women applied to departments with low admission rates
Choices: Women submitted fewer documents ; Men had higher grades in every department ; Women applied later
Why: Within most departments, women did as well or better.

Type: explain
Q: How can a hospital have better survival rates than its rival in every type of surgery but a worse overall rate?
Model: If the first hospital takes on far more high-risk surgeries, its overall rate is weighted toward cases where survival is lower for everyone. The rival looks better overall only because its mix of patients is easier, not because it treats any group better.
Why: The overall rate mixes treatment quality with case mix.
