---
title: Build a summary by tour
lang: sheet
goal: In rows 10 and 11, count each tour's bookings in column B and add its paid guests in column C. Use `COUNTIF` and `SUMIFS`. The data is invented.
---

## Start
```
Date | Tour | Guests | Paid
2026-07-03 | Ghosts | 9 | yes
2026-07-04 | Food | 6 | yes
2026-07-04 | Ghosts | 4 | no
2026-07-10 | Waterfront | 12 | yes
2026-07-11 | Ghosts | 14 | yes
2026-07-11 | Food | 8 | no
 |  |  | 
Tour | Bookings | Paid guests | 
Ghosts |  |  | 
Food |  |  | 
```

## Solution
```
Date | Tour | Guests | Paid
2026-07-03 | Ghosts | 9 | yes
2026-07-04 | Food | 6 | yes
2026-07-04 | Ghosts | 4 | no
2026-07-10 | Waterfront | 12 | yes
2026-07-11 | Ghosts | 14 | yes
2026-07-11 | Food | 8 | no
 |  |  | 
Tour | Bookings | Paid guests | 
Ghosts | =COUNTIF($B$2:$B$7,A10) | =SUMIFS($C$2:$C$7,$B$2:$B$7,A10,$D$2:$D$7,"yes") | 
Food | =COUNTIF($B$2:$B$7,A11) | =SUMIFS($C$2:$C$7,$B$2:$B$7,A11,$D$2:$D$7,"yes") | 
```

## Checks
- Ghosts has 3 bookings and Food has 2 => v("B10") === 3 && v("B11") === 2
- Ghosts has 23 paid guests => v("C10") === 23
- Food has 6 paid guests => v("C11") === 6
- Marking the unpaid booking as paid raises Ghosts to 27 => change({D4: "yes"}, "C10") === 27
- A renamed booking changes the count => change({B3: "Ghosts"}, "B10") === 4

## Hint
`=COUNTIF($B$2:$B$7,A10)` counts the tour named in A10. For `SUMIFS`, give the guests first, then the tour column with A10, then the paid column with "yes".
