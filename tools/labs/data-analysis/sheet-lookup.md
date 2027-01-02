---
title: Price the bookings from a list
lang: sheet
goal: Use `XLOOKUP` to fill the tour name in column D and the price in column E, showing `Not found` for unknown codes. Make sales (guests times price) in column F, total it in `F12` and count the unknown codes in `F13`. The data is invented.
---

## Start
```
Booking | Code | Guests | Tour | Price | Sales
B1 | GHO | 2 |  |  | 
B2 | FOO | 3 |  |  | 
B3 | WAT | 4 |  |  | 
B4 | XYZ | 1 |  |  | 
 |  |  |  |  | 
Code | Tour | Price |  |  | 
GHO | Ghosts | 25 |  |  | 
FOO | Food | 60 |  |  | 
WAT | Waterfront | 20 |  |  | 
 |  |  |  |  | 
Total sales |  |  |  |  | 
Unknown codes |  |  |  |  | 
```

## Solution
```
Booking | Code | Guests | Tour | Price | Sales
B1 | GHO | 2 | =XLOOKUP(B2,$A$8:$A$10,$B$8:$B$10,"Not found") | =XLOOKUP(B2,$A$8:$A$10,$C$8:$C$10,"Not found") | =IFERROR(C2*E2,0)
B2 | FOO | 3 | =XLOOKUP(B3,$A$8:$A$10,$B$8:$B$10,"Not found") | =XLOOKUP(B3,$A$8:$A$10,$C$8:$C$10,"Not found") | =IFERROR(C3*E3,0)
B3 | WAT | 4 | =XLOOKUP(B4,$A$8:$A$10,$B$8:$B$10,"Not found") | =XLOOKUP(B4,$A$8:$A$10,$C$8:$C$10,"Not found") | =IFERROR(C4*E4,0)
B4 | XYZ | 1 | =XLOOKUP(B5,$A$8:$A$10,$B$8:$B$10,"Not found") | =XLOOKUP(B5,$A$8:$A$10,$C$8:$C$10,"Not found") | =IFERROR(C5*E5,0)
 |  |  |  |  | 
Code | Tour | Price |  |  | 
GHO | Ghosts | 25 |  |  | 
FOO | Food | 60 |  |  | 
WAT | Waterfront | 20 |  |  | 
 |  |  |  |  | 
Total sales |  |  |  |  | =SUM(F2:F5)
Unknown codes |  |  |  |  | =COUNTIF(D2:D5,"Not found")
```

## Checks
- The first booking is Ghosts at 25 => v("D2") === "Ghosts" && v("E2") === 25
- The unknown code says Not found => v("D5") === "Not found"
- Total sales are 310 => near(v("F12"), 310)
- One code is unknown => v("F13") === 1
- A new Ghosts price reaches the total => near(change({C8: 30}, "F12"), 320)

## Hint
In D2 type `=XLOOKUP(B2,$A$8:$A$10,$B$8:$B$10,"Not found")`. The price is the same formula returning column C. `IFERROR(C2*E2,0)` keeps an unknown price out of the total, and F13 makes sure you still hear about it.
