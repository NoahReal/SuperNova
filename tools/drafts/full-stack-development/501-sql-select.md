---
id: sql-select
title: Asking questions with SELECT
unit: data
visuals: cmap:Table ; SELECT ; WHERE ; ORDER BY ; NULL | links
builds_on: api-outside
sources: Querying a Table, PostgreSQL documentation => https://www.postgresql.org/docs/current/tutorial-select.html ;; SELECT, PostgreSQL documentation => https://www.postgresql.org/docs/current/sql-select.html ;; SELECT, SQLite documentation => https://www.sqlite.org/lang_select.html
---

## Why it matters

In this lesson: tables, SELECT, filtering with WHERE, sorting, limits and NULL.

Every booking your business takes ends up in a database. **SQL** is the language for asking it questions, such as who is on Saturday's walk. It has outlasted many web frameworks, so it is time well spent.

## The basic idea

A **table** is a grid with named **columns**, and each **row** is one thing, such as one booking. A `SELECT` statement describes the result you want, and the database works out how to get it. Asking never changes the data.

## How it works

Say you have a `bookings` table with the columns `id`, `name`, `tour`, `guests`, `day` and `email`.

```sql
SELECT name, guests
FROM bookings
WHERE tour = 'Waterfront' AND guests >= 2
ORDER BY guests DESC, name
LIMIT 5;
```

Read it in parts. `FROM` names the table. `WHERE` keeps the rows that pass a test. `SELECT` picks the columns to show. `ORDER BY` sorts, with `DESC` for largest first and a second column to break ties. `LIMIT` stops after that many rows.

Text goes in single quotes, and equality is one `=`. Combine tests with `AND`, `OR` and `NOT`, using brackets when you mix them. `IN ('Ghosts', 'Old Town')` matches any item in a list. `LIKE 'A%'` matches text starting with A. In PostgreSQL `LIKE` cares about capitals and `ILIKE` does not.

`SELECT *` returns every column, which is handy while exploring. In an app, name the columns you need, so a new private column is not sent out by accident. Without `ORDER BY`, the database may return rows in any order.

Example: Waterfront has bookings for Ava with 2 guests, Mei with 3 and Sam with 1. The query drops Sam, because 1 is below 2, then sorts the rest largest first. You get Mei, 3, then Ava, 2.

## Watch out for

`NULL` means unknown or missing, and it is not equal to anything, even another `NULL`. `WHERE email = NULL` returns no rows at all. Write `email IS NULL`, or `IS NOT NULL` for the rows that have one.

When your code adds a visitor's words to a query, never join them into the SQL string. A crafted entry can rewrite your query, which is called **SQL injection**. Send a placeholder and pass the value separately, as in `execute("SELECT name FROM bookings WHERE tour = ?", (tour,))` with SQLite. PostgreSQL drivers for Python use `%s` as the placeholder.

## Questions

Type: short
Q: Which clause keeps only the rows that pass a test?
A: WHERE
Choices: FROM ; ORDER BY ; LIMIT
Why: WHERE is applied to each row to decide whether it stays.

Type: short
Q: How do you find bookings with no email recorded?
A: WHERE email IS NULL
Also: email IS NULL ; IS NULL
Choices: WHERE email = NULL ; WHERE email = '' ; WHERE email = 0
Why: NULL is tested with IS NULL, because = never matches it.

Type: short
Q: Which ending gives the three largest bookings?
A: ORDER BY guests DESC LIMIT 3
Choices: ORDER BY guests LIMIT 3 ; LIMIT 3 WHERE guests ; WHERE guests = 3
Why: Sort from largest to smallest first, then keep three rows.

Type: short
Q: What does LIKE 'A%' match?
A: Text that starts with A
Choices: Text that ends with A ; Exactly the two characters A and % ; Any text without an A
Why: The percent sign stands for any run of characters, including none.

Type: short
Q: Without ORDER BY, what order do rows come back in?
A: No guaranteed order
Also: any order ; it is not guaranteed
Choices: The order they were added ; Alphabetical order ; Largest id first
Why: The database is free to return them however is convenient.

Type: short
Q: How should a visitor's search word reach your query?
A: As a separate value for a placeholder
Also: a parameter ; parameterised query
Choices: Joined onto the SQL string ; Typed into the table name ; Wrapped in extra quotes by hand
Why: The database then treats it only as data and never as SQL.

Type: explain
Q: A report uses WHERE tour != 'Ghosts', yet bookings with no tour recorded are missing. Why?
Model: Their tour is NULL, and comparing NULL with anything gives unknown, not true, so WHERE drops them. Add OR tour IS NULL if they should be included.
Why: A row is kept only when the test is true, and unknown is not true.
