---
id: sql-case
title: "CASE: making categories"
unit: sql
visuals: cmap:CASE ; WHEN ; ELSE ; Bucket ; Conditional total | links
builds_on: sql-dates
sources: Conditional Expressions, PostgreSQL => https://www.postgresql.org/docs/current/functions-conditional.html ;; SQL Language Expressions, SQLite => https://www.sqlite.org/lang_expr.html
---

## Why it matters

In this lesson: CASE, size buckets and counting only some rows.

Your table has guest numbers, but your manager talks about "small groups" and "big groups". The categories people use are often not stored anywhere. You can make them in the query, without changing the data.

## The basic idea

`CASE` is SQL's if-then, and it works in SELECT, in ORDER BY and inside functions such as SUM. It looks at each row and returns the value for the **first** condition that is true. The result acts like a new column that you can group and count.

## How it works

The shape is `CASE WHEN test THEN value ... ELSE other END`. Conditions are checked from the top, and checking stops at the first match. `ELSE` catches everything left over. Without it, unmatched rows get `NULL`, which means no value.

Splitting numbers into ranges is called **bucketing**. Put the tests in order so each one only needs an upper limit.

A second use is **conditional aggregation**: put a CASE inside `SUM` to count or add only some rows, and get several measures side by side.

Example: Seven bookings have 4, 6, 9, 2, 12, 5 and 14 guests, and the booking of 2 was cancelled (invented data). This sorts the other six into sizes:

```
SELECT CASE WHEN guests <= 4 THEN 'small'
            WHEN guests <= 9 THEN 'medium'
            ELSE 'large' END AS size,
       COUNT(*) AS bookings, SUM(guests) AS people
FROM bookings WHERE status <> 'cancelled'
GROUP BY size;
```

Small has 1 booking with 4 people. Medium has 3 bookings (6, 9 and 5) with 20. Large has 2 (12 and 14) with 26. Together that is 50 people. To count cancellations next to everything else, drop the WHERE and add `SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) AS cancelled`.

You can group by the new label and still order the result sensibly. Alphabetical order puts large first, so sort by a number instead, such as `ORDER BY MIN(guests)`, which lists small, then medium, then large. Readers expect categories in their natural order.

## Watch out for

Order matters. If `guests <= 9` came first, a group of 4 would be labelled medium and never reach the small test. Check the edges too: decide whether 4 is small or medium, and use `<=` or `<` to match. Gaps such as "under 4" and "over 4" leave exactly 4 in the ELSE bucket, which is a common surprise. Finally, write the bucket limits in your report, because "large group" means nothing without them.

## Questions

Type: short
Q: A row passes two of the WHEN tests. Which value does CASE return?
A: The one from the first true test
Choices: The one from the last true test ; Both values joined ; NULL
Why: CASE stops as soon as one condition is true.

Type: short
Q: No test matches and there is no ELSE. What is the result?
A: NULL
Choices: 0 ; The first value ; An empty query
Why: SQL has nothing to return, so it gives no value.

Type: short
Q: With the limits in the example, what size is a booking of 9?
A: Medium
Choices: Small ; Large ; No size
Why: 9 fails the first test and passes guests <= 9.

Type: short
Q: Which word closes a CASE expression?
A: END
Choices: STOP ; DONE ; ENDCASE
Why: Every CASE finishes with END, often followed by AS and a name.

Type: short
Q: What does `SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END)` give?
A: The number of cancelled rows
Choices: The number of guests who cancelled ; The number of all rows ; The money refunded
Why: Each cancelled row adds 1 and every other row adds 0.

Type: short
Q: Why put `guests <= 4` before `guests <= 9`?
A: Otherwise small groups would be labelled medium
Choices: SQL requires numbers in rising order ; It makes the table smaller ; ELSE would be ignored
Why: A 4 also passes the wider test, and the first pass wins.

Type: explain
Q: Your manager asks why the count of large groups changed after you edited the query. Why should bucket limits be written in the report?
Model: The same data gives different counts when a limit moves, so a number such as "two large groups" only has meaning with the rule beside it. Writing it lets others reproduce and compare the figure.
Why: A category is a definition you chose, not a fact in the data.
