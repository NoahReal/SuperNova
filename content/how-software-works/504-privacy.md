---
id: privacy
title: Privacy by design
unit: quality
visuals: cmap:Personal data ; Synthetic data ; k-anonymity ; Data minimisation ; Consent | links
builds_on: ai-app
sources: Privacy by design, Wikipedia => https://en.wikipedia.org/wiki/Privacy_by_design ;; k-anonymity, Wikipedia => https://en.wikipedia.org/wiki/K-anonymity ;; Personal Information Protection and Electronic Documents Act, Wikipedia => https://en.wikipedia.org/wiki/Personal_Information_Protection_and_Electronic_Documents_Act ;; Strava, Wikipedia => https://en.wikipedia.org/wiki/Strava
---

## Why it matters

In this lesson: privacy by design, data minimization, synthetic demo data, k-anonymity and Canadian privacy law.

Apps collect sensitive things: allergies, budgets, locations, habits. Designing for privacy from the start avoids leaks, legal trouble and lost trust. Retrofitting it later is far harder, because by then the data is already collected and copied.

## The basic idea

**Privacy by design** means building protection in from day one rather than bolting it on. Ann Cavoukian, Ontario's Information and Privacy Commissioner, developed the idea in the 1990s, and it is now used around the world.

In practice it comes down to a few habits. **Collect only what you need** (data minimization): data you never collected can't leak. **Show groups, not individuals**: analytics should describe many people at once. **Use synthetic data** for demos and testing, so real people never appear in screenshots. **Be clear** with users about what you collect and why.

**k-anonymity** is a rule for that second habit: never show a statistic that describes fewer than k people, because a small group can point straight at a person. Health information, like allergies, deserves extra care.

In Canada, the Personal Information Protection and Electronic Documents Act (PIPEDA), passed in 2000, sets the rules for how private businesses handle personal information. Parliament has been debating a replacement; the latest attempt, Bill C-36, was introduced in June 2026.

## How it works

Family Table's demo uses only synthetic stores, prices and households, labelled "(Demo)". Head-office analytics hide any group under 10 households: `K_ANON_MIN = 10` in `config.py`. Missing-item reports from shoppers reach store teammates as anonymous signals, and allergen decisions use only human-verified product tags.

Here is k-anonymity in Python. Towns with fewer than 10 households are folded into "Other areas":

```python
K_ANON_MIN = 10

households_by_town = {"Charlottetown": 214, "Summerside": 37, "Souris": 6, "Tignish": 5}

def safe_report(counts, k=K_ANON_MIN):
    shown, hidden = {}, 0
    for town, n in counts.items():
        if n >= k:
            shown[town] = n
        else:
            hidden += n
    shown["Other areas"] = hidden
    return shown

print(safe_report(households_by_town))
```

It prints `{'Charlottetown': 214, 'Summerside': 37, 'Other areas': 11}`. Souris (6) and Tignish (5) are combined, 6 + 5 = 11, so no one can say "the 5 Tignish households all avoid gluten".

Example: In November 2017, the fitness app Strava published a global heat map built from about a billion workouts, with no names attached. In January 2018, a 20-year-old Australian student, Nathan Ruser, pointed out that in remote desert regions the only glowing lines were soldiers jogging, which revealed the layouts of military bases. Each workout was harmless; the combined picture wasn't. Militaries quickly reviewed how personnel used fitness trackers.

## Watch out for

Removing names isn't the same as anonymizing. A postal code, a birth date and a rare allergy together can identify one person. Ask what someone could work out by combining your data with other information, not just whether it has names in it.

## Questions

Type: short
Q: What does data minimization mean?
A: Collecting only the data you actually need
Also: collect only what you need
Choices: Compressing data to save space ; Deleting the database every night ; Storing data in smaller fonts
Why: Data you never collected can never leak.

Type: short
Q: What does k-anonymity require?
A: Never showing a statistic about fewer than k people
Also: groups of at least k
Choices: Encrypting every k-th row ; Giving each user k passwords ; Showing only k results per page
Why: Small groups can point straight at individuals.

Type: short
Q: What is Family Table's k-anonymity threshold?
A: 10 households
Also: 10 ; ten
Choices: 2 households ; 100 households ; 1 household
Why: `K_ANON_MIN = 10` hides any group smaller than ten.

Type: short
Q: Why does Family Table's demo use synthetic data?
A: So no real person's information appears in demos
Also: to protect real people ; fake data
Choices: Synthetic data loads faster ; Real data is illegal to store ; Shoppers prefer made-up prices
Why: Demos and screenshots are shared widely; fake data can't hurt anyone.

Type: short
Q: Which Canadian law governs how private businesses handle personal information?
A: PIPEDA
Also: Personal Information Protection and Electronic Documents Act
Choices: AODA ; The Copyright Act ; The Canada Health Act
Why: PIPEDA, passed in 2000, sets the national rules for businesses.

Type: short
Q: What did Strava's 2017 heat map accidentally reveal?
A: The layouts of military bases
Also: military bases
Choices: Users' passwords ; Credit card numbers ; Private messages
Why: Combined anonymous workouts traced soldiers' jogging routes in remote areas.

Type: explain
Q: Why isn't deleting the names from a dataset enough to make it anonymous?
Model: Other details, like a postal code, birth date and a rare condition, can together single out one person, especially when combined with outside information. True anonymity means checking what could be worked out from the data, for example by hiding small groups.
Why: Identity can leak through combinations, not just names.
