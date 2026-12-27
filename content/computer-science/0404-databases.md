---
id: databases
title: Databases and SQL
unit: data
visuals: cmap:Relational databases ; Tables, rows and columns ; SQL ; Keys and joins ; Transactions
builds_on: trees
sources: Relational database, Wikipedia => https://en.wikipedia.org/wiki/Relational_database ;; SQL, Wikipedia => https://en.wikipedia.org/wiki/SQL ;; Edgar F. Codd, Wikipedia => https://en.wikipedia.org/wiki/Edgar_F._Codd ;; ACID, Wikipedia => https://en.wikipedia.org/wiki/ACID
---

## Why it matters

In this lesson: relational tables, primary and foreign keys, SQL queries and joins, transactions, indexes and NoSQL databases.

Almost every app, from your bank to Instagram, keeps its important data in a database. SQL, the language for asking databases questions, is one of the most widely used programming languages in the world, and it is a common requirement in business and data jobs.

## The basic idea

A **relational database** stores data in tables of rows and columns, like linked spreadsheets with strict rules. The idea came from Edgar F. Codd, a researcher at IBM, in 1970. Each row has a **primary key** that identifies it uniquely, such as a customer number. A **foreign key** in another table points to it, linking, for example, each order to the customer who placed it.

**SQL** (Structured Query Language), developed at IBM in the 1970s, asks questions. `SELECT name FROM customers WHERE city = 'Halifax'` returns the names of customers in Halifax. A **JOIN** combines tables, such as listing every order together with its customer's name.

Databases guarantee reliability through **transactions**: a group of changes that either all happen or none do. Moving $100 between accounts subtracts from one and adds to the other. If the system crashes halfway, the transaction is rolled back, so no money vanishes or appears from nowhere.

**NoSQL** databases, such as MongoDB or Firebase, store flexible documents instead of strict tables. They trade some guarantees for easier scaling and changing structure, and many apps use both kinds.

## How it works

Example: Suppose a store's `customers` table has 10 million rows and you run a query to find one customer by email. Without an **index**, the database must scan every row, up to 10,000,000 comparisons. With an index on the email column, it uses a B-tree where each node can hold hundreds of keys. If each node has about 200 children, then 200 × 200 × 200 = 8,000,000, so about four levels cover all 10 million rows. The lookup drops from millions of checks to a handful of steps, often turning a query that took seconds into one that takes a millisecond. Adding the right index is often the single biggest speed-up for a slow web app. The cost is that every insert must also update the index, so tables that are written to constantly should not have indexes on every column.

## Watch out for

Spreadsheets are not databases. They do not enforce data types, relationships or transactions, so two people can overwrite each other's changes or type text into a number column. That is why businesses that outgrow spreadsheets often run into costly errors.

## Questions

Type: short
Q: What uniquely identifies each row in a relational table?
A: A primary key
Also: primary key
Choices: A foreign key ; An index ; A column name
Why: No two rows can share the same primary key.

Type: short
Q: What links an order to the customer who placed it?
A: A foreign key
Also: foreign key
Choices: A primary key ; A transaction ; A JOIN index
Why: The foreign key in the orders table points to a customer's primary key.

Type: short
Q: Which SQL keyword combines rows from two tables?
A: JOIN
Choices: SELECT ; WHERE ; INSERT
Why: A JOIN matches rows using related keys.

Type: short
Q: Who proposed the relational database model in 1970?
A: Edgar F. Codd
Also: Codd ; Ted Codd
Choices: Tim Berners-Lee ; Larry Ellison ; Grace Hopper
Why: Codd worked at IBM, which also developed SQL.

Type: short
Q: What happens to a transaction if the system crashes halfway through?
A: It is rolled back
Also: rolled back ; none of the changes happen
Choices: It finishes later automatically ; Half the changes are kept ; The database is deleted
Why: A transaction is all or nothing.

Type: short
Q: About how many levels does a B-tree index with about 200 children per node need for 10 million rows?
A: About 4
Also: 4 ; four
Choices: About 20 ; About 200 ; About 1
Why: Three levels reach about 8 million, so a fourth covers 10 million.

Type: explain
Q: Why shouldn't you add an index to every column of a table?
Model: Each index speeds up reads on its column, but it also has to be updated every time a row is inserted, changed or deleted. Indexes also take up storage space. On a table that is written to often, too many indexes slow down every write, so you index only the columns you search or join on.
Why: Indexes trade faster reads for slower writes.
