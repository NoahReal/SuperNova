---
title: Turn scans into searches
lang: sql
goal: The app often runs `SELECT name FROM bookings WHERE email = ?` and `SELECT name FROM bookings WHERE tour_id = ? AND day = ?`. Create two indexes so that neither has to scan the whole table. The last line shows the plan for the first one.
---

## Setup
```
CREATE TABLE bookings (id INTEGER PRIMARY KEY, tour_id INTEGER, day TEXT, name TEXT, email TEXT);
WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 2000)
INSERT INTO bookings (tour_id, day, name, email)
SELECT i % 5 + 1, '2027-06-' || printf('%02d', i % 28 + 1), 'Guest ' || i, 'guest' || i || '@example.com' FROM n;
```

## Start
```
EXPLAIN QUERY PLAN
SELECT name FROM bookings WHERE email = 'guest7@example.com';
```

## Solution
```
CREATE INDEX idx_email ON bookings (email);
CREATE INDEX idx_tour_day ON bookings (tour_id, day);
EXPLAIN QUERY PLAN
SELECT name FROM bookings WHERE email = 'guest7@example.com';
```

## Checks
- Looking up an email uses an index => q("EXPLAIN QUERY PLAN SELECT name FROM bookings WHERE email = 'guest900@example.com'").some(r => /USING (COVERING )?INDEX \w+ \(email=\?/.test(r[3]))
- Looking up a tour and day uses an index on both columns => q("EXPLAIN QUERY PLAN SELECT name FROM bookings WHERE tour_id = 3 AND day = '2027-06-10'").some(r => /USING (COVERING )?INDEX/.test(r[3]) && r[3].includes("tour_id=?") && r[3].includes("day=?"))
- No rows were added or removed => q("SELECT COUNT(*) FROM bookings")[0][0] === 2000

## Hint
`CREATE INDEX some_name ON bookings (column)`. The second index lists two columns inside the brackets.
