---
id: orm-migrations
title: ORMs and migrations
unit: data
visuals: cmap:ORM ; Model ; Session ; Migration ; Alembic | links
builds_on: sql-index
sources: ORM Quick Start, SQLAlchemy documentation => https://docs.sqlalchemy.org/en/latest/orm/quickstart.html ;; Auto Generating Migrations, Alembic documentation => https://alembic.sqlalchemy.org/en/latest/autogenerate.html ;; SQL Relational Databases, FastAPI => https://fastapi.tiangolo.com/tutorial/sql-databases/
---

## Why it matters

In this lesson: models, sessions, queries in Python and changing a live database safely.

Your API needs to turn rows into objects and back. And your tables will change: next month someone wants a phone number on each booking, while real bookings are already stored. You need a way to do both without retyping SQL by hand on a live server.

## The basic idea

An **ORM** (object-relational mapper) lets you work with rows as objects. A **migration** is a small versioned script that changes the database's structure. In Python, **SQLAlchemy** is a widely used ORM and **Alembic** is its migration tool.

## How it works

Each class is a table, called a **model**:

```python
class Base(DeclarativeBase):
    pass
class Booking(Base):
    __tablename__ = "bookings"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str]
    guests: Mapped[int]
```

A **session** is your conversation with the database, and it runs inside a transaction:

```python
with Session(engine) as session:
    session.add(Booking(name="Ava", guests=2))
    session.commit()
    query = select(Booking).where(Booking.guests >= 2)
    for booking in session.scalars(query):
        print(booking.name)
```

`engine` comes from `create_engine` with your database address, read from an environment variable. The query is turned into SQL with the values sent separately.

For structure changes, run `alembic init alembic` once and point it at your database and models. Then, for each change, `alembic revision --autogenerate -m "add phone"` writes a script, and `alembic upgrade head` applies it. The scripts go in Git, so every machine reaches the same structure in the same order.

Example: You add `phone: Mapped[str | None]` to `Booking`. Autogenerate writes a script that adds a `phone` column allowing NULL, so the 500 existing bookings stay valid. You read it, run it on a copy of the data, then run it for real.

## Watch out for

Always **read** a generated migration. Autogenerate cannot tell that you renamed a column. It sees one dropped and another added, which throws the data away. Edit the script to rename instead, and take a backup before changing a live database.

An ORM hides the SQL, so it can hide waste too. Looping over 50 tours and touching each one's bookings can fire 51 queries. Ask for them up front, for example with `selectinload`, and turn on `echo=True` while developing to see what is sent.

ORMs do not replace SQL. You will still read it, and write it for reports.

## Questions

Type: short
Q: What does an ORM let you do?
A: Work with database rows as objects in your code
Choices: Run a database without any storage ; Skip designing tables ; Encrypt every row
Why: It maps classes to tables and objects to rows.

Type: short
Q: What is a migration?
A: A versioned script that changes the database structure
Choices: A copy of all the rows ; A move to another programming language ; A slow query
Why: Running the scripts in order brings any copy of the database up to date.

Type: short
Q: Which command applies all pending Alembic migrations?
A: alembic upgrade head
Choices: alembic init alembic ; alembic revision --autogenerate ; git push
Why: head means the newest revision, while revision only writes a script.

Type: short
Q: Why might autogenerate lose data when you rename a column?
A: It can write a drop and an add instead of a rename
Also: it sees a drop and an add
Choices: It always empties the table ; It renames the database ; It deletes your models
Why: It compares structures and cannot know that two names mean the same data.

Type: short
Q: After session.add, which call saves the booking for good?
A: session.commit()
Also: commit
Choices: session.scalars() ; select() ; create_engine()
Why: The session works inside a transaction until you commit.

Type: short
Q: Why should a new column on a table full of rows often allow NULL at first?
A: Existing rows have no value for it
Also: old rows have no value
Choices: NULL makes it faster ; Alembic cannot add other columns ; ORMs require it
Why: A required column with no default cannot be filled in for rows already there.

Type: explain
Q: A teammate changes a table by typing SQL straight into the live database. Why is a migration better?
Model: A migration is recorded in Git, can be reviewed and tested, and runs the same way on every machine. A hand edit leaves other copies different and nobody sure what changed.
Why: Structure changes deserve the same history as code changes.
