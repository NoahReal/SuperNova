---
title: Solo, small and large
lang: sql
goal: Label each booking `solo` (1 guest), `small` (2 to 4) or `large` (5 or more) in a column called `size`. Show `size`, the number of `bookings` and the total `people` for each, leaving out cancelled bookings. The data is invented.
---

## Setup
```
CREATE TABLE bookings (id INTEGER PRIMARY KEY, guests INTEGER, status TEXT);
INSERT INTO bookings VALUES
  (1, 1, 'paid'), (2, 2, 'paid'), (3, 4, 'paid'),
  (4, 5, 'paid'), (5, 9, 'paid'), (6, 1, 'paid'),
  (7, 3, 'cancelled'), (8, 12, 'cancelled');
```

## Start
```
SELECT guests, status FROM bookings;
```

## Solution
```
SELECT CASE WHEN guests = 1 THEN 'solo'
            WHEN guests <= 4 THEN 'small'
            ELSE 'large' END AS size,
       COUNT(*) AS bookings,
       SUM(guests) AS people
FROM bookings
WHERE status <> 'cancelled'
GROUP BY size;
```

## Checks
- The columns are `size`, `bookings` and `people` => cols.join() === "size,bookings,people"
- There are three sizes => rows.length === 3 && rows.map((r) => r[0]).sort().join() === "large,small,solo"
- Solo is 2 bookings and 2 people => rows.some((r) => r[0] === "solo" && r[1] === 2 && r[2] === 2)
- Small is 2 bookings and 6 people, large is 2 and 14 => rows.some((r) => r[0] === "small" && r[1] === 2 && r[2] === 6) && rows.some((r) => r[0] === "large" && r[1] === 2 && r[2] === 14)
- A new group of 4 counts as small => (q("INSERT INTO bookings VALUES (9, 4, 'paid')"), q(src).some((r) => r[0] === "small" && r[1] === 3 && r[2] === 10))

## Hint
Start with `CASE WHEN guests = 1 THEN 'solo'`, add a test for 4 or fewer, and let `ELSE` be large. End with `END AS size`, then `GROUP BY size`.
