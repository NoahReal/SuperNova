---
title: Find Saturday's big groups
lang: sql
goal: Show the `name` and `guests` of every booking on `'Saturday'` with 2 or more guests, largest group first. When two groups are the same size, list them by name.
---

## Setup
```
CREATE TABLE bookings (id INTEGER PRIMARY KEY, name TEXT, tour TEXT, guests INTEGER, day TEXT, email TEXT);
INSERT INTO bookings VALUES
  (1, 'Mei', 'Waterfront', 3, 'Saturday', 'mei@example.com'),
  (2, 'Sam', 'Ghosts', 1, 'Saturday', NULL),
  (3, 'Liam', 'Old Town', 4, 'Saturday', 'liam@example.com'),
  (4, 'Ava', 'Waterfront', 3, 'Saturday', 'ava@example.com'),
  (5, 'Zoe', 'Ghosts', 5, 'Sunday', NULL),
  (6, 'Omar', 'Old Town', 2, 'Saturday', NULL);
```

## Start
```
SELECT * FROM bookings;
```

## Solution
```
SELECT name, guests
FROM bookings
WHERE day = 'Saturday' AND guests >= 2
ORDER BY guests DESC, name;
```

## Checks
- The columns are `name` and `guests` => cols.join() === "name,guests"
- Four Saturday groups are listed => rows.length === 4
- Largest first, with ties in name order => rows.map(r => r[0]).join() === "Liam,Ava,Mei,Omar"
- You filtered and sorted in SQL => /where/i.test(src) && /order\s+by/i.test(src)

## Hint
Put both tests in `WHERE` with `AND`. `ORDER BY` takes two columns, and `DESC` applies only to the one it follows.
