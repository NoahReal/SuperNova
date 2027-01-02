---
id: sql-design
title: Designing tables and keys
unit: data
visuals: cmap:Primary key ; Foreign key ; Constraint ; Normalisation | links
builds_on: sql-join
sources: Constraints, PostgreSQL documentation => https://www.postgresql.org/docs/current/ddl-constraints.html ;; Numeric Types, PostgreSQL documentation => https://www.postgresql.org/docs/current/datatype-numeric.html ;; CREATE TABLE, SQLite documentation => https://www.sqlite.org/lang_createtable.html ;; Foreign Key Support, SQLite documentation => https://www.sqlite.org/foreignkeys.html
---

## Why it matters

In this lesson: entities, primary and foreign keys, constraints and storing each fact once.

Code can be rewritten in a week, but years of badly shaped data are painful to fix. Good tables make wrong data impossible to save, whatever bug or person tries.

## The basic idea

Make one table for each kind of thing: guides, tours, departures, bookings. Give every row a **primary key**, and link tables with **foreign keys**. Keep each fact in one place, which is the heart of **normalisation**. Then add **constraints**, rules the database enforces on every write.

## How it works

```sql
CREATE TABLE tours (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL UNIQUE,
  price_cents INTEGER NOT NULL CHECK (price_cents >= 0)
);
CREATE TABLE bookings (
  id INTEGER PRIMARY KEY,
  tour_id INTEGER NOT NULL REFERENCES tours(id),
  email TEXT NOT NULL,
  guests INTEGER NOT NULL CHECK (guests BETWEEN 1 AND 12),
  UNIQUE (tour_id, email)
);
```

`NOT NULL` requires a value. `UNIQUE` forbids repeats, and across two columns it forbids the same pair twice. `CHECK` tests each value. `REFERENCES` means the tour must exist, and by default blocks deleting a tour that still has bookings.

In PostgreSQL, write the ID as `id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY` so that it numbers itself. Use `timestamptz` for moments in time and `numeric` or whole cents for money, never floating point.

Before writing SQL, list the things your business talks about and how they relate: a guide leads many departures, a departure has many bookings. Those nouns are usually your tables.

One-to-many links put the key on the "many" side: many bookings point to one tour. Many-to-many, such as guides and the languages they speak, needs a third table holding pairs.

Example: Someone copies each guide's phone number into every booking. Noor changes number and 40 rows must change, and missing one leaves two answers. With a `guides` table, you change one row. The price a guest actually paid is different: store it on the booking, because it records what happened and must not change when the tour's price does.

## Watch out for

SQLite only enforces foreign keys after `PRAGMA foreign_keys = ON`, which must be set on each connection unless your build enables it. PostgreSQL always enforces them.

Do not squeeze a list into one column, such as `"en,fr,mi"`. You cannot constrain it, join on it or count it cleanly.

Collect only what you need. Personal details you never stored cannot leak.

## Questions

Type: short
Q: Which constraint stops a booking from naming a tour that does not exist?
A: A foreign key
Also: REFERENCES ; foreign key
Choices: A CHECK on guests ; A UNIQUE title ; NOT NULL on email
Why: A foreign key requires the value to match a row in the other table.

Type: short
Q: Which constraint limits guests to the range 1 to 12?
A: CHECK
Also: a CHECK constraint
Choices: UNIQUE ; REFERENCES ; PRIMARY KEY
Why: CHECK refuses any row whose values fail the test.

Type: short
Q: With UNIQUE (tour_id, email), which second booking is refused?
A: The same email on the same tour
Choices: The same email on another tour ; Another email on the same tour ; Any second booking
Why: The rule applies to the pair, not to either column alone.

Type: short
Q: Guides speak many languages and each language is spoken by many guides. How do you model it?
A: A third table of guide and language pairs
Also: a join table ; a junction table ; a third table
Choices: A comma list on the guide ; A column per language on the guide ; One guide per language
Why: A join table turns one many-to-many link into two one-to-many links.

Type: short
Q: How should you store a price of $25.00?
A: As the integer 2500 cents
Also: 2500 cents ; whole cents ; numeric
Choices: As floating point 25.0 ; As the text "$25" ; As a date
Why: Floating point cannot hold many decimal amounts exactly.

Type: short
Q: A tour still has bookings. By default, what happens when you delete it in PostgreSQL?
A: The delete is refused
Choices: The bookings are deleted too ; The bookings point to nothing ; The tour is hidden
Why: The foreign key will not allow a reference to a missing row.

Type: explain
Q: Why copy the price paid onto a booking when the tour table already has a price?
Model: The tour's price can change later, but the booking records what this guest agreed to pay. They are two different facts, so storing both is not harmful duplication.
Why: Normalisation is about storing each fact once, and history is its own fact.
