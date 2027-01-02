---
id: pandas-group
title: Grouping, joining and reshaping with pandas
unit: python
visuals: cmap:groupby ; agg ; merge ; Left join ; Pivot table | links
builds_on: pandas-clean
sources: pandas.read_csv, pandas documentation => https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html ;; User Guide, pandas documentation => https://pandas.pydata.org/docs/user_guide/index.html ;; What's new in 3.0.0, pandas documentation => https://pandas.pydata.org/docs/whatsnew/v3.0.0.html
---

## Why it matters

In this lesson: totals by group, joining two tables and turning rows into a grid.

Most business questions have the word "each" or "by" in them: sales for each tour, guests by day. You have met `GROUP BY` and joins in SQL. pandas does the same jobs on tables you already have in Python.

## The basic idea

`groupby` splits the rows into piles and summarises each pile. `merge` is the join: it matches two tables on a shared column. `pivot_table` spreads one column's values across the top to make a grid people can read.

## How it works

Run this at home with the six invented rows in `bookings.csv` from the first pandas lesson:

```python
import pandas as pd
df = pd.read_csv("bookings.csv")
df["sales"] = df["guests"] * df["price"]
s = df.groupby("tour").agg(trips=("guests", "size"),
    guests=("guests", "sum"), sales=("sales", "sum"))
print(s.sort_values("sales", ascending=False))
```

Inside `agg`, each `name=(column, method)` makes one result column. `size` counts the rows in each pile.

Now add a second invented file, `guides.csv`, which has the columns `guide,city_badge` and two rows, `Mei,yes` and `Omar,no`:

```python
guides = pd.read_csv("guides.csv")
j = df.merge(guides, on="guide", how="left", validate="many_to_one")
print(len(df), len(j))
grid = df.pivot_table(index="date", columns="tour",
    values="guests", aggfunc="sum", fill_value=0)
print(grid)
```

`how="left"` keeps every booking, even when the guide is not in the second table. `validate="many_to_one"` stops the program if a guide is listed twice there, which would copy bookings and inflate your totals.

Example: The grouped table shows Food with 1 trip, 6 guests and 360 in sales, Waterfront with 3 trips, 18 guests and 360, and Ghosts with 2 trips, 10 guests and 250. The join prints `6 6`, so no rows were gained or lost. Priya's `city_badge` is `NaN` because she is missing from `guides.csv`.

In the grid, each date is a row and each tour a column. On 2026-07-04 Waterfront had 9 guests and Food 6. Ghosts shows 0 that day because no Ghosts walk was booked.

## Watch out for

A merge without `how="left"` uses an inner join, which silently drops rows with no match. Here that would lose Priya's booking and 360 in sales. Print the row count before and after every merge.

Check your totals after reshaping too. The grid's cells should add to the same 34 guests as the original column, and a different answer means rows went missing or were counted twice.

Use `fill_value=0` only when an empty cell truly means none.

## Questions

Type: short
Q: Which method gives one summary row for each tour?
A: groupby
Also: groupby("tour") ; group by
Choices: merge ; head ; dropna
Why: It gathers rows with the same value before summarising them.

Type: short
Q: In agg(trips=("guests", "size")), what does trips hold?
A: The number of rows for each tour
Choices: The total number of guests ; The largest group ; The number of columns
Why: size counts rows, while sum would add up the guests.

Type: short
Q: Which join keeps every booking even when its guide is not listed?
A: A left join
Also: left ; how="left"
Choices: An inner join ; A right join ; A cross join
Why: A left join keeps all rows of the first table and leaves the unmatched cells empty.

Type: short
Q: You run df.merge(guides, on="guide") and 6 bookings become 5. Why?
A: The default inner join dropped the booking with no matching guide
Choices: pandas removed a duplicate booking ; The file was only partly read ; One guest count was zero
Why: Priya is not in the guides table, so an inner join leaves her booking out.

Type: short
Q: What does validate="many_to_one" protect you from?
A: A guide listed twice in the guides table
Choices: A missing guide in the guides table ; A date in the wrong format ; A negative price
Why: A repeated key would copy booking rows and overstate every total.

Type: short
Q: In pivot_table, which argument chooses what goes across the top?
A: columns
Choices: index ; values ; aggfunc
Why: index sets the rows, columns sets the headings and values fills the cells.

Type: explain
Q: Sales went up after you joined bookings to a price list, with no new bookings. What probably happened, and how would you check?
Model: The price list likely has a tour listed more than once, so matching bookings were copied. Compare the row counts before and after the join and look for repeated tour names in the price list.
Why: Duplicate keys are a common cause of totals that are silently too high.
