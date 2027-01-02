---
id: sql-change
title: Inserting, updating and transactions
unit: data
visuals: cmap:INSERT ; UPDATE ; DELETE ; Transaction ; Rollback | links
builds_on: sql-design
sources: Transactions, PostgreSQL documentation => https://www.postgresql.org/docs/current/tutorial-transactions.html ;; Transaction Isolation, PostgreSQL documentation => https://www.postgresql.org/docs/current/transaction-iso.html ;; UPDATE, PostgreSQL documentation => https://www.postgresql.org/docs/current/sql-update.html ;; Transaction, SQLite documentation => https://www.sqlite.org/lang_transaction.html
---

## Why it matters

In this lesson: adding, changing and removing rows, and doing several changes as one.

A booking is more than one write: take the places, record who took them. If the power fails between the two, you have lost seats or a phantom guest. Databases give you a way to make that impossible.

## The basic idea

`INSERT` adds rows, `UPDATE` changes them and `DELETE` removes them. A **transaction** groups statements so that either all of them happen or none do. You start with `BEGIN`, finish with `COMMIT`, or undo with `ROLLBACK`.

## How it works

```sql
INSERT INTO bookings (tour_id, name, guests) VALUES (1, 'Ava', 2);
UPDATE bookings SET guests = 3 WHERE id = 7;
DELETE FROM bookings WHERE id = 9;
```

List the columns in an `INSERT`, so it still works when the table gains one. Add `RETURNING id` to get the new ID back, which both PostgreSQL and SQLite support.

Now the booking itself:

```sql
BEGIN;
UPDATE tours SET spots = spots - 2
WHERE id = 1 AND spots >= 2;
INSERT INTO bookings (tour_id, name, guests) VALUES (1, 'Ava', 2);
COMMIT;
```

The `WHERE` on the update is the room check, done in the same step as the change. In your program, look at how many rows it changed. If the answer is 0, the tour is full, so roll back and do not insert.

If any statement fails, send `ROLLBACK`. PostgreSQL will refuse further work in a failed transaction until you do. Constraints help here too: a `CHECK (spots >= 0)` on the table stops overbooking even if someone writes the update carelessly.

Example: Two guests each ask for the last 2 spots at the same moment. In PostgreSQL the second update waits for the first transaction to finish, then checks `spots >= 2` again against the new value, which is 0. It changes no rows, and that guest is told the walk is full. Reading the count first and writing it later would have let both through.

## Watch out for

An `UPDATE` or `DELETE` without `WHERE` applies to **every row**. Before a risky change, run a `SELECT` with the same `WHERE` to see what it will touch, or work inside a transaction so you can `ROLLBACK`.

Keep transactions short. Do not hold one open while you wait for a payment service or send an email, because others may be stuck behind your locks.

After `COMMIT`, `ROLLBACK` cannot help. That is what backups are for.

## Questions

Type: short
Q: Which command undoes the changes of an open transaction?
A: ROLLBACK
Choices: COMMIT ; DELETE ; BEGIN
Why: ROLLBACK discards everything since BEGIN.

Type: short
Q: What does UPDATE bookings SET guests = 1 do with no WHERE?
A: Sets guests to 1 in every row
Also: updates every row ; changes all rows
Choices: Changes only the first row ; Raises an error ; Changes nothing
Why: Without a condition, every row matches.

Type: short
Q: What makes the changes in a transaction permanent?
A: COMMIT
Choices: BEGIN ; ROLLBACK ; SELECT
Why: Until COMMIT, the work can still be undone.

Type: short
Q: An UPDATE with AND spots >= 2 changes 0 rows. What does that tell your program?
A: Fewer than 2 spots were left, or no such tour exists
Also: there was not enough room
Choices: The update succeeded ; The database is down ; The booking already has 2 guests
Why: The condition matched nothing, so nothing was taken.

Type: short
Q: Which clause hands back the ID of a newly inserted row?
A: RETURNING
Choices: ORDER BY ; HAVING ; COMMIT
Why: RETURNING reports values from the rows a statement just wrote.

Type: short
Q: Why not wait for an email service while a transaction is open?
A: Other requests may be blocked by its locks
Choices: Emails cannot be sent from servers ; The email would be rolled back ; COMMIT would delete the email
Why: Locks last until the transaction ends, and an outside service can be slow.

Type: explain
Q: Why is reading the spot count, checking it in Python and then writing a new count risky?
Model: Two requests can both read the same old number before either writes, so both think there is room. Putting the condition inside the UPDATE makes checking and changing one step.
Why: The gap between a check and a write is where double bookings happen.
