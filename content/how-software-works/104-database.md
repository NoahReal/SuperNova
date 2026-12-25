---
id: database
title: The database: the app's memory
unit: picture
visuals: cmap:Tables ; Rows ; Columns ; SQL ; SQLite | links
builds_on: backend
sources: Relational database, Wikipedia => https://en.wikipedia.org/wiki/Relational_database ;; SQL, Wikipedia => https://en.wikipedia.org/wiki/SQL ;; SQLite, Wikipedia => https://en.wikipedia.org/wiki/SQLite
---

## Why it matters

In this lesson: tables, rows and columns, primary keys, SQL and SQLite.

Without a database, an app would forget everything the moment it restarted. Almost every business system, from a bank to a school's marks portal, is a database with screens on top. Learn how one is shaped and you can understand most of them.

## The basic idea

A **relational database** stores information in tables, a bit like spreadsheets. Each table holds one kind of thing, such as users or deals. Each **row** is one item, and each **column** is one detail about it, such as an email or a price. Every row gets a **primary key**, a unique ID that never repeats, so the app can point to exactly one row.

Programs ask the database questions in a language called **SQL** (Structured Query Language), first developed at IBM in the 1970s. A query reads almost like English: "select the product and price from deals where the store is Charlottetown".

## How it works

Family Table uses **SQLite**, a database that lives in a single file (`demo.db`) instead of on a separate server. Its 15 tables are defined in `backend/app/models.py`, including `User`, `Household`, `Store`, `Product`, `Deal`, `Recipe` and `MealPlan`. The library SQLModel lets you describe each table as a Python class and writes the SQL for you. In the `User` class, `id` is the primary key and `email` is marked unique, so two accounts can't share one.

Example: Python ships with SQLite built in, so you can run a real database in a few lines. This creates a `deal` table, adds three rows and asks for the Charlottetown deals, cheapest first.

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE deal (id INTEGER PRIMARY KEY, product TEXT, store TEXT, price REAL)")
db.executemany("INSERT INTO deal (product, store, price) VALUES (?, ?, ?)", [
    ("Apples 3 lb", "Charlottetown", 4.99),
    ("Milk 4 L", "Charlottetown", 6.29),
    ("Eggs 12", "Summerside", 3.99),
])
rows = db.execute("SELECT product, price FROM deal WHERE store = ? ORDER BY price",
                  ("Charlottetown",)).fetchall()
print(rows)
```

It prints `[('Apples 3 lb', 4.99), ('Milk 4 L', 6.29)]`. The eggs are skipped because they're in Summerside. SQLite filled in the `id` column by itself: 1, 2 and 3.

SQLite is perfect for one app on one machine. When many users write at the same moment, teams usually move to a database server such as PostgreSQL.

## Watch out for

Never build a query by gluing user input into the SQL text. If someone types `'; DROP TABLE deal; --` as a store name, a careless query could run it. The `?` placeholders in the example hand the values over separately, so the database treats them as data, never as commands.

## Questions

Type: short
Q: In a database table, what is one row?
A: One item, such as one user or one deal
Also: one item ; one record
Choices: One detail about every item ; The whole database ; A query
Why: Rows are items; columns are the details about each item.

Type: short
Q: What is a primary key?
A: A unique ID for each row
Also: a unique identifier ; unique id
Choices: The password to the database ; The first column's name ; The biggest number in the table
Why: The primary key lets the app point to exactly one row.

Type: short
Q: What language do programs use to ask a relational database questions?
A: SQL
Also: Structured Query Language
Choices: CSS ; HTML ; JSON
Why: SQL, from IBM in the 1970s, is still the standard way to query tables.

Type: short
Q: Which database does Family Table use?
A: SQLite
Choices: PostgreSQL ; MongoDB ; Oracle
Why: SQLite keeps the whole database in one file, `demo.db`.

Type: short
Q: In the Python example, why are the eggs missing from the result?
A: Their store is Summerside, not Charlottetown
Also: wrong store ; they are in Summerside
Choices: They are the cheapest ; They have no ID ; SQLite deletes eggs
Why: The `WHERE store = ?` part keeps only Charlottetown rows.

Type: short
Q: Why is the `email` column marked unique in the `User` table?
A: So two accounts can't share the same email
Also: no duplicate emails ; one account per email
Choices: To make emails load faster ; To hide emails from admins ; To sort users by email
Why: A unique column rejects any row that repeats a value already there.

Type: short
Q: What protects a query from SQL injection?
A: Passing values separately with placeholders
Also: placeholders ; parameterized queries ; parameters
Choices: Making the table name longer ; Using bigger primary keys ; Sorting the results
Why: Placeholders make the database treat user input as data, never as SQL commands.
