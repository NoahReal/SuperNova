---
title: Which tours fill up?
lang: sql
goal: For each tour, show `tour` and the total guests as `people`. Keep only tours with at least 5 people in total, busiest first.
---

## Setup
```
CREATE TABLE bookings (id INTEGER PRIMARY KEY, name TEXT, tour TEXT, guests INTEGER);
INSERT INTO bookings VALUES
  (1, 'Mei', 'Waterfront', 3),
  (2, 'Sam', 'Ghosts', 1),
  (3, 'Liam', 'Old Town', 4),
  (4, 'Ava', 'Waterfront', 6),
  (5, 'Zoe', 'Ghosts', 2),
  (6, 'Omar', 'Old Town', 2);
```

## Start
```
SELECT tour, guests FROM bookings;
```

## Solution
```
SELECT tour, SUM(guests) AS people
FROM bookings
GROUP BY tour
HAVING SUM(guests) >= 5
ORDER BY people DESC;
```

## Checks
- The columns are `tour` and `people` => cols.join() === "tour,people"
- Only tours with 5 or more people remain => rows.length === 2
- Waterfront has 9 and comes first, then Old Town with 6 => JSON.stringify(rows) === '[["Waterfront",9],["Old Town",6]]'
- The database did the adding and filtering => /group\s+by/i.test(src) && /sum\s*\(/i.test(src) && /having/i.test(src)

## Hint
Group by `tour`, add with `SUM(guests) AS people`, and filter the groups with `HAVING`, not `WHERE`.
