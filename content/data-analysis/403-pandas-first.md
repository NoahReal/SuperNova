---
id: pandas-first
title: pandas: your first DataFrame
unit: python
visuals: cmap:DataFrame ; Column ; Filter ; dtype ; value_counts | links
builds_on: py-rows
sources: pandas.read_csv, pandas documentation => https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html ;; User Guide, pandas documentation => https://pandas.pydata.org/docs/user_guide/index.html ;; What's new in 3.0.0, pandas documentation => https://pandas.pydata.org/docs/whatsnew/v3.0.0.html
---

## Why it matters

In this lesson: loading a table, looking at it, adding a column and filtering rows.

The loop you wrote to total a CSV file works, but you would write something like it for every new question. **pandas** is a free Python library that does most of that work in one line, and it is a common tool in analyst jobs.

## The basic idea

A **DataFrame** is a table held in Python: named columns, one row per record. A single column is called a **Series**. You work on whole columns at once, much as you would fill a formula down a sheet, but without copying anything.

## How it works

pandas does not run on this page. At home, type `pip install pandas` and use a Jupyter notebook, or open Google Colab in your browser, where it is ready to import. Save this invented data as `bookings.csv`:

```
date,tour,guide,guests,price
2026-07-03,Waterfront,Mei,4,20
2026-07-03,Ghosts,Omar,7,25
2026-07-04,Food,Priya,6,60
2026-07-04,Waterfront,Omar,9,20
2026-07-05,Ghosts,Mei,3,25
2026-07-05,Waterfront,Mei,5,20
```

Load it, then look before you calculate:

```python
import pandas as pd
df = pd.read_csv("bookings.csv")
print(df.shape)
print(df.head(3))
print(df.dtypes)
```

`shape` prints `(6, 5)`, meaning six rows and five columns. `head(3)` shows the first three rows. `dtypes` names the type of each column: here `guests` and `price` are `int64`, which means whole numbers, and in pandas 3 the text columns show as `str`.

```python
df["sales"] = df["guests"] * df["price"]
print(df["sales"].sum())
big = df[df["guests"] >= 6]
print(big[["tour", "guests"]])
print(df["tour"].value_counts())
```

Example: The first line makes a new `sales` column for all six rows, and the total prints as `970`. The filter keeps three rows: Ghosts with 7 guests, Food with 6 and Waterfront with 9. `value_counts` counts bookings per tour: Waterfront 3, Ghosts 2, Food 1.

Read the filter inside out. `df["guests"] >= 6` makes a column of `True` and `False`, and `df[...]` keeps the rows marked `True`.

## Watch out for

A number column that shows as `str` in `dtypes` has something in it that is not a number, such as `six` or `$20`. Sums on it will fail or join text together. Check `dtypes` every time you load a file.

To combine two filters, use `&` for "and" and `|` for "or", with brackets around each condition: `df[(df["guests"] >= 6) & (df["price"] > 20)]`.

## Questions

Type: short
Q: What is a DataFrame?
A: A table with named columns and rows
Choices: A single number ; A chart of the data ; A file saved on disk
Why: It is the table pandas holds in memory while you work.

Type: short
Q: df.shape gives (6, 5). How many rows are there?
A: 6
Also: six
Choices: 5 ; 30 ; 11
Why: shape lists rows first and columns second.

Type: short
Q: Which line shows the type of every column?
A: df.dtypes
Choices: df.head() ; df.shape ; df.sum()
Why: Checking types early catches numbers that were read as text.

Type: short
Q: A row has guests 7 and price 25. What does df["sales"] = df["guests"] * df["price"] put in that row?
A: 175
Choices: 32 ; 725 ; 970
Why: The multiplication happens row by row down the whole column.

Type: short
Q: Which keeps only the rows where price is more than 20?
A: df[df["price"] > 20]
Choices: df["price" > 20] ; df.price(20) ; df.head(20)
Why: The inner part marks each row True or False, and the outer brackets keep the True rows.

Type: short
Q: Which symbol means "and" when you combine two pandas filters?
A: &
Also: ampersand
Choices: and ; + ; |
Why: The word and cannot compare whole columns, so pandas uses & with brackets round each condition.

Type: explain
Q: You load a file and df.dtypes shows guests as str. Why should you fix that before totalling it?
Model: At least one value in the column is not a plain number, so pandas has kept the whole column as text. A total would be wrong or fail until you find the bad values and convert the column.
Why: The column type is an early warning that the data is not what you assumed.
