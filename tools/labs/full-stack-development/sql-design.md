---
title: Make bad bookings impossible
lang: sql
goal: Improve the `bookings` table. Every column needs a value. `tour_id` must point to a real tour, `guests` must be from 1 to 12, and the same `email` cannot book the same tour twice. Keep the column names.
---

## Setup
```
PRAGMA foreign_keys = ON;
CREATE TABLE tours (id INTEGER PRIMARY KEY, title TEXT NOT NULL);
INSERT INTO tours VALUES (1, 'Waterfront'), (2, 'Ghosts');
```

## Start
```
CREATE TABLE bookings (
  id INTEGER PRIMARY KEY,
  tour_id INTEGER,
  email TEXT,
  guests INTEGER
);
```

## Solution
```
CREATE TABLE bookings (
  id INTEGER PRIMARY KEY,
  tour_id INTEGER NOT NULL REFERENCES tours(id),
  email TEXT NOT NULL,
  guests INTEGER NOT NULL CHECK (guests BETWEEN 1 AND 12),
  UNIQUE (tour_id, email)
);
```

## Checks
- A good booking is accepted, and the same email can book another tour => (() => { q("DELETE FROM bookings"); q("INSERT INTO bookings (tour_id, email, guests) VALUES (1, 'a@x.com', 1), (2, 'a@x.com', 12)"); return q("SELECT COUNT(*) FROM bookings")[0][0] === 2; })()
- A missing tour, email or guest count is refused => ["(NULL, 'b@x.com', 2)", "(1, NULL, 2)", "(1, 'c@x.com', NULL)"].every(v => { try { q("INSERT INTO bookings (tour_id, email, guests) VALUES " + v); return false; } catch (e) { return true; } })
- A tour that does not exist is refused => (() => { try { q("INSERT INTO bookings (tour_id, email, guests) VALUES (99, 'd@x.com', 2)"); return false; } catch (e) { return /foreign key/i.test(e.message); } })()
- 0 or 13 guests are refused => ["(1, 'e@x.com', 0)", "(1, 'f@x.com', 13)"].every(v => { try { q("INSERT INTO bookings (tour_id, email, guests) VALUES " + v); return false; } catch (e) { return true; } })
- The same email cannot book one tour twice => (() => { q("DELETE FROM bookings"); q("INSERT INTO bookings (tour_id, email, guests) VALUES (1, 'g@x.com', 2)"); try { q("INSERT INTO bookings (tour_id, email, guests) VALUES (1, 'g@x.com', 3)"); return false; } catch (e) { return true; } })()

## Hint
Add `NOT NULL`, `REFERENCES tours(id)` and `CHECK (guests BETWEEN 1 AND 12)` to the columns, then a final `UNIQUE (tour_id, email)` line.
