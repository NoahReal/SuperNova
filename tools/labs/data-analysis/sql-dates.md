---
title: Guests in each summer month
lang: sql
goal: For June, July and August 2026, show `month` (like 2026-06) and `guests`, the total that came. Leave out cancelled bookings and put the months in order. The data is invented.
---

## Setup
```
CREATE TABLE bookings (id INTEGER PRIMARY KEY, day TEXT, guests INTEGER, status TEXT);
INSERT INTO bookings VALUES
  (1, '2026-05-30', 5, 'paid'),
  (2, '2026-06-06', 4, 'paid'),
  (3, '2026-06-20', 7, 'paid'),
  (4, '2026-07-04', 9, 'paid'),
  (5, '2026-07-18', 3, 'cancelled'),
  (6, '2026-07-31', 12, 'paid'),
  (7, '2026-08-01', 5, 'paid'),
  (8, '2026-08-31', 6, 'paid'),
  (9, '2026-09-05', 8, 'paid');
```

## Start
```
SELECT day, guests, status FROM bookings;
```

## Solution
```
SELECT strftime('%Y-%m', day) AS month,
       SUM(guests) AS guests
FROM bookings
WHERE status <> 'cancelled'
  AND day >= '2026-06-01' AND day < '2026-09-01'
GROUP BY month
ORDER BY month;
```

## Checks
- The columns are `month` and `guests` => cols.join() === "month,guests"
- Only the three summer months appear, in order => rows.map((r) => r[0]).join() === "2026-06,2026-07,2026-08"
- June has 11 guests and July has 21 => rows.length === 3 && rows[0][1] === 11 && rows[1][1] === 21
- August, including the 31st, has 11 => rows.length === 3 && rows[2][1] === 11
- A new August booking is counted => (q("INSERT INTO bookings VALUES (10, '2026-08-15', 100, 'paid')"), JSON.stringify(q(src).map((r) => r[1])) === "[11,21,111]")

## Hint
`strftime('%Y-%m', day)` makes the month label. In `WHERE`, drop cancelled rows and keep days from `'2026-06-01'` up to but not including `'2026-09-01'`.
