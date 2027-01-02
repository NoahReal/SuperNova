---
id: sql-windows
title: "Window functions: ranks, running totals and change"
unit: sql
visuals: cmap:Window function ; OVER ; PARTITION BY ; Running total ; LAG ; RANK | links
builds_on: sql-cte
sources: Window Functions, SQLite => https://www.sqlite.org/windowfunctions.html ;; Window Functions tutorial, PostgreSQL => https://www.postgresql.org/docs/current/tutorial-window.html
---

## Why it matters

In this lesson: OVER, running totals, change from the month before and ranks.

"How much have we taken so far this season?" and "Was July up on June?" need each row to look at other rows. `GROUP BY` cannot do that without squashing the rows together.

## The basic idea

A **window function** calculates across a set of related rows and keeps every row. You recognise it by the word `OVER`, which says which rows to look at and in what order. The same ideas exist in SQLite and PostgreSQL, so what you practise here carries over.

## How it works

- `SUM(sales) OVER (ORDER BY month)` is a **running total**: this row plus all earlier ones.
- `LAG(sales) OVER (ORDER BY month)` fetches the value from the previous row.
- `RANK() OVER (ORDER BY sales DESC)` numbers rows from the highest. Ties share a rank and the next number is skipped.

Add `PARTITION BY tour` inside the brackets to restart the calculation for each tour.

Example: A table called `monthly` holds sales of 800 in May, 1200 in June, 2000 in July, 1700 in August and 900 in September (invented data).

```
SELECT month, sales,
  SUM(sales) OVER (ORDER BY month) AS running,
  sales - LAG(sales) OVER (ORDER BY month) AS change,
  RANK() OVER (ORDER BY sales DESC) AS place
FROM monthly
ORDER BY month;
```

The running column reads 800, 2000, 4000, 5700 and 6600. Change is NULL for May, which has no earlier row, then 400, 800, -300 and -800. July ranks 1, August 2, June 3, September 4 and May 5. To show change as a percentage, divide by the earlier value: June is 400 divided by 800, or 50 per cent up. Multiply by 100.0, with the decimal point, so the database does not drop the fraction.

Windows also work out shares. `SUM(sales) OVER ()`, with empty brackets, is the grand total on every row, so `sales * 100.0 / SUM(sales) OVER ()` gives each month's share of the season. July's 2000 out of 6600 is about 30 per cent.

## Watch out for

`LAG` means the previous **row**, not the previous month. If August had no rows, September would be compared with July and nothing would warn you. Check that no period is missing. The `ORDER BY` inside `OVER` also does not sort your result, so add one at the end of the query. And you cannot use a window function in `WHERE`. Calculate it in a `WITH` step, then filter the step.

## Questions

Type: short
Q: How does a window function differ from GROUP BY?
A: It keeps every row while looking at others
Choices: It deletes the older rows ; It only works on text ; It saves the result as a table
Why: GROUP BY collapses rows, and a window adds a column beside them.

Type: short
Q: Which word shows that a function is used as a window function?
A: OVER
Choices: WINDOWED ; ACROSS ; HAVING
Why: The brackets after OVER describe which rows to use.

Type: short
Q: Sales are 800, 1200 and 2000. What is the running total on the third row?
A: 4000
Choices: 2000 ; 3200 ; 1333
Why: 800 plus 1200 plus 2000 is 4000.

Type: short
Q: What does LAG give for the very first row?
A: NULL
Choices: 0 ; The same row's value ; The last row's value
Why: There is no earlier row to fetch.

Type: short
Q: What does PARTITION BY tour do inside OVER?
A: Restarts the calculation for each tour
Choices: Splits the table into new files ; Removes duplicate tours ; Sorts the final result by tour
Why: Each tour gets its own window of rows.

Type: short
Q: August is missing from the table. What does LAG compare September with?
A: July
Choices: A zero for August ; An estimated August ; Nothing, and it raises an error
Why: LAG looks one row back, whatever date that row has.

Type: explain
Q: Why should you check for missing months before reporting month-on-month change?
Model: The previous row may be two or more months earlier, so the change would be labelled as one month when it is not. Filling the gaps with a calendar table or noting them keeps the comparison honest.
Why: The function follows row order and knows nothing about the calendar.
