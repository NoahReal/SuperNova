---
title: A season, month by month
lang: sql
goal: For each month show `month`, `sales`, `running` (the total so far) and `change` (sales minus the month before), in month order. The data is invented.
---

## Setup
```
CREATE TABLE monthly (month TEXT, sales INTEGER);
INSERT INTO monthly VALUES
  ('2026-07', 2400), ('2026-05', 900), ('2026-09', 1100),
  ('2026-06', 1500), ('2026-08', 2100);
```

## Start
```
SELECT month, sales FROM monthly ORDER BY month;
```

## Solution
```
SELECT month, sales,
       SUM(sales) OVER (ORDER BY month) AS running,
       sales - LAG(sales) OVER (ORDER BY month) AS change
FROM monthly
ORDER BY month;
```

## Checks
- The columns are `month`, `sales`, `running` and `change` => cols.join() === "month,sales,running,change"
- The running total is 900, 2400, 4800, 6900, 8000 => rows.map((r) => r[2]).join() === "900,2400,4800,6900,8000"
- May has no change and June is up 600 => rows.length === 5 && rows[0][3] === null && rows[1][3] === 600
- August and September show falls of 300 and 1000 => rows.length === 5 && rows[3][3] === -300 && rows[4][3] === -1000
- A new month joins the totals => (q("INSERT INTO monthly VALUES ('2026-10', 500)"), q(src).some((r) => r[0] === "2026-10" && r[2] === 8500 && r[3] === -600))

## Hint
`SUM(sales) OVER (ORDER BY month)` is the running total. Subtract `LAG(sales) OVER (ORDER BY month)` from `sales` for the change.
