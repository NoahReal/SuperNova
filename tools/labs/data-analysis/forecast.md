---
title: Test a moving average
lang: sheet
goal: Using invented weekly guest counts, fill `C5` to `C9` with a forecast equal to the average of the three weeks before, fill `D5` to `D9` with each absolute error, and put the mean absolute error in `D11`. Use formulas.
---

## Start
```
Week | Guests | Forecast | Error
1 | 82 |  | 
2 | 90 |  | 
3 | 86 |  | 
4 | 96 |  | 
5 | 92 |  | 
6 | 104 |  | 
7 | 100 |  | 
8 | 108 |  | 
 |  |  | 
MAE |  |  | 
```

## Solution
```
Week | Guests | Forecast | Error
1 | 82 |  | 
2 | 90 |  | 
3 | 86 |  | 
4 | 96 | =AVERAGE(B2:B4) | =ABS(B5-C5)
5 | 92 | =AVERAGE(B3:B5) | =ABS(B6-C6)
6 | 104 | =AVERAGE(B4:B6) | =ABS(B7-C7)
7 | 100 | =AVERAGE(B5:B7) | =ABS(B8-C8)
8 | 108 | =AVERAGE(B6:B8) | =ABS(B9-C9)
 |  |  | 
MAE |  |  | =AVERAGE(D5:D9)
```

## Checks
- The forecast for week 4 is 86 => near(v("C5"), 86)
- The error for week 6 is about 12.67 => Math.abs(v("D7") - 12.667) < 0.01
- The mean absolute error is 7.2 => near(v("D11"), 7.2)
- The forecast follows the data when a week changes => change({B2: 112}, "C5") === 96

## Hint
In C5 type `=AVERAGE(B2:B4)` and copy it down. `ABS` removes the minus sign from `B5-C5`.
