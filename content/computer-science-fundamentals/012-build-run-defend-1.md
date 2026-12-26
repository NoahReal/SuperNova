---
id: build-run-defend-1
title: Indexes, SQL vs NoSQL and the CAP theorem
unit: build-run-defend
visuals: photo:CAP theorem | links
photo_from: software-cloud-cybersecurity/build-run-defend-1
sources: Database index, Wikipedia => https://en.wikipedia.org/wiki/Database_index ;; CAP theorem, Wikipedia => https://en.wikipedia.org/wiki/CAP_theorem ;; NoSQL, Wikipedia => https://en.wikipedia.org/wiki/NoSQL ;; EXPLAIN QUERY PLAN, SQLite => https://www.sqlite.org/eqp.html
---

## Why it matters

In this lesson: Big-O in practice, database indexing, SQL vs NoSQL, the CAP theorem, load balancers and caching.

Most slow apps are not slow because of clever algorithms gone wrong. They are slow because a database reads every row to find one, or because the same answer is fetched a thousand times. These are the fixes working developers reach for first.

## The basic idea

In real systems, Big-O shows up as "does this get worse as we grow?" A query that scans every row is O(n): fine at 1,000 customers, painful at 10 million. A database **index**, usually a structure called a **B-tree**, keeps a column's values sorted so a lookup takes O(log n). Because each B-tree node holds hundreds of keys, even a billion-row table is only a handful of levels deep.

**SQL** databases such as PostgreSQL, MySQL and SQLite store data in tables with a fixed schema, support joins across tables and give strong ACID guarantees. **NoSQL** is a loose name for the alternatives: document stores like MongoDB, key-value stores like Redis, wide-column stores like Cassandra. They trade some of SQL's structure for flexible records or easier spreading across many machines.

Spreading data across machines brings the **CAP theorem**, proposed by Eric Brewer in 2000 and proved by Seth Gilbert and Nancy Lynch in 2002. A distributed system can't guarantee all three of **consistency** (every read sees the latest write), **availability** (every request gets an answer) and **partition tolerance** (it keeps working when the network between machines splits). Because network splits do happen, the real choice during a split is consistency or availability.

**Caching** keeps a copy of an answer somewhere faster, such as memory or a Redis server, so repeat requests skip the slow work. A **load balancer** spreads traffic across servers so no single machine is swamped.

## How it works

Example: Find one customer's order among 200,000 rows in SQLite, before and after adding an index.

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE orders (id INTEGER PRIMARY KEY, email TEXT, total REAL)")
db.executemany("INSERT INTO orders (email, total) VALUES (?, ?)",
               ((f"user{i}@example.com", i % 97) for i in range(200_000)))
query = "SELECT total FROM orders WHERE email = 'user123456@example.com'"
print(db.execute("EXPLAIN QUERY PLAN " + query).fetchall()[0][3])
db.execute("CREATE INDEX idx_email ON orders(email)")
print(db.execute("EXPLAIN QUERY PLAN " + query).fetchall()[0][3])
```

The first plan says `SCAN orders`: read all 200,000 rows. After the index, it says `SEARCH orders USING INDEX idx_email`: about 18 comparisons, since 2 to the power 18 is about 262,000.

## Watch out for

Caches go stale. If a price changes in the database but the old value sits in the cache for an hour, customers see the wrong price. Every cache needs a rule for when entries expire or are cleared.

## Questions

Type: short
Q: What data structure do most database indexes use?
A: A B-tree
Also: B-tree ; B+ tree ; balanced tree
Choices: A linked list ; A stack ; A queue
Why: B-trees keep keys sorted and stay only a few levels deep.

Type: short
Q: How does an index change the cost of finding one row by a column's value?
A: From O(n) to about O(log n)
Also: O(log n) ; linear to logarithmic
Choices: From O(1) to O(n) ; From O(log n) to O(n²) ; It makes no difference
Why: Without an index, the database must scan every row.

Type: short
Q: Which of these is a NoSQL database?
A: MongoDB
Also: Redis ; Cassandra
Choices: PostgreSQL ; MySQL ; SQLite
Why: MongoDB stores flexible documents rather than fixed tables.

Type: short
Q: What three properties does the CAP theorem say a distributed system cannot all guarantee?
A: Consistency, availability and partition tolerance
Also: consistency availability partition tolerance
Choices: Cost, accuracy and performance ; Caching, atomicity and privacy ; Capacity, access and persistence
Why: When the network splits, a system must choose consistency or availability.

Type: short
Q: Who first proposed the CAP theorem?
A: Eric Brewer
Also: Brewer
Choices: Edgar F. Codd ; Nancy Lynch alone ; Linus Torvalds
Why: Brewer proposed it in 2000; Gilbert and Lynch proved it in 2002.

Type: short
Q: What does SQLite's query plan say before the index is added?
A: SCAN orders
Also: scan ; full table scan
Choices: SEARCH orders USING INDEX ; JOIN orders ; CACHE HIT
Why: A scan means every row is read.

Type: explain
Q: Why is it a mistake to cache product prices without an expiry rule?
Model: A cache holds a copy, so when the real price changes in the database, the cached copy stays old. Without a rule to expire or clear entries, customers keep seeing and possibly paying the wrong price.
Why: Fast answers are only useful if they are still correct.
