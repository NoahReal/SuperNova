---
id: sheet-clean
title: Cleaning messy text and numbers
unit: sheets
visuals: cmap:TRIM ; PROPER ; SUBSTITUTE ; VALUE ; Raw data | links
builds_on: sheet-basics
sources: Text functions reference, Microsoft Support => https://support.microsoft.com/en-us/excel/text-functions-reference ;; Excel functions by category, Microsoft Support => https://support.microsoft.com/en-us/excel/excel-functions-by-category
---

## Why it matters

In this lesson: stray spaces, mixed capitals, text that should be a number and keeping the original.

To you, "maya   CHEN" and "Maya Chen" are the same guest. To a spreadsheet they are two different pieces of text, so she gets counted twice. A price typed as "20 CAD" is worse, because you cannot add it at all.

## The basic idea

Do not fix messy cells by retyping them. Keep the **raw data** as it arrived and build clean columns beside it with formulas. Anyone can see what you changed, and new rows are cleaned the same way. Start by looking: sort or scan the column and list the kinds of mess you can find, such as spacing, capitals, currency words and blank cells.

## How it works

These functions do most of the work:

| Function | What it does |
| TRIM | Removes extra spaces |
| PROPER | Capitalises Each Word |
| UPPER and LOWER | Change all letters |
| SUBSTITUTE | Swaps one piece of text for another |
| VALUE | Turns text that looks like a number into a number |

Functions can sit inside each other, and the sheet works from the inside out. In `=PROPER(TRIM(A2))`, TRIM tidies the spacing first and PROPER fixes the capitals.

For "20 CAD" in B2, SUBSTITUTE replaces "CAD" with nothing, written as two quotation marks with nothing between them. VALUE then turns what is left into a number.

Example: A sign-up sheet has three names and prices (invented data): "maya   CHEN" at "20 CAD", "LIAM  roy" at "25 CAD" and "noor haddad" at "60 CAD". You add two columns and copy these down:

```
C2:  =PROPER(TRIM(A2))
D2:  =VALUE(SUBSTITUTE(B2,"CAD",""))
```

The names come out as Maya Chen, Liam Roy and Noor Haddad. The prices become 20, 25 and 60, and `=SUM(D2:D4)` gives 105. Before cleaning, that sum would have shown 0, since SUM skips text.

When you are done, check the work. Scan the clean column for surprises, and count the distinct names you expect. If you need plain values to send to someone, copy the clean column and paste values only, on a separate tab, leaving the formulas where they are.

## Watch out for

PROPER is a blunt tool. It turns "McDonald" into "Mcdonald", so check names with unusual capitals. Numbers stored as text are the quieter danger: SUM ignores them without warning, and your total is simply too small. Compare `COUNT`, which counts numbers only, with `COUNTA`, which counts every filled cell. If they differ, some value is still text. Dates need the same care, since 03/07 means March in some places and July in others. Writing them as 2026-07-03 removes the doubt.

## Questions

Type: short
Q: Why build clean columns beside the raw data?
A: The original stays and each change can be checked
Choices: The file becomes smaller ; Formulas cannot read the same row ; It hides the mistakes from others
Why: If a rule turns out wrong, you still have what you started with.

Type: short
Q: Which function removes extra spaces?
A: TRIM
Choices: PROPER ; VALUE ; FIND
Why: TRIM leaves single spaces between words and drops the rest.

Type: short
Q: What does `=PROPER("LIAM roy")` give?
A: Liam Roy
Choices: LIAM ROY ; liam roy ; Liam roy
Why: PROPER capitalises the first letter of each word and lowers the others.

Type: short
Q: What does SUM do with a price stored as the text "20 CAD"?
A: Skips it without warning
Choices: Adds 20 ; Stops with a message naming the cell ; Counts it as 1
Why: The total looks normal but is too low.

Type: short
Q: In `=VALUE(SUBSTITUTE(B2,"CAD",""))`, which step happens first?
A: CAD is removed from the text
Choices: The text is turned into a number ; The cell B2 is deleted ; The column is added up
Why: The inner function runs before the outer one.

Type: short
Q: COUNT gives 8 for a price column and COUNTA gives 10. What does that suggest?
A: Two entries are not being read as numbers
Choices: Two rows are duplicates ; The prices are too high ; COUNTA is broken
Why: COUNT sees only numbers, and COUNTA sees anything filled in.

Type: short
Q: Which date format cannot be mistaken for month and day swapped?
A: 2026-07-03
Choices: 03/07/26 ; 7/3 ; 3-7-26
Why: Year, month, day is the international standard order.
