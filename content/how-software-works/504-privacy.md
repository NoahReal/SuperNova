---
id: privacy
title: Privacy by design
unit: quality
visuals: cmap:Personal data ; Synthetic data ; k-anonymity ; Data minimisation ; Consent | links
builds_on: ai-app
---

## Why it matters

Apps collect sensitive data: allergies, budgets, locations. Designing for privacy from the start avoids leaks, fines and lost trust.

## The basic idea

Privacy by design means building protection in from day one. Collect only what you need (data minimisation), show aggregate statistics rather than individuals, use fake (synthetic) data for demos, and be clear about what you collect. k-anonymity means never showing a statistic that describes fewer than k people.

## In your app

Family Table's demo uses only synthetic stores, prices and households, labelled "(Demo)". Head-office analytics hide any group under 10 households: `K_ANON_MIN = 10` in `config.py`.

Missing-item reports from shoppers are anonymous signals to store teammates, and the README notes that allergen decisions use only human-verified product tags.

## Going deeper

In Canada, PIPEDA governs how businesses handle personal information; similar laws exist worldwide. Health information, like allergies, deserves extra care.

## In context

Supernova's pilot-study export and its plan for anonymous learning analytics follow the same principles.
## Questions

Type: recall
Q: What does k-anonymity mean?
A: Never showing a statistic that describes fewer than k people
Also: minimum group size ; hide small groups
Choices: Encrypting all data ; Deleting data after k days
Why: Small groups could identify individuals.

Type: short
Q: What is Family Table's minimum group size for analytics?
A: 10 households
Also: 10 ; ten
Choices: 1 household ; 1,000 households
Why: K_ANON_MIN = 10.

Type: short
Q: Which Canadian law governs how businesses handle personal information?
A: PIPEDA
Choices: GDPR ; HIPAA
Why: GDPR is the EU's law; HIPAA is US health privacy.

Type: explain
Q: Explain to a friend, in two to four sentences: privacy by design. Use Family Table as your example.
Model: Privacy by design means building protection in from day one. Collect only what you need (data minimisation), show aggregate statistics rather than individuals, use fake (synthetic) data for demos, and be clear about what you collect. k-anonymity means never showing a statistic that describes fewer than k people.
