---
title: Income for every tour
lang: sql
goal: List every tour's `title` with its income as `income`, which is guests times price, added up. A tour with no bookings must show 0. Put the highest income first.
---

## Setup
```
CREATE TABLE tours (id INTEGER PRIMARY KEY, title TEXT, price INTEGER);
CREATE TABLE bookings (id INTEGER PRIMARY KEY, tour_id INTEGER REFERENCES tours(id), name TEXT, guests INTEGER);
INSERT INTO tours VALUES (1, 'Waterfront', 25), (2, 'Old Town', 20), (3, 'Ghosts', 30);
INSERT INTO bookings VALUES (1, 1, 'Mei', 3), (2, 2, 'Liam', 4), (3, 1, 'Ava', 2);
```

## Start
```
SELECT t.title, b.guests
FROM tours AS t
JOIN bookings AS b ON b.tour_id = t.id;
```

## Solution
```
SELECT t.title, COALESCE(SUM(b.guests * t.price), 0) AS income
FROM tours AS t
LEFT JOIN bookings AS b ON b.tour_id = t.id
GROUP BY t.id, t.title
ORDER BY income DESC;
```

## Checks
- The columns are `title` and `income` => cols.join() === "title,income"
- All three tours are listed => rows.length === 3
- Waterfront 125, Old Town 80, then Ghosts 0 => JSON.stringify(rows) === '[["Waterfront",125],["Old Town",80],["Ghosts",0]]'
- You joined the two tables => /join/i.test(src) && /group\s+by/i.test(src)

## Hint
Start from `tours` and use `LEFT JOIN`. Group by the tour, and wrap the sum in `COALESCE(..., 0)`.
