---
id: data-ethics
title: Privacy, consent and fairness
unit: work
visuals: cmap:Personal information ; Consent ; Data minimisation ; De-identification ; Bias | links
builds_on: forecast
sources: PIPEDA fair information principles, Office of the Privacy Commissioner of Canada => https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/p_principle/ ;; PIPEDA Fair Information Principle 3, Office of the Privacy Commissioner of Canada => https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/p_principle/principles/p_consent/ ;; Bill C-36, LEGISinfo, Parliament of Canada => https://www.parl.ca/legisinfo/en/bill/45-1/c-36
---

## Why it matters

In this lesson: personal information, consent, collecting less, protecting identity and unfair results.

The rows you analyse are often people. A careless export can show a stranger where someone will be on Saturday. A lopsided analysis can treat one group worse than another without anyone meaning to.

## The basic idea

Use personal information only for a purpose people would expect and have agreed to, keep no more than you need, and check who your conclusions leave out or push down.

## How it works

**Personal information** is information about a person who can be identified: a name, an email, a booking history or a health note. In Canada, a federal law called PIPEDA covers how businesses handle it, and some provinces have their own laws. Its principles include stating your purpose, getting **consent**, limiting what you collect and how long you keep it, and protecting it. In June 2026 the government introduced Bill C-36 to replace PIPEDA's privacy rules. It had not become law when this was written, so check where it stands.

For an analyst that means habits:

- Take only the columns the question needs.
- Replace names with ID numbers, and store the key separately.
- Share totals rather than rows, and watch for very small groups.
- Delete copies when the work is done.

Removing names is not enough. **De-identification** can fail when the remaining details point to one person.

Example: An invented report on a walking tour company lists guests by home town and age band, with no names. One row reads: Saturday Ghosts walk, from Iqaluit, aged 70 or over, 1 guest, used a wheelchair. Anyone who knows that person now knows where they were. Grouping home towns into provinces, dropping the wheelchair field and hiding any group under 5 protects them, and the question about which tours attract older guests can still be answered.

## Watch out for

**Bias** often arrives through the data. If only guests who book online get the feedback form, walk-up guests vanish from your "what customers want". If you rank guides by ratings, check who was given the large, rainy or late groups before you call anyone weak.

Agreeing to give an email for a booking receipt is not agreeing to marketing. A new purpose usually needs new consent. When you are unsure, ask whether the person would be surprised to learn what you did.

## Questions

Type: short
Q: Which of these is personal information?
A: A guest's booking history linked to their name
Choices: The total number of tours in July ; The price of the food tour ; The length of a walking route
Why: It is about a person who can be identified.

Type: short
Q: A question is about which days are busiest. Which columns should your export include?
A: Only those the question needs, such as date and guest count
Choices: Every column in case it is useful ; Names and emails and phone numbers ; Payment card details
Why: Data you never copy cannot leak from your copy.

Type: short
Q: A guest gave an email to receive a receipt. Can you add it to a newsletter without asking?
A: No
Also: no, that is a new purpose
Choices: Yes, because you already have it ; Yes, if the newsletter is short ; Yes, after one week
Why: Consent was for the receipt, and marketing is a different purpose.

Type: short
Q: Why can a report without names still identify someone?
A: The other details together may fit only one person
Choices: Computers always store names secretly ; Totals reveal passwords ; Percentages can be reversed into names
Why: A rare mix of town, age and date can point to one individual.

Type: short
Q: Only online bookers get a feedback form. Whose views are missing?
A: Guests who did not book online
Also: walk-up guests ; walk-ups
Choices: Guests who booked online ; The guides ; Nobody
Why: A form can only hear from the people who receive it.

Type: short
Q: Your report shows a group with just 1 guest. What is a sensible fix?
A: Combine or hide very small groups
Also: hide it ; combine groups ; suppress it
Choices: Add the guest's first name ; Make the row bold ; Show it to more people
Why: Small groups are where individuals can be picked out.

Type: explain
Q: The owner wants guides ranked by average star rating, with the lowest given fewer shifts. What would you check before agreeing?
Model: Check how many ratings each guide has and whether they led comparable tours, times, group sizes and weather. A low average from a few hard walks may reflect the assignment rather than the guide.
Why: A ranking that affects someone's pay needs to be fair and based on enough evidence.
