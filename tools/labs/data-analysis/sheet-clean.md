---
title: Tidy a sign-up sheet
lang: sheet
goal: Make a clean name in column C and a number price in column D for each guest, then total the prices in `D6`. Leave columns A and B as they are. The data is invented.
---

## Start
```
Name typed | Price typed | Name | Price
maya   CHEN | 20 CAD |  | 
LIAM  roy | 25 CAD |  | 
noor   haddad | 60 CAD |  | 
 |  |  | 
Total |  |  | 
```

## Solution
```
Name typed | Price typed | Name | Price
maya   CHEN | 20 CAD | =PROPER(TRIM(A2)) | =VALUE(SUBSTITUTE(B2,"CAD",""))
LIAM  roy | 25 CAD | =PROPER(TRIM(A3)) | =VALUE(SUBSTITUTE(B3,"CAD",""))
noor   haddad | 60 CAD | =PROPER(TRIM(A4)) | =VALUE(SUBSTITUTE(B4,"CAD",""))
 |  |  | 
Total |  |  | =SUM(D2:D4)
```

## Checks
- The first name reads Maya Chen => v("C2") === "Maya Chen"
- The other names are tidy too => v("C3") === "Liam Roy" && v("C4") === "Noor Haddad"
- The total of the prices is 105 => near(v("D6"), 105)
- A new messy name is cleaned => change({A2: "  ava    LI "}, "C2") === "Ava Li"
- A new price changes the total => change({B2: "30 CAD"}, "D6") === 115

## Hint
In C2, put `TRIM` inside `PROPER`. In D2, use `SUBSTITUTE` to swap "CAD" for "" and wrap that in `VALUE`. Then Copy down.
