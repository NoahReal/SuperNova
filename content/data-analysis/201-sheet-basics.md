---
id: sheet-basics
title: Cells, formulas and fixed references
unit: sheets
visuals: cmap:Cell ; Formula ; Range ; Relative reference ; Fixed reference | links
builds_on: data-quality
sources: Switch between relative, absolute and mixed references, Microsoft Support => https://support.microsoft.com/en-us/office/switch-between-relative-absolute-and-mixed-references-dfec08cd-ae65-4f56-839e-5f0d8d0baca9 ;; Create or change a cell reference, Microsoft Support => https://support.microsoft.com/en-us/office/create-or-change-a-cell-reference-c7b8b95d-c594-4488-947e-c835903cebaa
---

## Why it matters

In this lesson: cells, formulas, ranges, copying down and fixed references.

A spreadsheet is where most analysis starts, and often where it ends. If your numbers are typed in by hand, every correction means doing the sums again. If they are formulas, the answers update themselves.

## The basic idea

Every box is a **cell**, named by its column letter and row number, so B2 is column B, row 2. A **formula** starts with `=` and works out a value from other cells. The cell shows the answer and remembers the formula.

The order of operations is the one from school: multiplication and division come before addition and subtraction, and brackets come first, so `=(B2+B3)*2` adds before doubling.

Point at cells and do not retype what is in them. `=20*12` is a calculation. `=B2*C2` is a rule that stays right when the price or the guest number changes.

## How it works

A **range** is a block of cells, written with a colon: `D2:D4` means D2 through D4. Functions work on ranges, so `=SUM(D2:D4)` adds them and `=AVERAGE(D2:D4)` takes their mean.

When you copy a formula down, its references move with it. `=B2*C2` becomes `=B3*C3` one row lower. These are **relative references**.

Sometimes one cell must stay put, such as a single commission rate that every row uses. Add dollar signs: `$B$8` is a **fixed reference** (Excel calls it absolute) and does not move when copied.

Example: Here is a day of tours (invented data). Waterfront costs $20 with 12 guests, Ghosts $25 with 9 and Food $60 with 6. In D2 you type `=B2*C2` and copy it down, giving 240, 225 and 360. Then `=SUM(D2:D4)` gives 825. A booking site's commission rate of 10% sits in B8. In E2 you type `=D2*$B$8` and copy down, giving 24, 22.50 and 36.

```
D2:  =B2*C2        copied to D3:  =B3*C3
E2:  =D2*$B$8      copied to E3:  =D3*$B$8
D6:  =SUM(D2:D4)
```

The same habit applies to any number that might change, such as a tax rate or an exchange rate. Put it in one labelled cell and point at it. Next year you edit one cell, and a reader can see what you assumed.

## Watch out for

Forgetting the dollar signs is the classic slip. Write `=D2*B8`, copy it down, and the next row reads B9, which is empty. The sheet shows 0 without complaint. After copying, click a lower cell and read its formula. Also avoid typing a total by hand over a formula, because it will not change again.

## Questions

Type: short
Q: What is the name of the cell in column C, row 4?
A: C4
Choices: 4C ; R3 ; D3
Why: The column letter comes first, then the row number.

Type: short
Q: What does every formula begin with?
A: An equals sign
Choices: A dollar sign ; A colon ; A quotation mark
Why: Without it the sheet treats your typing as plain text or a number.

Type: short
Q: `=B2*C2` is copied one row down. What does it become?
A: =B3*C3
Choices: =B2*C2 ; =C2*D2 ; =$B$2*$C$2
Why: Relative references shift by the same distance as the copy.

Type: short
Q: Which reference stays on cell B8 wherever you copy it?
A: $B$8
Choices: B8 ; B:8 ; #B8
Why: A dollar sign locks the part that follows it.

Type: short
Q: D2 is 240, D3 is 225 and D4 is 360. What does `=SUM(D2:D4)` show?
A: 825
Choices: 600 ; 465 ; 585
Why: The range includes all three cells.

Type: short
Q: Why is `=B2*C2` better than typing 240?
A: It updates when the price or guest number changes
Choices: It prints in a larger font ; It stops anyone editing B2 ; It rounds to the nearest ten
Why: A formula is a rule, and a typed number is frozen.

Type: short
Q: You copy `=D2*B8` down and the next row shows 0. What went wrong?
A: The rate reference moved to an empty cell
Choices: SUM was spelled wrong ; The column is too narrow ; Dollar amounts cannot be multiplied
Why: Write it as $B$8 so every row reads the same rate.
