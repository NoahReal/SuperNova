---
id: core-ideas-iii-4
title: Confounding, observational studies, bias and honest reporting
unit: core-ideas-iii
visuals: photo:Data dredging | links
builds_on: core-ideas-iii-3
photo_from: pre-course-statistics-probabilit/core-ideas-iii-4
sources: Women's Health Initiative, Wikipedia => https://en.wikipedia.org/wiki/Women%27s_Health_Initiative ;; Confounding, Wikipedia => https://en.wikipedia.org/wiki/Confounding ;; Participation bias, Wikipedia => https://en.wikipedia.org/wiki/Participation_bias ;; Data dredging, Wikipedia => https://en.wikipedia.org/wiki/Data_dredging
---

## Why it matters

In this lesson: confounding, observational studies, types of bias, data ethics, p-hacking and effect size.

Most data you see in business and the news are observational: nobody randomly assigned anything. Knowing how those data can mislead, and how analysts can mislead with them, protects your decisions and your credibility.

## The basic idea

A **confounding variable** is a third factor linked to both the supposed cause and the effect, creating an association that is not causal. In an **observational study**, researchers watch what people already do instead of assigning treatments, so the groups may differ in many ways besides the one being studied. Only randomization reliably balances confounders, including ones nobody thought to measure.

Bias comes in several types. **Selection bias** arises from how the sample is chosen. **Nonresponse bias** occurs when people who answer differ from those who do not. **Response bias** comes from leading questions or people giving answers they think sound good.

**Data ethics** covers consent, privacy and honest reporting. **P-hacking**, trying many analyses until one gives p < 0.05 and reporting only that one, produces false discoveries. Preregistering the analysis plan and reporting every test helps prevent it. Always report **effect size** with significance, since large samples make tiny effects significant.

## How it works

Example: For years, large observational studies, including the Nurses' Health Study in the United States, found that women taking hormone replacement therapy after menopause had less heart disease. Many doctors prescribed it partly for that reason. Then the Women's Health Initiative randomly assigned about 16,000 women to hormones or a placebo. In 2002 that arm was stopped early: the hormone group had slightly more heart attacks, strokes and breast cancers, not fewer. The likely confounder was the "healthy user" effect. Women who chose hormones in the observational studies tended to be wealthier, better educated and more health-conscious, and those traits, not the pills, explained much of their lower heart risk. Randomization broke that link.

## Watch out for

Controlling for measured variables does not fix confounding completely. You can adjust for income and education and still miss motivation, diet or access to care. Observational findings are valuable for spotting patterns, but strong causal claims need experiments or a very careful design. Before believing a headline built on observational data, ask what else differs between the groups being compared.

## Questions

Type: short
Q: What is a confounding variable?
A: A third factor linked to both the cause and the effect
Also: a hidden third variable ; lurking variable
Choices: The variable you assign at random ; A mistake in data entry ; The response variable
Why: Confounders create associations that are not causal.

Type: short
Q: Why can observational studies mislead about cause and effect?
A: The groups may differ in other ways
Also: confounding ; no random assignment
Choices: They always have small samples ; They never use statistics ; They measure categorical data only
Why: People choose their own "treatment," so other factors come along with it.

Type: short
Q: A survey gets replies mostly from people with strong opinions. Which bias is this?
A: Nonresponse bias
Also: nonresponse ; non-response bias
Choices: Response bias ; Confirmation bias ; Survivorship bias
Why: Those who respond differ systematically from those who do not.

Type: short
Q: What did the Women's Health Initiative trial find about hormone therapy and heart disease?
A: Slightly more heart problems, not fewer
Also: increased risk ; more heart attacks
Choices: Much less heart disease ; No effect on anything ; It cured heart disease
Why: The randomized trial contradicted the earlier observational studies.

Type: short
Q: What was the likely confounder in the hormone therapy observational studies?
A: The healthy user effect
Also: healthy user ; healthier, wealthier women chose hormones
Choices: The placebo effect ; Measurement error in heart rates ; Too many participants
Why: Health-conscious women both chose hormones and had lower heart risk for other reasons.

Type: short
Q: What practice helps prevent p-hacking?
A: Preregistering the analysis plan
Also: preregistration ; pre-registration
Choices: Testing more variables ; Dropping outliers after seeing results ; Reporting only significant tests
Why: Fixing the plan in advance stops researchers from choosing analyses after seeing data.

Type: explain
Q: Why did randomization reveal what years of observational hormone studies missed?
Model: In the observational studies, women chose whether to take hormones, and the ones who did were healthier in many other ways. Random assignment made the hormone and placebo groups alike on average in wealth, habits and health, measured or not. Any difference in heart disease could then be traced to the hormones themselves.
Why: Randomization balances confounders that adjustment cannot fully capture.
