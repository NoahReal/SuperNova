---
id: database
title: The database: the app's memory
unit: picture
visuals: cmap:Tables ; Rows ; Columns ; SQL ; SQLite | links
builds_on: backend
---

## Why it matters

Without a database, an app would forget everything the moment it restarted. Almost every business system is a database with screens on top.

## The basic idea

A database stores information in tables, like spreadsheets. Each table holds one kind of thing; each row is one item; each column is one detail about it. Programs ask the database questions in a language called SQL, such as "give me all deals at this store this week".

## In your app

Family Table uses SQLite, a database that lives in a single file (`demo.db`). Its 15 tables are defined in `backend/app/models.py`, including `User`, `Household`, `Store`, `Product`, `Deal`, `Recipe` and `MealPlan`.

```python
class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    email: str = Field(index=True, unique=True)
    password_hash: str
    role: str = "customer"  # customer | teammate | admin
```

Each line is a column. `id` is the primary key, a unique number for every user. `email` must be unique, so two accounts can't share one.

## Going deeper

SQLModel, the library used here, lets you describe tables as Python classes and writes the SQL for you. For bigger apps, teams switch from SQLite to a database server such as PostgreSQL, which handles many users writing at once.

## In context

Your bank balance, your Instagram posts and your course marks all sit in database tables like these.
## Questions

Type: recall
Q: In a database table, what is one row?
A: One item, such as one user
Also: one record ; one item
Choices: One kind of thing ; One detail about every item
Why: Tables hold a kind of thing, rows are items, columns are details.

Type: short
Q: Which database does Family Table use?
A: SQLite
Choices: MongoDB ; Excel
Why: SQLite keeps the whole database in one file.

Type: recall
Q: What is a primary key?
A: A unique identifier for each row
Also: unique id ; a unique number for each row
Choices: A password ; The first column name
Why: The `id` column gives every row a unique number.

Type: explain
Q: Explain to a friend, in two to four sentences: the database: the app's memory. Use Family Table as your example.
Model: A database stores information in tables, like spreadsheets. Each table holds one kind of thing; each row is one item; each column is one detail about it. Programs ask the database questions in a language called SQL, such as "give me all deals at this store this week".
