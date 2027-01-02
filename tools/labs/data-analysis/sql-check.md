---
title: Fix an inflated report
lang: sql
goal: The starting report counts some guests twice and loses a tour. Show `tour`, `guests` and `paid` for every tour, with 0 where there is nothing, in tour name order. The data is invented.
---

## Setup
```
CREATE TABLE tours (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE bookings (id INTEGER PRIMARY KEY, tour_id INTEGER, guests INTEGER);
CREATE TABLE payments (id INTEGER PRIMARY KEY, booking_id INTEGER, amount INTEGER);
INSERT INTO tours VALUES (1, 'Ghosts'), (2, 'Food'), (3, 'Lantern');
INSERT INTO bookings VALUES (1, 1, 3), (2, 1, 2), (3, 2, 2);
INSERT INTO payments VALUES (1, 1, 25), (2, 1, 50), (3, 2, 50), (4, 3, 120);
```

## Start
```
SELECT t.name AS tour, SUM(b.guests) AS guests, SUM(p.amount) AS paid
FROM tours t
JOIN bookings b ON b.tour_id = t.id
JOIN payments p ON p.booking_id = b.id
GROUP BY t.name
ORDER BY t.name;
```

## Solution
```
WITH paid AS (
  SELECT booking_id, SUM(amount) AS amount
  FROM payments
  GROUP BY booking_id
)
SELECT t.name AS tour,
       COALESCE(SUM(b.guests), 0) AS guests,
       COALESCE(SUM(p.amount), 0) AS paid
FROM tours t
LEFT JOIN bookings b ON b.tour_id = t.id
LEFT JOIN paid p ON p.booking_id = b.id
GROUP BY t.id, t.name
ORDER BY t.name;
```

## Checks
- All three tours are listed, in name order => cols.join() === "tour,guests,paid" && rows.map((r) => r[0]).join() === "Food,Ghosts,Lantern"
- Ghosts has 5 guests, not 8 => rows.some((r) => r[0] === "Ghosts" && r[1] === 5 && r[2] === 125)
- Food has 2 guests and 120 paid => rows.some((r) => r[0] === "Food" && r[1] === 2 && r[2] === 120)
- Lantern shows zeros => rows.some((r) => r[0] === "Lantern" && r[1] === 0 && r[2] === 0)
- Another instalment does not add guests => (q("INSERT INTO payments VALUES (5, 3, 10)"), q(src).some((r) => r[0] === "Food" && r[1] === 2 && r[2] === 130))

## Hint
Make a `WITH` step that totals `amount` for each `booking_id`. Then `LEFT JOIN` from tours to bookings to that step, and wrap each `SUM` in `COALESCE(..., 0)`.
