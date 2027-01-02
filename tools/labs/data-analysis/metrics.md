---
title: Two fill rates from the same tours
lang: sheet
goal: In `F2` to `F5`, work out each run's fill rate, which is booked minus cancelled, divided by seats. Put the fill rate for all seats together in `F7`, and the plain average of the four rates in `F8`. The data is invented.
---

## Start
```
Date | Tour | Seats | Booked | Cancelled | Fill rate
2026-07-03 | Ghosts | 20 | 18 | 0 | 
2026-07-04 | Ghosts | 20 | 20 | 2 | 
2026-07-10 | Food | 8 | 8 | 0 | 
2026-07-11 | Ghosts | 20 | 9 | 1 | 
 |  |  |  |  | 
All seats together |  |  |  |  | 
Average of the rates |  |  |  |  | 
```

## Solution
```
Date | Tour | Seats | Booked | Cancelled | Fill rate
2026-07-03 | Ghosts | 20 | 18 | 0 | =(D2-E2)/C2
2026-07-04 | Ghosts | 20 | 20 | 2 | =(D3-E3)/C3
2026-07-10 | Food | 8 | 8 | 0 | =(D4-E4)/C4
2026-07-11 | Ghosts | 20 | 9 | 1 | =(D5-E5)/C5
 |  |  |  |  | 
All seats together |  |  |  |  | =(SUM(D2:D5)-SUM(E2:E5))/SUM(C2:C5)
Average of the rates |  |  |  |  | =AVERAGE(F2:F5)
```

## Checks
- The first two runs are each 90 per cent full => near(v("F2"), 0.9) && near(v("F3"), 0.9)
- The food tour is full and the last run is 40 per cent => near(v("F4"), 1) && near(v("F5"), 0.4)
- All seats together come to 52 out of 68 => near(v("F7"), 52 / 68)
- The average of the four rates is 0.8 => near(v("F8"), 0.8)
- Changing a cancellation changes the overall rate => near(change({E5: 0}, "F7"), 53 / 68)

## Hint
In F2 type `=(D2-E2)/C2`, then use Copy down. For F7, use `SUM` on each column first and divide once at the end.
