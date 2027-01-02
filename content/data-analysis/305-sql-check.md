---
id: sql-check
title: Double counting, missing rows and other silent mistakes
unit: sql
visuals: cmap:Fan-out ; LEFT JOIN ; NULL ; COALESCE ; Reconcile | links
builds_on: sql-windows
sources: Joins between tables, PostgreSQL => https://www.postgresql.org/docs/current/tutorial-join.html ;; Built-in Aggregate Functions, SQLite => https://www.sqlite.org/lang_aggfunc.html
---

## Why it matters

In this lesson: repeated rows after a join, rows that vanish, NULL and checking totals.

A query with an error stops and tells you. A query with a wrong join runs perfectly and hands you a wrong number. Those are the ones that reach the meeting, where someone decides on extra guides or a new tour because of them.

## The basic idea

After any join, ask two things: did rows get **copied**, and did rows **disappear**? Then compare your total with one you calculated a simpler way.

## How it works

A join repeats a row once for every match. If a booking has two payments (a deposit and a balance), joining bookings to payments gives two rows for it, and its guests are counted twice. This is called **fan-out**. The cure is to total the payments per booking first, then join one row to one row.

A plain `JOIN` keeps only rows with a match, so a tour with no bookings is gone. `LEFT JOIN` keeps every row from the first table and fills the gaps with `NULL`.

`NULL` means unknown or absent. `COUNT(*)` counts rows, while `COUNT(column)` skips NULLs, and `SUM` and `AVG` skip them too. `COALESCE(x, 0)` swaps a NULL for 0.

Example: Booking 1 has 3 guests and payments of $20 and $40. Booking 2 has 2 guests and one payment of $40 (invented data). The real total is 5 guests. Joined directly to payments, the rows are 3, 3 and 2, which sum to 8.

```
WITH paid AS (
  SELECT booking_id, SUM(amount) AS amount
  FROM payments GROUP BY booking_id
)
SELECT SUM(b.guests), SUM(p.amount)
FROM bookings b
LEFT JOIN paid p ON p.booking_id = b.id;
```

This returns 5 guests and $100. Checking `SELECT SUM(guests) FROM bookings` also gives 5, so the join neither copied nor lost anyone.

Make the check a habit with three numbers: the row count, the count of distinct IDs and the main total, before and after each join. If rows go up while distinct IDs stay the same, something was copied. If distinct IDs go down, something was dropped. Write the checks down beside the report, so the next person can run them again.

## Watch out for

Adding `DISTINCT` to make a number look right hides the cause, and `SUM(DISTINCT guests)` would merge two different bookings that both had 2 guests. Fix the grain of the join. Also watch filters on a LEFT JOIN: a condition on the second table in `WHERE` throws away the NULL rows again. Put it in the `ON` clause.

## Questions

Type: short
Q: A booking with 3 guests has two payment rows. After a direct join, how many guests does SUM count for it?
A: 6
Choices: 3 ; 5 ; 9
Why: The booking row is repeated once per payment.

Type: short
Q: What is the reliable fix for fan-out here?
A: Total payments per booking before joining
Choices: Add DISTINCT to SUM ; Delete one of the payments ; Divide every result by two
Why: One row per booking on both sides means nothing repeats.

Type: short
Q: Which join keeps a tour that has no bookings?
A: LEFT JOIN from tours to bookings
Choices: A plain JOIN ; Any join with GROUP BY ; A join with DISTINCT
Why: LEFT JOIN keeps every row from the table on the left.

Type: short
Q: A column holds 4, NULL and 8. What does AVG give?
A: 6
Choices: 4 ; 0 ; NULL
Why: AVG skips the NULL and divides 12 by 2.

Type: short
Q: What does `COALESCE(SUM(amount), 0)` do when there are no payments?
A: Returns 0 instead of NULL
Choices: Removes the row ; Raises an error ; Returns the largest payment
Why: COALESCE gives the first value that is not NULL.

Type: short
Q: How can you check that a join did not change the guest total?
A: Compare it with a SUM over bookings alone
Choices: Run the same query twice ; Count the columns ; Sort by guest number
Why: A second, simpler route to the number exposes copies and losses.

Type: explain
Q: Why is adding DISTINCT a risky way to repair an inflated total?
Model: It removes equal values rather than duplicated rows, so two real bookings with the same number of guests would be merged. It also leaves the faulty join in place for other columns.
Why: Repair the cause, which is the join, not the symptom.
