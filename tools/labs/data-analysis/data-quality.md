---
title: Find the problems in a booking export
lang: sheet
goal: In column E, count how many times each booking ID appears. Then in `D10` count the missing guest numbers, in `D11` the guest numbers over 20, and in `D12` the tour names that are not `Ghosts`, `Food` or `Waterfront`. The data is invented.
---

## Start
```
ID | Date | Tour | Guests | Copies
101 | 2026-07-03 | Ghosts | 2 | 
102 | 2026-07-03 | Ghosts | 4 | 
103 | 2026-07-04 | Food |  | 
104 | 2026-07-04 | Ghosts | 3 | 
102 | 2026-07-03 | Ghosts | 4 | 
105 | 2026-07-05 | Waterfront | 200 | 
106 | 2026-07-05 | Ghost | 2 | 
 |  |  |  | 
Missing guests |  |  |  | 
Over 20 guests |  |  |  | 
Unknown tour names |  |  |  | 
```

## Solution
```
ID | Date | Tour | Guests | Copies
101 | 2026-07-03 | Ghosts | 2 | =COUNTIF($A$2:$A$8,A2)
102 | 2026-07-03 | Ghosts | 4 | =COUNTIF($A$2:$A$8,A3)
103 | 2026-07-04 | Food |  | =COUNTIF($A$2:$A$8,A4)
104 | 2026-07-04 | Ghosts | 3 | =COUNTIF($A$2:$A$8,A5)
102 | 2026-07-03 | Ghosts | 4 | =COUNTIF($A$2:$A$8,A6)
105 | 2026-07-05 | Waterfront | 200 | =COUNTIF($A$2:$A$8,A7)
106 | 2026-07-05 | Ghost | 2 | =COUNTIF($A$2:$A$8,A8)
 |  |  |  | 
Missing guests |  |  | =COUNTBLANK(D2:D8) | 
Over 20 guests |  |  | =COUNTIF(D2:D8,">20") | 
Unknown tour names |  |  | =COUNTA(C2:C8)-COUNTIF(C2:C8,"Ghosts")-COUNTIF(C2:C8,"Food")-COUNTIF(C2:C8,"Waterfront") | 
```

## Checks
- Booking 102 shows 2 copies and booking 101 shows 1 => v("E3") === 2 && v("E6") === 2 && v("E2") === 1
- One guest number is missing => v("D10") === 1
- One guest number is over 20 => v("D11") === 1
- One tour name is unknown => v("D12") === 1
- The counts follow the data when it is fixed => change({D7: 2}, "D11") === 0 && change({A6: 107}, "E3") === 1

## Hint
`=COUNTIF($A$2:$A$8,A2)` counts how often the ID in A2 appears. The dollar signs keep the range still when you copy down. For D12, start with `COUNTA` and take away each good name's `COUNTIF`.
