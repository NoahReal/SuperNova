---
id: sql-join
title: Joins
unit: data
visuals: cmap:Join ; Primary key ; Foreign key ; LEFT JOIN ; Alias | links
builds_on: sql-group
sources: Joins Between Tables, PostgreSQL documentation => https://www.postgresql.org/docs/current/tutorial-join.html ;; Table Expressions, PostgreSQL documentation => https://www.postgresql.org/docs/current/queries-table-expressions.html ;; SELECT, SQLite documentation => https://www.sqlite.org/lang_select.html
---

## Why it matters

In this lesson: matching keys, inner joins, left joins and totals across two tables.

A well-built database keeps each fact once. The tour's name and price live in one table and the bookings in another. To show a booking with its tour, or a day's income, you have to put them back together.

## The basic idea

A **join** pairs up rows from two tables that match on a condition. Usually one table holds the other's ID. That ID is a **primary key** where it is defined and a **foreign key** where it points back.

## How it works

Here `tours` has `id`, `title` and `price`, and `bookings` has `id`, `tour_id`, `name` and `guests`.

```sql
SELECT b.name, t.title, b.guests * t.price AS cost
FROM bookings AS b
JOIN tours AS t ON t.id = b.tour_id
ORDER BY cost DESC;
```

`AS b` gives a table a short **alias**, so `b.name` says exactly which table a column comes from. `ON` states how rows match. `JOIN` on its own means an **inner join**: only pairs that match appear. A tour nobody has booked is left out.

A **left join** keeps every row of the table on the left, filling the missing side with `NULL`:

```sql
SELECT t.title, COALESCE(SUM(b.guests), 0) AS people
FROM tours AS t
LEFT JOIN bookings AS b ON b.tour_id = t.id
GROUP BY t.id, t.title;
```

Now every tour is listed, including the empty ones, which show 0.

Example: Waterfront costs $25 and has bookings of 2 and 3 guests. Ghosts has none. The first query gives two rows costing 50 and 75, sorted 75 first, and no Ghosts. The second gives Waterfront with 5 people and Ghosts with 0. Money is whole dollars here to keep it short, and a real app would store cents.

## Watch out for

Leaving out the condition, or writing one that is always true, pairs every row with every row. Three tours and 1,000 bookings become 3,000 rows. PostgreSQL insists on `ON` or `USING` after a plain `JOIN`, while SQLite lets you forget.

With a left join, a `WHERE` test on the right table, such as `b.guests > 1`, throws away the `NULL` rows and turns it back into an inner join. Put that test in the `ON` clause to keep every tour.

Joining one tour to both its bookings and its reviews repeats rows, so a `SUM` counts some twice. Total each separately.

## Questions

Type: short
Q: Which join lists every tour, even ones with no bookings, when tours is on the left?
A: LEFT JOIN
Choices: Inner JOIN ; CROSS JOIN ; No join at all
Why: A left join keeps all left rows and fills the gaps with NULL.

Type: short
Q: What does a column such as bookings.tour_id, pointing at tours.id, act as?
A: A foreign key
Choices: A primary key of tours ; An index of names ; An alias
Why: It refers to the key of another table.

Type: short
Q: There are 2 bookings for Waterfront and none for Ghosts. How many rows does an inner join of tours and bookings give?
A: 2
Choices: 3 ; 4 ; 0
Why: Each matching pair makes a row, and Ghosts matches nothing.

Type: short
Q: Which part of a join says how the rows match?
A: The ON clause
Also: ON
Choices: The ORDER BY clause ; The LIMIT clause ; The column list
Why: ON holds the condition that pairs a row from each table.

Type: short
Q: In FROM bookings AS b, what is b?
A: A short alias for the table
Also: an alias
Choices: A new table ; A column in bookings ; A filter
Why: Aliases keep column references short and clear.

Type: short
Q: 4 tours are joined to 10 bookings with a condition that is always true. How many rows result?
A: 40
Choices: 10 ; 14 ; 4
Why: Every tour is paired with every booking.

Type: explain
Q: Your left join report should list all tours with their groups larger than 1, but empty tours vanish. What happened, and how do you fix it?
Model: A WHERE test on the bookings table rejects the NULL rows that stand for empty tours. Move the test into the ON clause, so it only limits which bookings are matched.
Why: ON decides what matches, while WHERE removes rows from the finished join.
