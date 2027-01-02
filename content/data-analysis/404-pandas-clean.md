---
id: pandas-clean
title: Cleaning with pandas
unit: python
visuals: cmap:Duplicate ; Missing value ; Text cleanup ; Type conversion ; Cleaning script | links
builds_on: pandas-first
sources: pandas.read_csv, pandas documentation => https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html ;; User Guide, pandas documentation => https://pandas.pydata.org/docs/user_guide/index.html ;; What's new in 3.0.0, pandas documentation => https://pandas.pydata.org/docs/whatsnew/v3.0.0.html
---

## Why it matters

In this lesson: duplicates, messy text, bad numbers, dates and missing values.

A total is only as good as the rows under it. A booking entered twice or a tour spelled three ways will change your answer without any warning. Cleaning in code leaves a record of every change you made.

## The basic idea

Keep the original file untouched and write a script that turns it into a clean copy. A **missing value** shows in pandas as `NaN`, short for "not a number". It means unknown, which is not the same as zero.

## How it works

This invented file, `messy.csv`, has the usual problems:

```
booking_id,date,tour,guests
101,2026-07-03,waterfront ,4
102,2026-07-03,Ghosts,7
102,2026-07-03,Ghosts,7
103,2026-07-04,FOOD,six
104,2026-07-04, Waterfront,9
105,2026-07-05,ghosts,
```

Run this at home in Jupyter or Google Colab:

```python
import pandas as pd
m = pd.read_csv("messy.csv")
m = m.drop_duplicates()
m["tour"] = m["tour"].str.strip().str.title()
m["guests"] = pd.to_numeric(m["guests"], errors="coerce")
m["date"] = pd.to_datetime(m["date"], format="%Y-%m-%d")
bad = m[m["guests"].isna()]
clean = m.dropna(subset=["guests"])
print(len(m), len(bad), len(clean))
print(clean["guests"].sum())
```

`drop_duplicates` removes rows that repeat exactly. `str.strip` cuts spaces from both ends, and `str.title` capitalises each word. `to_numeric` with `errors="coerce"` turns anything it cannot read into `NaN`. `to_datetime` turns text into real dates, and stating the format stops day and month being swapped.

Example: Six rows go in. Removing the repeated booking 102 leaves five. Booking 103 says `six` and booking 105 is blank, so both become `NaN`. The script prints `5 2 3`, then `20.0`, which is 4 + 7 + 9. The decimal point appears because a column containing `NaN` is stored as decimals.

Keep `bad` and send it to whoever enters bookings. If a paper record shows that 103 really had six guests, correct it in the script, with a comment saying where the number came from.

## Watch out for

Filling gaps with 0 is a decision, not a cleanup. Here the three known groups average about 6.7 guests. Write 0 into the two unknown rows and the average of five rows falls to 4.0.

Duplicates need thought too. Two identical rows might be one booking saved twice, or two real groups. A booking ID, as here, tells you which.

## Questions

Type: short
Q: Which method removes rows that repeat exactly?
A: drop_duplicates
Also: drop_duplicates()
Choices: dropna ; strip ; value_counts
Why: It keeps the first copy of each repeated row.

Type: short
Q: What does .str.strip() do to " Waterfront "?
A: Removes the spaces at both ends
Choices: Removes every letter e ; Turns it into capitals ; Deletes the whole value
Why: Stray spaces make two identical names look different to a computer.

Type: short
Q: What does pd.to_numeric with errors="coerce" do with the text six?
A: Turns it into NaN
Also: NaN ; makes it missing
Choices: Turns it into 6 ; Turns it into 0 ; Deletes the row
Why: Values it cannot read are marked missing so you can find them.

Type: short
Q: Which method drops the rows that have no guest count?
A: dropna
Also: dropna()
Choices: drop_duplicates ; isna ; to_numeric
Why: With subset set to guests, dropna looks only at that column.

Type: short
Q: Known groups are 4, 7 and 9, and two unknown ones are filled with 0. What is the average of the five?
A: 4
Also: 4.0
Choices: 6.7 ; 20 ; 5
Why: The total stays 20 but is now divided by five rows.

Type: explain
Q: A booking file has two rows that look the same. Why should you check for a booking ID before deleting one?
Model: Matching details could be two real groups that booked the same tour. A shared ID shows it is one booking recorded twice, while different IDs suggest both are real.
Why: Deleting a real booking is as much an error as counting one twice.
