---
id: p-hacking
title: Data dredging, p-hacking and the replication crisis
unit: inference
visuals: photo:Data dredging | cmap:Multiple comparisons ; p-hacking ; Publication bias ; Replication crisis ; Pre-registration
photo_from: pre-course-statistics-probabilit/core-ideas-iii-4
builds_on: hypothesis-tests
sources: Data dredging, Wikipedia => https://en.wikipedia.org/wiki/Data_dredging ;; Replication crisis, Wikipedia => https://en.wikipedia.org/wiki/Replication_crisis ;; Publication bias, Wikipedia => https://en.wikipedia.org/wiki/Publication_bias ;; Significant (xkcd 882) => https://xkcd.com/882/
---

## Why it matters

In this lesson: multiple testing, data dredging, p-hacking, publication bias, the replication crisis and pre-registration.

Many published findings, especially in psychology and nutrition, have failed when other scientists tried to repeat them. The reasons are mostly statistical, not fraud. Knowing them makes you a much sharper reader of "scientists discover" headlines.

## The basic idea

Test enough things and some will look significant by luck. Each test of a non-existent effect at the 0.05 level has a 5 percent chance of a false positive. Run 20 such tests and you expect about one, and the chance of at least one is 1 - 0.95^20, about 64 percent. **Data dredging** means searching through many variables or subgroups until something "works".

**P-hacking** is adjusting an analysis until p dips under 0.05: dropping awkward data points, adding or removing control variables, trying several outcome measures, or checking results as they come in and stopping the moment they look good. Each choice can seem reasonable on its own, and researchers often do it without meaning to deceive anyone.

## How it works

**Publication bias** amplifies the problem. Journals have long favoured exciting positive results, so studies that found nothing tend to stay in file drawers. The published record then shows the lucky hits and hides the misses, which makes effects look bigger and more reliable than they are.

Example: In 2015 the Open Science Collaboration, a group of about 270 researchers led by Brian Nosek, tried to repeat 100 studies published in three leading psychology journals in 2008. About 97 percent of the original studies had reported significant results. In the repeats, only about 36 percent did, and the average effect size was roughly half the original. The project became a landmark of what is now called the **replication crisis**.

The cartoonist Randall Munroe captured the idea in an xkcd comic called "Significant". Scientists find no link between jelly beans and acne, so they test 20 colours one at a time. Green comes up with p < 0.05, and the headline reads "Green jelly beans linked to acne". One hit in 20 tests is exactly what chance predicts.

The remedies are simple to state. **Pre-registration** means publishing the hypothesis and analysis plan before collecting data, so nobody can quietly change them afterward. Larger samples, corrections for multiple tests and journals that publish null results all help.

## Watch out for

Be most wary of a single study reporting a surprising link, especially about diet or behaviour, and especially when it highlights one subgroup ("but only in women over 50"). Ask how many things were tested, and wait for someone else to replicate it.

## Questions

Type: short
Q: If you run 20 tests of effects that do not exist at the 0.05 level, how many false positives do you expect?
A: About 1
Also: one
Choices: None ; About 5 ; About 10
Why: 20 x 0.05 = 1.

Type: short
Q: About what is the chance of at least one false positive in 20 such tests?
A: About 64 percent
Also: 64% ; about two-thirds
Choices: About 5 percent ; About 20 percent ; About 100 percent
Why: 1 - 0.95^20 is about 0.64.

Type: short
Q: What is p-hacking?
A: Adjusting an analysis until the result becomes significant
Also: tweaking the analysis to get p under 0.05
Choices: Faking data from scratch ; Publishing the same study twice ; Using a very large sample
Why: Small choices about data and tests can push p under 0.05 without any real effect.

Type: short
Q: Why does publication bias make effects look bigger than they are?
A: Studies that found nothing often go unpublished
Also: null results stay in the drawer ; journals favour positive results
Choices: Journals round numbers up ; Reviewers add data ; Big studies are rejected
Why: Readers see the lucky hits and not the misses.

Type: short
Q: In the 2015 Open Science Collaboration project, about what share of 100 psychology studies replicated with significant results?
A: About 36 percent
Also: 36% ; about a third
Choices: About 90 percent ; About 64 percent ; About 5 percent
Why: About 97 percent of originals were significant, but only about 36 percent of repeats.

Type: short
Q: What is pre-registration?
A: Publishing the hypothesis and analysis plan before collecting data
Also: stating the plan in advance
Choices: Signing up participants early ; Registering a patent ; Submitting results to two journals
Why: It stops researchers changing the analysis after seeing the data.

Type: explain
Q: In the jelly bean comic, why is the green jelly bean result almost certainly a fluke?
Model: The scientists ran 20 separate tests at the 0.05 level, so about one false positive was expected even if no colour causes acne. Reporting only the one that hit, without the 19 that missed, turns ordinary chance into a fake discovery.
Why: Multiple testing without correction manufactures significant results.
