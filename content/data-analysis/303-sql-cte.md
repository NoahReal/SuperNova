---
id: sql-cte
title: Breaking a hard question into steps with WITH
unit: sql
visuals: cmap:WITH ; CTE ; Step ; Grain ; Average of totals | links
builds_on: sql-case
sources: The WITH Clause, SQLite => https://www.sqlite.org/lang_with.html ;; WITH Queries (Common Table Expressions), PostgreSQL => https://www.postgresql.org/docs/current/queries-with.html
---

## Why it matters

In this lesson: WITH, named steps and what one row stands for.

"On average, how many people are on a ghost tour?" sounds like one query. But the table has one row per booking, and you need an average per tour departure. Try to do it in one go and you get the wrong number.

## The basic idea

Solve it in steps and give each step a name. `WITH` creates a temporary named result, called a **common table expression** or **CTE**, that the query below can read like a table.

## How it works

The shape is `WITH name AS ( SELECT ... ) SELECT ... FROM name`. The CTE exists only while that one statement runs. Nothing is saved or changed.

Before each step, say what one row stands for. This is the **grain** of a table. In `bookings`, one row is one booking. After the first step, one row should be one departure: a tour on a date. Then averaging means what you intend.

You can chain steps by separating them with commas, and a later step can read an earlier one. You write `WITH` only once, at the top. Give each step one job, such as filtering, then totalling, then comparing.

Example: Ghost tour bookings gave departures of 4 guests on June 27, 9 on July 4 and 14 on August 8 (invented data). The Food tour ran with 6 and with 5.

```
WITH runs AS (
  SELECT tour, day, SUM(guests) AS people
  FROM bookings WHERE status <> 'cancelled'
  GROUP BY tour, day
)
SELECT tour, COUNT(*) AS runs, AVG(people) AS avg_people
FROM runs
GROUP BY tour;
```

Ghosts comes out at (4 + 9 + 14) divided by 3, which is 9 people per departure. Food is (6 + 5) divided by 2, which is 5.5. To check the first step, run the inner SELECT on its own and look at the rows.

The other way to write this is a subquery, a SELECT placed inside brackets after FROM. It gives the same result. A CTE reads from top to bottom in the order you thought about the problem, which makes it easier to check now and to change next month.

## Watch out for

`AVG(guests)` on the bookings table gives the average **booking** size, not the average departure. Both run without error, and only one answers the question. Also remember that a departure with no bookings has no rows, so it drops out of the average and makes it look better than it was. If you have a schedule table, join from it. Name steps for what they hold, such as `runs`, not `t1`.

## Questions

Type: short
Q: What does WITH create?
A: A temporary named result for one statement
Choices: A permanent new table ; A copy of the database ; A saved chart
Why: The name can be used only by the query it belongs to.

Type: short
Q: In the bookings table, what does one row stand for?
A: One booking
Choices: One departure ; One tour for the whole season ; One guide
Why: Several bookings can share the same tour and date.

Type: short
Q: After `GROUP BY tour, day`, what does one row stand for?
A: One tour departure
Choices: One guest ; One month ; One booking
Why: There is now one row for each tour on each date.

Type: short
Q: Departures had 4, 9 and 14 people. What is the average?
A: 9
Choices: 27 ; 14 ; 7
Why: 27 people over 3 departures is 9.

Type: short
Q: Why does `AVG(guests)` on bookings not answer the question?
A: It averages booking sizes, not departure totals
Choices: AVG only works after WITH ; It rounds to whole tours ; It counts cancelled rows twice
Why: The grain of the table sets what an average means.

Type: short
Q: How can you check the first step of a CTE?
A: Run its inner SELECT alone and read the rows
Choices: Delete the outer table ; Add more steps ; Rename it until the error goes
Why: You can confirm each stage before building on it.

Type: explain
Q: A tour ran several times with nobody booked. Why might the average departure size from bookings alone be too high?
Model: Empty departures leave no rows in the bookings table, so they are not counted in the average. Joining from a schedule of departures would include them as zeros and lower the figure.
Why: Rows that never existed cannot be averaged.
