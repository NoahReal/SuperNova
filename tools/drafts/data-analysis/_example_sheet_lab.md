---
title: Work out the day's sales
lang: sheet
goal: Fill the Sales column with price times guests, then put the total sales in `D6`. Use formulas, so the answers change when the numbers do.
---

## Start
```
Tour | Price | Guests | Sales
Waterfront | 20 | 12 | 
Ghosts | 25 | 9 | 
Food | 60 | 6 | 
 |  |  | 
Total |  |  | 
```

## Solution
```
Tour | Price | Guests | Sales
Waterfront | 20 | 12 | =B2*C2
Ghosts | 25 | 9 | =B3*C3
Food | 60 | 6 | =B4*C4
 |  |  | 
Total |  |  | =SUM(D2:D4)
```

## Checks
- Waterfront sales are 240 => near(v("D2"), 240)
- The total is 825 => near(v("D6"), 825)
- Changing the number of guests changes the total => change({C2: 20}, "D6") === 985

## Hint
Type `=B2*C2` in D2, then use Copy down. `SUM` adds a range such as `D2:D4`.
