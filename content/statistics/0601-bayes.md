---
id: bayes
title: Base rates and Bayes' theorem
unit: decisions
visuals: photo:False positives and false negatives | cmap:Base rate ; False positives ; Bayes' theorem ; Prior and posterior ; Updating beliefs
photo_from: probability-statistics-decision/base-rates-bayes-2
builds_on: experiments
sources: Bayes' theorem, Wikipedia => https://en.wikipedia.org/wiki/Bayes%27_theorem ;; Base rate fallacy, Wikipedia => https://en.wikipedia.org/wiki/Base_rate_fallacy ;; Sally Clark, Wikipedia => https://en.wikipedia.org/wiki/Sally_Clark
---

## Why it matters

In this lesson: base rates, false positives, Bayes' theorem, natural frequencies and the prosecutor's fallacy.

A test that is 99 percent accurate says you have a rare disease. The chance you really have it can be under 10 percent. Understanding why is one of the most useful things statistics can teach you, for medicine, courtrooms, spam filters and everyday judgement.

## The basic idea

The **base rate** is how common something is before any test or evidence. When a condition is rare, even an accurate test produces more false positives than true positives, simply because there are so many more healthy people for it to be wrong about.

**Bayes' theorem**, named after the 18th-century English minister Thomas Bayes, says how to update a belief when new evidence arrives. Your belief afterward (the **posterior**) depends on your belief before (the **prior**) and on how much more likely the evidence is if the belief is true than if it is false. Strong evidence can still leave a low posterior if the prior was very low.

## How it works

The easiest way to do Bayes is with counts, called **natural frequencies**. Say a disease affects 1 in 1,000 people. A test catches 99 percent of real cases and wrongly flags 1 percent of healthy people. Picture 100,000 people tested. About 100 have the disease, and 99 of them test positive. The other 99,900 are healthy, and 1 percent of them, 999, test positive too. That makes 99 + 999 = 1,098 positives, of whom only 99 are sick: 99 / 1,098 is about 9 percent.

That is why a positive screening result for a rare condition is followed by a second, different test. It is also why doctors care about who is tested: among people with symptoms, the base rate is far higher and a positive result means much more.

Example: In 1999 Sally Clark, an English solicitor, was convicted of murdering her two baby sons. The paediatrician Roy Meadow told the court that the chance of two cot deaths (sudden infant death) in a family like hers was 1 in 73 million. He got that by squaring 1 in 8,543 (8,543 x 8,543 is about 73 million), treating the deaths as independent, even though genetic and household factors can make a second death more likely. Worse, the number answered the wrong question. Double murder of infants is also extremely rare, and the court needed to compare the two explanations, not just call one of them unlikely. The Royal Statistical Society publicly criticised the evidence in 2001, and her conviction was overturned in 2003.

## Watch out for

The commonest mistake is confusing "the chance of this evidence if innocent" with "the chance of innocence given this evidence", known as the prosecutor's fallacy. The same mix-up makes people read a 99 percent accurate test as a 99 percent chance of disease. Converting to counts, "99 out of 1,098", makes the right answer much easier to see.

## Questions

Type: short
Q: What is a base rate?
A: How common something is before any test or evidence
Also: prior frequency ; prevalence
Choices: The accuracy of a test ; The rate of false negatives ; The share of positive results
Why: Every Bayes calculation starts from it.

Type: short
Q: A disease affects 1 in 1,000. Among 100,000 people, how many have it?
A: 100
Also: one hundred
Choices: 1,000 ; 10 ; 99,900
Why: 100,000 / 1,000 = 100.

Type: short
Q: The test wrongly flags 1 percent of the 99,900 healthy people. How many false positives is that?
A: 999
Also: about 1,000
Choices: 99 ; 9,990 ; 1
Why: 1 percent of 99,900 is 999, ten times the number of true positives.

Type: short
Q: With 99 true positives and 999 false positives, what share of positive results are real?
A: About 9 percent
Also: 9% ; 99 out of 1,098
Choices: About 99 percent ; About 50 percent ; About 1 percent
Why: 99 / 1,098 is about 0.09.

Type: short
Q: In Bayes' theorem, what is the posterior?
A: Your updated belief after seeing the evidence
Also: updated probability ; belief after evidence
Choices: Your belief before any evidence ; The accuracy of the evidence ; The base rate
Why: The prior is updated by the evidence to give the posterior.

Type: short
Q: How did Roy Meadow reach his figure of 1 in 73 million in the Sally Clark case?
A: He squared 1 in 8,543, treating the two deaths as independent
Also: squared the odds of one cot death
Choices: He added up national death rates ; He used Bayes' theorem correctly ; He took it from a medical trial
Why: Family factors mean the deaths were not independent, so squaring was wrong.

Type: explain
Q: Why should a doctor treat a positive result differently in a patient with symptoms than in a random screening?
Model: Among people with symptoms the base rate of the disease is much higher, so far more of the positive results are true positives. In random screening the disease is rare, and most positives come from the small false-positive rate applied to many healthy people.
Why: The same test gives a different posterior when the prior changes.
