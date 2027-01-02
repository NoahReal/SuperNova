---
id: data-quality
title: Checking data before you trust it
unit: ask
visuals: cmap:Completeness ; Duplicates ; Validity ; Consistency ; Accuracy | links
builds_on: find-data
sources: Guidance on Data Quality, Government of Canada => https://www.canada.ca/en/government/system/digital-government/digital-government-innovations/information-management/guidance-data-quality.html ;; Data quality in six dimensions, Statistics Canada => https://www.statcan.gc.ca/en/wtc/data-literacy/catalogue/892000062020001 ;; Data cleansing, Wikipedia => https://en.wikipedia.org/wiki/Data_cleaning
---

## Why it matters

In this lesson: missing values, duplicates, impossible values and inconsistent labels.

One booking entered twice, or one group of 200 that was really 20, can flip a conclusion. Ten minutes of checks is cheaper than taking a result back in front of your boss. Nearly every real file has at least one surprise in it, so plan to look before you calculate.

## The basic idea

Before you analyse a table, interrogate it. **Completeness** asks whether values are missing. **Uniqueness** asks whether anything appears twice. **Validity** asks whether values are possible. **Consistency** asks whether the same thing is always written the same way. **Accuracy** asks whether the value matches what really happened, which often means checking against another record.

## How it works

Run the same routine on any new file:

- Count the rows and compare with what you expected.
- Count the blanks in each column that matters.
- Look for repeated IDs.
- Check the smallest and largest value of every number.
- List the distinct spellings of every category.

In a spreadsheet, `COUNTBLANK` finds gaps, `COUNTIF` counts repeats and `MIN` and `MAX` show the extremes. When you find a problem, look for its cause. A double entry might mean the booking page lets people press Pay twice, and fixing that stops next week's duplicates. Missing numbers that all come from one guide point to a conversation, not a formula.

Keep the raw file untouched and make changes in a copy, with a note of what you changed and why.

Example: A week's export has 7 rows (invented data). Booking 102 appears twice with the same date, tour and guests. One food tour booking has no guest number. A waterfront booking says 200 guests, although that walk is capped at 20. One row says "Ghost" while the others say "Ghosts". Adding the guest column as it stands gives 2 + 4 + 3 + 4 + 200 + 2 = 215. Remove the repeated 4 and you have 211. The receipt shows the 200 was 2, so the total becomes 13. The blank stays blank until you find the answer. Your report says: "13 guests, with one booking of unknown size."

## Watch out for

Do not silently delete whatever looks odd. A group of 40 might be a real school trip, so ask before removing it. And do not fill a blank with 0. Zero means nobody came, while blank means you do not know. In a total they look alike, but in an average the zero drags the result down.

## Questions

Type: short
Q: Which check asks whether anything appears twice?
A: Uniqueness
Choices: Completeness ; Validity ; Timeliness
Why: Repeated rows inflate counts and totals.

Type: short
Q: A walk capped at 20 shows 200 guests. Which problem is this first?
A: An impossible value
Choices: A missing value ; A slow spreadsheet ; A licence problem
Why: The number breaks a rule you know to be true.

Type: short
Q: "Ghost" and "Ghosts" appear in the tour column. What goes wrong if you ignore it?
A: Totals by tour split into two separate groups
Choices: The dates turn into numbers ; The file will not open ; Every price doubles
Why: Software treats different spellings as different things.

Type: short
Q: Why should a blank guest count not be replaced with 0?
A: Zero claims nobody came, while blank means unknown
Choices: Zero cannot be typed into a cell ; Blank cells are added as 10 ; Zero deletes the whole row
Why: Filling the gap invents a fact and pulls averages down.

Type: short
Q: Where should you make your corrections?
A: In a copy, with notes on each change
Choices: In the raw file, without notes ; Only in the final chart ; In your memory
Why: You can then show your work and undo a mistake.

Type: short
Q: You find a booking for 40 people that might be real. What do you do?
A: Check it against another record or ask
Choices: Delete it because it is large ; Change it to the average ; Double it to be safe
Why: Unusual is not the same as wrong.

Type: short
Q: Which spreadsheet function counts the gaps in a range?
A: COUNTBLANK
Choices: COUNTA ; SUM ; MEDIAN
Why: COUNTA counts filled cells, and COUNTBLANK counts empty ones.
