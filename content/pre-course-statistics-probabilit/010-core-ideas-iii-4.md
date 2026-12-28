---
id: core-ideas-iii-4
title: Confounding, bias, p-hacking and effect size
unit: core-ideas-iii
visuals: photo:Data dredging | links
builds_on: core-ideas-iii-3
sources: 1.4 Experimental Design and Ethics, OpenStax Statistics => https://openstax.org/books/statistics/pages/1-4-experimental-design-and-ethics ;; Risks and Benefits of Estrogen Plus Progestin in Healthy Postmenopausal Women (JAMA, 2002), McGill University copy => https://jhanley.biostat.mcgill.ca/c609/material/hrtJama2002.pdf ;; Do We Really Know What Makes Us Healthy? (New York Times, 2007), McGill University copy => https://www.mcgill.ca/cancerepi/files/cancerepi/taubes-nytimes-sept2007.pdf
---

## Why it matters

In this lesson: confounding, observational studies, types of bias, data ethics, p-hacking and effect size.

Bad study design can fool experts for decades. Knowing how to spot a confounder or a fishing expedition protects you from headlines like "coffee cuts cancer risk" and from business decisions built on wishful analysis.

## The basic idea

How a study is designed matters more than how fancy its math is.

A **confounding variable** is related to both the supposed cause and the outcome, so it can create or hide a link. In an **observational study**, researchers only watch what people already do; the groups may differ in many ways besides the one being studied. In a **randomized experiment**, chance decides who gets the treatment, which balances confounders on average.

**Bias** is systematic error. **Selection bias** comes from who gets into the sample; **nonresponse bias** from the people who do not answer differing from those who do; **response bias** from leading questions or people shading the truth.

## How it works

**P-hacking** means trying many analyses, subgroups or outcomes until one comes out with p < 0.05, then reporting only that one. With 20 independent tests of effects that do not exist, at alpha = 0.05 the chance of at least one false positive is 1 - 0.95 to the power 20, about 0.64. That is better than even odds of a "finding" from pure noise. **Data ethics** asks researchers to plan analyses in advance, report everything they tried, protect privacy and get informed consent.

**Effect size** reports how big a difference is, not just whether it is significant: for example, a drop of 3 mmHg in blood pressure, or a difference of 0.2 standard deviations.

Example: Observational studies in the 1980s and 1990s found that women taking hormone therapy after menopause had less heart disease. But women who chose hormones also tended to be wealthier, more educated and more health-conscious. The Women's Health Initiative then randomly assigned 16,608 women to estrogen plus progestin or a placebo. In 2002 that trial was stopped early: the hormone group had more heart disease and breast cancer, not less. Healthy habits had been a confounder.

## Watch out for

A huge observational study is still observational. Size shrinks random error but does nothing about confounding. Only randomization, or very careful adjustment for known confounders, addresses it, and adjustment cannot handle confounders nobody measured.

## Questions

Type: short
Q: Coffee drinkers in a study have more lung cancer. Smokers drink more coffee. What is smoking here?
A: A confounding variable
Also: confounder ; a lurking variable
Choices: A response variable ; A random error ; An outcome of coffee
Why: Smoking is linked to both coffee drinking and lung cancer.

Type: short
Q: What is the key difference between an observational study and an experiment?
A: In an experiment, researchers assign the treatment
Also: random assignment ; the researcher controls who gets the treatment
Choices: Experiments always use larger samples ; Observational studies use no data ; Experiments are never ethical
Why: Assignment, ideally random, is what lets experiments show cause.

Type: short
Q: A survey mailed to 5,000 people gets 400 replies, mostly from people with strong opinions. What bias is this?
A: Nonresponse bias
Also: non-response bias ; voluntary response bias
Choices: Confounding ; Measurement error ; Survivorship bias
Why: The people who answered differ from those who did not.

Type: short
Q: A researcher tests 30 outcomes and reports only the one with p = 0.04. What is this called?
A: P-hacking
Also: data dredging ; fishing
Choices: Stratified sampling ; Blinding ; Random assignment
Why: Testing many things makes a false positive likely, and hiding the rest misleads readers.

Type: short
Q: About how many women did the Women's Health Initiative hormone trial randomly assign?
A: About 16,600
Also: 16,608 ; about 16,000
Choices: About 160 ; About 1.6 million ; About 1,600
Why: The large randomized trial overturned the observational findings in 2002.

Type: short
Q: Why should researchers report an effect size alongside a p-value?
A: It shows how big the effect is
Also: magnitude ; size of the effect
Choices: It proves the effect is causal ; It replaces the need for a sample ; It makes the p-value smaller
Why: A significant result can still be too small to matter.

Type: explain
Q: Why did observational studies suggest hormone therapy protected the heart when the randomized trial found the opposite?
Model: Women who chose hormone therapy tended to be healthier, wealthier and more careful about their health, which itself lowers heart disease. That confounder made hormones look protective. Random assignment balanced those traits between groups and revealed the therapy's real effect.
Why: Randomization removes the self-selection that creates confounding.
