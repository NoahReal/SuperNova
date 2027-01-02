---
id: sql-index
title: Indexes and slow queries
unit: data
visuals: cmap:Index ; Full scan ; Query plan ; EXPLAIN ; N+1 queries | links
builds_on: sql-change
sources: Indexes, PostgreSQL documentation => https://www.postgresql.org/docs/current/indexes.html ;; Using EXPLAIN, PostgreSQL documentation => https://www.postgresql.org/docs/current/using-explain.html ;; EXPLAIN QUERY PLAN, SQLite documentation => https://www.sqlite.org/eqp.html
---

## Why it matters

In this lesson: indexes, query plans, multicolumn indexes and the N+1 problem.

An app that feels instant with 50 bookings can crawl with 500,000. The usual cause is the database reading every row to find a few, and the usual fix takes one line.

## The basic idea

An **index** is a sorted structure kept beside a table, like the index of a book. It lets the database jump to matching rows instead of reading them all, which is called a **full scan** (PostgreSQL says sequential scan). The price is extra space and a little more work on every write.

## How it works

Suppose guests often look up their bookings by email:

```sql
CREATE INDEX idx_bookings_email ON bookings (email);
CREATE INDEX idx_bookings_tour_day ON bookings (tour_id, day);
EXPLAIN ANALYZE
SELECT name FROM bookings WHERE email = 'ava@example.com';
```

Primary keys and `UNIQUE` columns already have indexes. PostgreSQL does not add one to a foreign key column, so that is often worth doing.

The second index covers two columns, and order matters. It serves best for `tour_id` alone or `tour_id` with `day`, much as a phone book sorted by surname helps little with first names.

`EXPLAIN` shows the **query plan**, the method the database chose. `EXPLAIN ANALYZE` also runs the query and reports real times, so take care with statements that change data. In SQLite, use `EXPLAIN QUERY PLAN`, where `SCAN` means reading through and `SEARCH ... USING INDEX` means jumping.

Good candidates are columns you often filter, join or sort on, and that have many different values. A column such as `paid`, with only two values, rarely helps on its own. Fetching fewer columns and rows, with `LIMIT` for long lists, helps as well.

Example: You have 500,000 bookings and want Ava's 3. Without an index, the database examines all 500,000 rows. With one on `email`, it walks a tree a few levels deep to the first match, reads her 3 entries and stops.

## Watch out for

The **N+1 problem** is a slow pattern no single index fixes. Your code runs one query for 50 tours, then one more for each tour's bookings, making 51 round trips. Fetch them together with a join, or with one query using `IN`.

Do not index everything. Unused indexes slow inserts and take space. Measure first, with realistic amounts of data. On a tiny table the database may rightly ignore your index, because reading everything is cheaper.

## Questions

Type: short
Q: What is a database index for?
A: Finding matching rows without reading the whole table
Also: faster lookups
Choices: Keeping a backup of the table ; Checking passwords ; Renaming columns safely
Why: A sorted structure lets the database go almost straight to the matches.

Type: short
Q: What does an index cost you?
A: Extra space and slower writes
Also: space and write time
Choices: Lost rows ; Wrong results on reads ; No more joins
Why: Every insert or change must update the index as well.

Type: short
Q: Which command shows how the database plans to run a query?
A: EXPLAIN
Also: EXPLAIN ANALYZE ; EXPLAIN QUERY PLAN
Choices: DESCRIBE INDEX ; SHOW SPEED ; HAVING
Why: The plan says whether it will scan or use an index.

Type: short
Q: An index is on (tour_id, day). Which filter does it serve least well?
A: day alone
Choices: tour_id alone ; tour_id and day together ; tour_id with a range of days
Why: The entries are sorted by tour first, so one day is spread across them all.

Type: short
Q: Code runs 1 query for 30 guides, then 1 query for each guide's tours. How many queries is that?
A: 31
Choices: 30 ; 2 ; 900
Why: This is the N+1 pattern, and a join would do it in one.

Type: short
Q: Which column does PostgreSQL index for you automatically?
A: The primary key
Also: primary key
Choices: Every foreign key ; Every text column ; Every column you filter on
Why: A primary key needs an index to enforce that it is unique.

Type: explain
Q: You add an index but EXPLAIN on your 10-row test table still shows a full scan. Should you worry?
Model: Not necessarily, since reading 10 rows is cheaper than consulting an index first. Test again with a realistic amount of data before judging it.
Why: The database picks the cheapest plan for the data it actually has.
