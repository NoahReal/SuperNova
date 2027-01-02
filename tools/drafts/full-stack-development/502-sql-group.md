---
id: sql-group
title: Counting and grouping
unit: data
visuals: cmap:COUNT ; SUM ; GROUP BY ; HAVING ; Aggregate | links
builds_on: sql-select
sources: Aggregate Functions, PostgreSQL documentation => https://www.postgresql.org/docs/current/tutorial-agg.html ;; Table Expressions, PostgreSQL documentation => https://www.postgresql.org/docs/current/queries-table-expressions.html ;; Built-in Aggregate Functions, SQLite documentation => https://www.sqlite.org/lang_aggfunc.html
---

## Why it matters

In this lesson: COUNT, SUM, averages, GROUP BY, HAVING and column names you choose.

Owners rarely ask to see every row. They ask how many people came, which tour earns most and which ones are not filling. The database can answer these itself, which is far faster than sending every row to your code to add up.

## The basic idea

An **aggregate** function turns many rows into one value. `COUNT`, `SUM`, `AVG`, `MIN` and `MAX` are the ones you need. `GROUP BY` first sorts the rows into piles, then gives you one result row per pile.

## How it works

```sql
SELECT tour,
       COUNT(*) AS bookings,
       SUM(guests) AS people
FROM bookings
WHERE day = 'Saturday'
GROUP BY tour
HAVING SUM(guests) >= 4
ORDER BY people DESC;
```

`AS` names a result column. `COUNT(*)` counts rows, and `SUM(guests)` adds up a column within each group.

There are two filters, and they act at different times. `WHERE` removes rows **before** grouping. `HAVING` removes whole groups **after** the totals are known, so it is the one that can test a `SUM`.

You can group by more than one column. `GROUP BY tour, day` gives one row for each pair that exists, so Saturday's Waterfront walk and Sunday's are totalled separately, which is what you need to see which departures to add or drop.

Think of the order as `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`, then `LIMIT`. Every column you select must either be in `GROUP BY` or sit inside an aggregate. A `name` has many values within one tour, so the database cannot pick one for you. PostgreSQL rejects such a query unless the grouping makes the value certain, as grouping by a table's primary key does.

Example: Saturday has Mei with 3 and Ava with 3 on Waterfront, Liam with 4 on Old Town and Sam with 1 on Ghosts. The groups total 6, 4 and 1. `HAVING` drops Ghosts. The result is Waterfront with 2 bookings and 6 people, then Old Town with 1 booking and 4 people.

## Watch out for

`COUNT(*)` counts every row, while `COUNT(email)` skips rows where `email` is `NULL`. `COUNT(DISTINCT email)` counts different addresses. Choose the one that matches the question you were asked.

`SUM` of no rows gives `NULL`, not 0. Write `COALESCE(SUM(guests), 0)` when a zero is what the page should show. `COALESCE` returns its first argument that is not `NULL`.

## Questions

Type: short
Q: Which clause gives one result row for each tour?
A: GROUP BY tour
Also: GROUP BY
Choices: ORDER BY tour ; WHERE tour ; LIMIT tour
Why: GROUP BY collects rows with the same value into one group each.

Type: short
Q: Which clause filters groups by their totals?
A: HAVING
Choices: WHERE ; ORDER BY ; FROM
Why: HAVING runs after grouping, when sums and counts exist.

Type: short
Q: Three rows have emails 'a@x.com', NULL and 'a@x.com'. What does COUNT(email) give?
A: 2
Choices: 3 ; 1 ; 0
Why: COUNT of a column skips NULL but still counts repeated values.

Type: short
Q: What does SUM(guests) give when no rows match, with no GROUP BY?
A: NULL
Choices: 0 ; An error ; An empty text
Why: There is nothing to add, so use COALESCE if you want 0.

Type: order
Q: Put these parts of a query in the order the database logically applies them.
Items: WHERE ; GROUP BY ; HAVING ; ORDER BY
Why: Rows are filtered, then grouped, then groups are filtered, and the result is sorted last.

Type: short
Q: What does AS do in SUM(guests) AS people?
A: Names the result column people
Choices: Converts the sum to text ; Filters out people with no name ; Saves the total in the table
Why: An alias gives the column a readable name in the result.

Type: explain
Q: A query selects tour, name and SUM(guests) but groups only by tour. Why is that a problem?
Model: A tour has many names, so there is no single name to show beside its total. PostgreSQL refuses the query, and you should drop name or add it to the grouping if you want totals per person.
Why: Each result row stands for a group, so every column must have one value for that group.
