---
id: databases
title: Databases and SQL
unit: data
visuals: cmap:Relational databases ; Tables, rows and columns ; SQL ; Keys and joins ; Transactions
builds_on: trees
---

## Why it matters

Almost every app, from banking to Instagram, keeps its important data in a database. SQL, the language for asking databases questions, is one of the most widely used programming languages in the world.

## The basic idea

A relational database stores data in tables of rows and columns, like linked spreadsheets. Each row has a primary key that identifies it uniquely; a foreign key in another table points to it, linking, for example, orders to the customers who made them.

SQL (Structured Query Language) asks questions: SELECT name FROM customers WHERE city = 'Halifax' returns the names of customers in Halifax. A JOIN combines tables, such as listing every order with its customer's name.

## How it works

Databases guarantee reliability through transactions: a group of changes that either all happen or none do. Moving money between accounts subtracts from one and adds to the other; if the system crashes halfway, the transaction is rolled back so no money vanishes.

NoSQL databases, like MongoDB or Firebase, store flexible documents instead of strict tables, trading some guarantees for easier scaling and changing structures; many apps use both kinds.

## A closer look

Indexes make queries fast. Without one, finding a customer by email means scanning every row; with an index on the email column, the database jumps almost straight to it using a B-tree. Adding the right index can turn a query from minutes into milliseconds, and is often the single biggest speed-up in a slow web app.

## Watch out for

Spreadsheets are not databases: they lack enforced types, relationships and transactions, which is why businesses that outgrow them run into errors.
## Questions

Type: recall
Q: What is a primary key?
A: A column whose value uniquely identifies each row in a table.
Why: Foreign keys point to it.

Type: short
Q: Write an SQL query to get the names of customers whose city is Toronto from a table called customers.
A: SELECT name FROM customers WHERE city = 'Toronto';
Also: SELECT name FROM customers WHERE city = 'Toronto' ; SELECT name FROM customers WHERE city = "Toronto"
Why: SELECT, FROM, WHERE.

Type: recall
Q: What does a transaction guarantee?
A: A group of changes either all happen or none do, so the database is never left half-updated.
Why: Essential for money transfers.

Type: recall
Q: How does an index speed up a query?
A: It keeps a sorted structure, usually a B-tree, so the database can jump to matching rows instead of scanning every row.
Why: Often the biggest speed-up.

Type: explain
Q: In two to four sentences of your own, explain databases and SQL, with one specific example.
Model: A relational database stores data in tables of rows and columns, like linked spreadsheets. Each row has a primary key that identifies it uniquely; a foreign key in another table points to it, linking, for example, orders to the customers who made them.
