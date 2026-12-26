---
id: systems-databases-networ-3
title: Deadlock, virtual memory and relational databases
unit: systems-databases-networ
visuals: photo:Virtual memory | links
builds_on: systems-databases-networ-2
sources: Deadlock (computer science), Wikipedia => https://en.wikipedia.org/wiki/Deadlock_(computer_science) ;; Virtual memory, Wikipedia => https://en.wikipedia.org/wiki/Virtual_memory ;; Database normalization, Wikipedia => https://en.wikipedia.org/wiki/Database_normalization ;; sqlite3, Python documentation => https://docs.python.org/3/library/sqlite3.html
---

## Why it matters

In this lesson: deadlock, virtual memory, relational databases, primary and foreign keys, normalization and indexes.

When an app freezes for no clear reason, or a spreadsheet of customers ends up with three different spellings of one address, you are seeing problems these ideas were invented to solve. They sit underneath every banking system, booking site and school registration portal.

## The basic idea

A **deadlock** happens when two or more tasks each hold something the other needs and each waits forever. Task A locks account 1 and waits for account 2; task B has locked account 2 and is waiting for account 1. Neither can move. A common fix is to make every task lock resources in the same order, for example always the lower account number first.

**Virtual memory** gives every program the illusion of its own large, private memory. The operating system maps each program's addresses onto real RAM in chunks called **pages**, and can move pages that haven't been used lately out to the disk. Programs can't read each other's memory, and the system can run more than fits in RAM, at the cost of slowdowns when pages must come back from disk.

A **relational database** stores data in tables of rows and columns, following a model Edgar F. Codd published at IBM in 1970. Each row has a **primary key**, a value that identifies it uniquely. A **foreign key** is a column that points to a primary key in another table, linking the two. **Normalization** means storing each fact in exactly one place and linking to it, rather than copying it into every row. An **index** is a sorted lookup structure on a column, so the database can find rows without reading the whole table.

## How it works

Example: Store cities and their provinces in SQLite, the small database built into Python.

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE provinces (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE cities (id INTEGER PRIMARY KEY, name TEXT,
                     province_id INTEGER REFERENCES provinces(id));
INSERT INTO provinces VALUES (1, 'Nova Scotia'), (2, 'Prince Edward Island');
INSERT INTO cities VALUES (1, 'Halifax', 1), (2, 'Sydney', 1), (3, 'Charlottetown', 2);
""")
rows = db.execute("""SELECT cities.name, provinces.name FROM cities
                     JOIN provinces ON cities.province_id = provinces.id""")
for row in rows:
    print(row)
```

It prints each city with its province, such as `('Halifax', 'Nova Scotia')`. "Nova Scotia" is stored once. Each city row holds only the foreign key 1, and the `JOIN` follows it. If the province's name ever had to change, you would update one row, not every city.

## Watch out for

Indexes speed up reads but slow down writes, because every insert or update must also update each index. Adding an index to every column is a common beginner mistake. Index the columns you actually search or join on.

## Questions

Type: short
Q: What is a deadlock?
A: Tasks each waiting forever for something another task holds
Also: tasks waiting on each other forever
Choices: A program that runs too fast ; A database with no primary key ; A full hard drive
Why: Each holds a lock the other needs, so none can continue.

Type: short
Q: What is a simple rule that prevents many deadlocks?
A: Always lock resources in the same order
Also: lock in a fixed order ; consistent lock order
Choices: Use more threads ; Never use a database ; Restart the computer every hour
Why: If everyone locks account 1 before account 2, no one can hold 2 while waiting for 1.

Type: short
Q: What are the fixed-size chunks that virtual memory moves between RAM and disk called?
A: Pages
Also: page ; memory pages
Choices: Packets ; Sectors ; Threads
Why: The operating system maps each program's pages onto real memory.

Type: short
Q: Who published the relational model of databases in 1970?
A: Edgar F. Codd
Also: Codd ; Ted Codd
Choices: Tim Berners-Lee ; Larry Ellison ; Grace Hopper
Why: Codd worked at IBM when he proposed storing data in related tables.

Type: short
Q: What does a primary key do?
A: Identifies each row uniquely
Also: uniquely identifies a row
Choices: Encrypts the table ; Sorts the table alphabetically ; Links to another database server
Why: No two rows in a table can share the same primary key.

Type: short
Q: In the example, what links each city to its province?
A: A foreign key
Also: province_id ; foreign key
Choices: An index ; A primary key in the cities table ; A copy of the province's name
Why: province_id points to the primary key of the provinces table.

Type: short
Q: What is the cost of adding an index to a column?
A: Writes get slower
Also: slower inserts and updates ; more storage
Choices: Reads get slower ; The table can no longer be joined ; The column becomes read-only
Why: Every insert or update must keep each index up to date.
