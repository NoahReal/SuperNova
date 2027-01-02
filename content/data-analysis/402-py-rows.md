---
id: py-rows
title: Reading a CSV file and summarising it
unit: python
visuals: cmap:CSV file ; DictReader ; Dictionary ; Conversion ; Summary | links
builds_on: py-start
sources: csv module, Python documentation => https://docs.python.org/3/library/csv.html ;; Data Structures, Python documentation => https://docs.python.org/3/tutorial/datastructures.html ;; Input and Output, Python documentation => https://docs.python.org/3/tutorial/inputoutput.html
---

## Why it matters

In this lesson: CSV files, reading rows, turning text into numbers and totals by group.

Booking systems, banks and spreadsheets can nearly all export a CSV file. If you can read one in code, you can summarise six rows or sixty thousand with the same few lines.

## The basic idea

A **CSV file** is plain text with one record per line and commas between the fields. The first line usually names the columns. Python's built-in `csv` module turns each later line into a **dictionary**, a set of named values, so you can ask a row for `row["guests"]`.

## How it works

Here is an invented file, `bookings.csv`:

```
date,tour,guests,price
2026-07-03,Waterfront,4,20
2026-07-03,Ghosts,7,25
2026-07-04,Food,6,60
2026-07-04,Waterfront,9,20
```

This program totals the sales for each tour:

```python
import csv
totals = {}
with open("bookings.csv", newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        sale = int(row["guests"]) * int(row["price"])
        tour = row["tour"]
        totals[tour] = totals.get(tour, 0) + sale
for tour, sales in totals.items():
    print(tour, sales)
```

`with open(...)` opens the file and closes it for you when the block ends. `DictReader` uses the first line as the names. `totals.get(tour, 0)` means "the total so far, or 0 if this tour is new".

Every value read from a CSV file is text. `int` turns it into a whole number, and `float` handles decimals such as `19.50`.

Example: Waterfront appears twice. The first row adds 4 × 20 = 80, and the later row adds 9 × 20 = 180, for 260. Ghosts makes 7 × 25 = 175 and Food 6 × 60 = 360. The program prints `Waterfront 260`, `Ghosts 175` and `Food 360`, and the three add to 795.

The loop only ever holds one row at a time, plus the small `totals` dictionary. To answer a different question, change the key: use `row["date"]` instead of `row["tour"]` and the same lines give sales for each day.

To run this at home, save both files in one folder, then run the program from that folder.

## Watch out for

Real files have gaps and typos. `int("")` and `int("six")` stop the program with a `ValueError`. Don't just skip bad rows in silence, because your total will be low and nobody will know. Count them, print them, and fix them at the source if you can.

Names must match the header exactly. `row["Guests"]` raises a `KeyError` when the column is called `guests`.

## Questions

Type: short
Q: What does the first line of a CSV file usually hold?
A: The column names
Also: column names ; the headers ; header
Choices: The totals ; The number of rows ; The date the file was made
Why: DictReader uses that header line to name the values in every later row.

Type: short
Q: What type is row["guests"] when DictReader has just read it?
A: A string
Also: string ; text ; str
Choices: A whole number ; A decimal number ; A list
Why: A CSV file is plain text, so you convert the values yourself.

Type: short
Q: totals is empty. What does totals.get("Ghosts", 0) give?
A: 0
Choices: None ; An error ; Ghosts
Why: The second argument is what you get back when the key is missing.

Type: short
Q: A row has guests 5 and price 20. What does int(row["guests"]) * int(row["price"]) give?
A: 100
Choices: 25 ; 520 ; 55555
Why: Both strings become numbers first, so this is ordinary multiplication.

Type: short
Q: Which error does int("six") raise?
A: ValueError
Choices: KeyError ; NameError ; IndexError
Why: The value is text that cannot be read as a whole number.

Type: short
Q: The header says guests. What happens with row["Guests"]?
A: KeyError
Also: a KeyError
Choices: It gives 0 ; It gives an empty string ; It ignores the capital
Why: Dictionary keys are case-sensitive.

Type: explain
Q: Your script skips any booking row with a blank guest count and reports total sales. What could mislead the owner, and what should the script also report?
Model: The total looks complete but leaves out real bookings, so sales appear lower than they were. The script should report how many rows were skipped and list them so they can be fixed.
Why: A summary is only trustworthy when the reader knows what was left out.
