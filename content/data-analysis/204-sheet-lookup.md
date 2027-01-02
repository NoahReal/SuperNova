---
id: sheet-lookup
title: Joining tables with XLOOKUP
unit: sheets
visuals: cmap:Lookup table ; Key ; XLOOKUP ; Not found ; Fixed range | links
builds_on: sheet-if
sources: XLOOKUP function, Microsoft Support => https://support.microsoft.com/en-US/Excel/functions/xlookup-function ;; XLOOKUP function, Google Docs Editors Help => https://support.google.com/docs/answer/12405947
---

## Why it matters

In this lesson: lookup tables, keys, XLOOKUP and handling a missing match.

Your booking list says "GHO". The price and the tour name live somewhere else. Typing them into every row is slow, and when the price changes you have to hunt down every copy.

## The basic idea

Keep each fact in one place, in a **lookup table**, and fetch it with a **key**: a value that appears in both tables, such as a tour code. This is the spreadsheet version of a database join. The booking list stays short, and the facts about each tour are written once, where they are easy to check and change.

## How it works

`XLOOKUP` takes three things, plus an optional fourth:

```
=XLOOKUP(what_to_find, where_to_look, what_to_return, if_not_found)
```

It searches the second range for your key and returns the value at the same position in the third. By default it wants an exact match. The fourth part is what to show when there is none. It works in Microsoft 365, Excel 2021 and later, and Google Sheets. Older files often use `VLOOKUP`, which needs the key in the first column of its table.

Example: A lookup table sits in A8:C10 (invented data): GHO is Ghosts at $25, FOO is Food at $60 and WAT is Waterfront at $20. Booking B1 in row 2 has the code GHO and 2 guests. You type:

```
D2:  =XLOOKUP(B2,$A$8:$A$10,$B$8:$B$10,"Not found")
E2:  =XLOOKUP(B2,$A$8:$A$10,$C$8:$C$10,"Not found")
```

D2 shows Ghosts and E2 shows 25, so 2 guests make $50. The ranges are fixed with dollar signs, so you can copy both down. A booking coded XYZ shows "Not found", which tells you to ask what XYZ is.

Lookups also answer the reverse question. Put the codes you expect in one column and use COUNTIF on the booking list to find tours that have had no bookings at all. A code with a count of 0 is worth asking about: the tour may be cancelled, or the booking page may be using a different code.

## Watch out for

Hiding a miss is worse than seeing an error. If you return 0 for an unknown code, the booking is worth nothing and the total still looks fine. Return a clear word and count how often it appears. Check the keys themselves too: "GHO " with a space, or a lower-case typo like "gh0" with a zero, may not match. Spaces are fixed with TRIM. Finally, a key in the lookup table should appear once. If it appears twice, you get the first one and no warning.

## Questions

Type: short
Q: What is the key when you join bookings to a price list?
A: A value found in both tables, such as the tour code
Choices: The largest price ; The row number on screen ; The total at the bottom
Why: The key is how a row in one table finds its partner in the other.

Type: short
Q: What is the second thing you give XLOOKUP?
A: The range to search in
Choices: The value to show ; The number of guests ; The sheet's title
Why: First what to find, then where to look, then what to bring back.

Type: short
Q: A price changes. With a lookup table, how many cells do you edit?
A: One
Choices: One for every booking ; None, it changes itself ; Two for every tour
Why: Each fact lives in one place and the formulas read it.

Type: short
Q: What should an unknown tour code produce?
A: A visible message such as Not found
Choices: A price of 0 ; The price above it ; An empty total
Why: A miss you can see is a miss you can fix.

Type: short
Q: Why write the search range as $A$8:$A$10?
A: So it does not move when the formula is copied down
Choices: So the codes are read as money ; So it searches from the bottom ; So blank rows are deleted
Why: Without the dollar signs the range would slide off the table.

Type: short
Q: The lookup table lists GHO twice with different prices. What does XLOOKUP give by default?
A: The first match, with no warning
Choices: The sum of both prices ; An error naming the duplicate ; The average of both
Why: Check that keys are unique before you trust the result.
