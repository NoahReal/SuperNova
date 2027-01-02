---
title: Average people per departure
lang: sql
goal: Use `WITH` to total the people on each departure (a tour on a day), then show `tour` and `avg_people`, the average per departure, highest first. Leave out cancelled bookings. The data is invented.
---

## Setup
```
CREATE TABLE bookings (id INTEGER PRIMARY KEY, tour TEXT, day TEXT, guests INTEGER, status TEXT);
INSERT INTO bookings VALUES
  (1, 'Ghosts', '2026-07-03', 2, 'paid'),
  (2, 'Ghosts', '2026-07-03', 6, 'paid'),
  (3, 'Ghosts', '2026-07-10', 4, 'paid'),
  (4, 'Food', '2026-07-04', 3, 'paid'),
  (5, 'Food', '2026-07-04', 3, 'paid'),
  (6, 'Food', '2026-07-11', 2, 'paid'),
  (7, 'Food', '2026-07-11', 5, 'cancelled'),
  (8, 'Waterfront', '2026-07-05', 10, 'paid');
```

## Start
```
SELECT tour, AVG(guests) AS avg_people
FROM bookings
GROUP BY tour;
```

## Solution
```
WITH runs AS (
  SELECT tour, day, SUM(guests) AS people
  FROM bookings
  WHERE status <> 'cancelled'
  GROUP BY tour, day
)
SELECT tour, AVG(people) AS avg_people
FROM runs
GROUP BY tour
ORDER BY avg_people DESC;
```

## Checks
- The columns are `tour` and `avg_people` => cols.join() === "tour,avg_people"
- Waterfront is first with 10 => rows.length === 3 && rows[0][0] === "Waterfront" && rows[0][1] === 10
- Ghosts averages 6 and Food averages 4 => rows.length === 3 && rows[1][0] === "Ghosts" && rows[1][1] === 6 && rows[2][0] === "Food" && rows[2][1] === 4
- You used `WITH` => /\bwith\b[\s\S]+\bas\s*\(/i.test(src)
- A new departure changes the average => (q("INSERT INTO bookings VALUES (9, 'Waterfront', '2026-07-12', 2, 'paid')"), q(src).some((r) => r[0] === "Waterfront" && r[1] === 6))

## Hint
Inside `WITH runs AS ( ... )`, group by `tour, day` and `SUM(guests) AS people`. Then select from `runs`, take `AVG(people)` per tour and order by it, `DESC`.
