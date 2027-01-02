---
title: The interview query
lang: sql
goal: Show each tour's `name` and its `sales` (guests times price) from completed bookings only, highest first. The data is invented.
---

## Setup
```
CREATE TABLE tours (id INTEGER PRIMARY KEY, name TEXT, price INTEGER);
CREATE TABLE bookings (id INTEGER PRIMARY KEY, tour_id INTEGER, guests INTEGER, status TEXT);
INSERT INTO tours VALUES (1, 'Waterfront', 20), (2, 'Ghosts', 25), (3, 'Food', 60);
INSERT INTO bookings VALUES
  (1, 1, 4, 'completed'),
  (2, 2, 7, 'completed'),
  (3, 3, 6, 'completed'),
  (4, 1, 9, 'completed'),
  (5, 2, 8, 'cancelled');
```

## Start
```
SELECT * FROM bookings;
```

## Solution
```
SELECT t.name, SUM(b.guests * t.price) AS sales
FROM bookings b
JOIN tours t ON t.id = b.tour_id
WHERE b.status = 'completed'
GROUP BY t.name
ORDER BY sales DESC;
```

## Checks
- The columns are `name` and `sales` => cols.join() === "name,sales"
- Food is first with 360, then Waterfront with 260 => JSON.stringify(rows.slice(0, 2)) === '[["Food",360],["Waterfront",260]]'
- Ghosts counts only completed bookings, so 175 => JSON.stringify(rows[2]) === '["Ghosts",175]' && rows.length === 3
- The database joined and added the figures => /join|where/i.test(src) && /sum\s*\(/i.test(src) && /group\s+by/i.test(src)

## Hint
Join `bookings` to `tours` on the tour id, filter with `WHERE status = 'completed'`, then group by name and order by `sales DESC`.
