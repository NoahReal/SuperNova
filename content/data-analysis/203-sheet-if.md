---
id: sheet-if
title: Counting and adding with conditions
unit: sheets
visuals: cmap:COUNTIF ; SUMIFS ; Condition ; IF ; Summary table | links
builds_on: sheet-clean
sources: COUNTIFS function, Microsoft Support => https://support.microsoft.com/en-us/excel/functions/countifs-function ;; Sum values based on multiple conditions, Microsoft Support => https://support.microsoft.com/en-us/excel/sum-values-based-on-multiple-conditions
---

## Why it matters

In this lesson: IF, COUNTIF, SUMIFS and a small summary table.

Most real questions have a "where" or "only" in them: paid guests on ghost tours, bookings over eight people, sales in July. You could filter and add by eye, but you would have to do it again tomorrow.

## The basic idea

Give the spreadsheet a **condition**, a test that is true or false for each row, and let it count or add only the rows that pass.

## How it works

`IF` chooses between two answers for one row: `=IF(C2>=10,"Big","Small")`. The three parts are the test, what to show when it is true and what to show when it is false.

The counting and adding versions look down whole columns:

- `COUNTIF(range, condition)` counts matching cells.
- `SUMIF(range, condition, sum_range)` adds the matching rows.
- `COUNTIFS` and `SUMIFS` take several conditions, and a row must pass all of them.

Watch the order. SUMIF takes the numbers to add last, while SUMIFS takes them first. Conditions with a comparison go in quotation marks, as in `">=10"`.

Example: Six bookings (invented data) have tour names in B2:B7, guests in C2:C7 and yes or no for paid in D2:D7. The three Ghosts bookings are for 9 guests (paid), 4 (not paid) and 14 (paid). In a summary table you type "Ghosts" in A10, then:

```
B10:  =COUNTIF($B$2:$B$7,A10)
C10:  =SUMIFS($C$2:$C$7,$B$2:$B$7,A10,$D$2:$D$7,"yes")
```

B10 shows 3 bookings. C10 adds 9 and 14 for 23 paid guests and leaves out the unpaid 4. Because the ranges are fixed with dollar signs and A10 is not, you can type "Food" in A11, copy both formulas down and get the next row of your **summary table**.

To compare groups fairly, look at averages too. Ghosts has 23 paid guests from 2 paid bookings, which is 11.5 guests each. `AVERAGEIFS` does that in one step, with the same conditions as your `SUMIFS`. It shows an error if no rows match, so wrap it in `IFERROR` when a group might be empty.

## Watch out for

The ranges in one formula must be the same size and line up. If one runs from row 2 to 7 and another from 3 to 8, the formula tests one row and adds its neighbour. Also check your total: add up the summary table and compare it with a plain `SUM` of the whole column. A gap means some rows match no group, often because of a spelling such as "Ghost".

## Questions

Type: short
Q: Which function counts the rows that meet two conditions at once?
A: COUNTIFS
Choices: COUNT ; COUNTA ; SUM
Why: The final S means several conditions, all of which must be true.

Type: short
Q: C2 holds 12. What does `=IF(C2>=10,"Big","Small")` show?
A: Big
Choices: Small ; 12 ; TRUE
Why: 12 passes the test, so the first answer is used.

Type: short
Q: In SUMIFS, what comes first?
A: The numbers to add
Choices: The first condition ; The output cell ; The number of rows
Why: SUMIF puts the sum range last, which makes the two easy to mix up.

Type: short
Q: Ghosts bookings are 9 paid, 4 unpaid and 14 paid. How many paid guests?
A: 23
Choices: 27 ; 13 ; 18
Why: Only 9 and 14 pass the paid condition.

Type: short
Q: How do you write "ten or more" as a condition in COUNTIF?
A: ">=10"
Choices: "=>10" ; >"10" ; "10+"
Why: The comparison and the number go together inside quotation marks.

Type: short
Q: Why put dollar signs on the ranges but not on A10?
A: Ranges stay put while the tour name changes by row
Choices: Dollar signs turn counts into money ; A10 must never be read ; It makes the formula add faster
Why: Copying down should move only the label you are looking for.

Type: short
Q: The summary adds to less than the whole column. What is a likely cause?
A: Some rows have a label that matches no group
Choices: SUM counts rows twice ; The table is sorted ; The font differs
Why: A misspelled tour name falls through every condition.
