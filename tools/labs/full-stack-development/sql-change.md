---
title: Book and cancel safely
lang: sql
goal: Inside one transaction, book 2 places on tour 1 for `'Ava'`. Take the spots from `tours` and add the row to `bookings`. Liam has cancelled, so delete booking 1 and give his 3 spots back to tour 1.
---

## Setup
```
CREATE TABLE tours (id INTEGER PRIMARY KEY, title TEXT, spots INTEGER NOT NULL CHECK (spots >= 0));
CREATE TABLE bookings (id INTEGER PRIMARY KEY, tour_id INTEGER, name TEXT, guests INTEGER);
INSERT INTO tours VALUES (1, 'Waterfront', 5), (2, 'Ghosts', 8);
INSERT INTO bookings VALUES (1, 1, 'Liam', 3), (2, 2, 'Mei', 2);
```

## Start
```
SELECT * FROM bookings;
```

## Solution
```
BEGIN;
UPDATE tours SET spots = spots - 2 WHERE id = 1 AND spots >= 2;
INSERT INTO bookings (tour_id, name, guests) VALUES (1, 'Ava', 2);
DELETE FROM bookings WHERE id = 1;
UPDATE tours SET spots = spots + 3 WHERE id = 1;
COMMIT;
SELECT * FROM bookings;
```

## Checks
- Ava has 2 places on tour 1 => q("SELECT tour_id, guests FROM bookings WHERE name = 'Ava'").join() === "1,2"
- Liam's booking is gone and Mei's is still there => q("SELECT name FROM bookings ORDER BY name").join() === "Ava,Mei"
- Tour 1 has 6 spots and tour 2 still has 8 => q("SELECT spots FROM tours ORDER BY id").join() === "6,8"
- The changes were made as one transaction => /\bbegin\b/i.test(src) && /\bcommit\b/i.test(src)

## Hint
Start with `BEGIN;` and end with `COMMIT;`. Every `UPDATE` and `DELETE` needs a `WHERE`, or it will hit every row.
