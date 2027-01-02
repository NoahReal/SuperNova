---
title: Price a walking tour booking
lang: python
goal: Write `booking_total(guests, member=False)`. Each guest pays 2500 cents. A member booking 4 or more guests gets 10% off. Return the total in whole cents. Then make `label` the text `Total: $112.50` for a member with 5 guests, using your function.
---

## Start
```
PRICE_CENTS = 2500

def booking_total(guests, member=False):
    return 0

label = ""
print(label)
```

## Solution
```
PRICE_CENTS = 2500

def booking_total(guests, member=False):
    total = guests * PRICE_CENTS
    if member and guests >= 4:
        total = total - total // 10
    return total

label = f"Total: ${booking_total(5, member=True) / 100:.2f}"
print(label)
```

## Checks
- 2 guests pay 5000 cents => booking_total(2) == 5000
- A member with 5 guests pays 11250 => booking_total(5, member=True) == 11250
- The discount starts at exactly 4 guests => booking_total(4, True) == 9000 and booking_total(3, True) == 7500
- Non-members pay full price however many come => booking_total(8) == 20000
- `label` reads Total: $112.50 => label == "Total: $112.50"

## Hint
Work out the full price first, then take off `total // 10` when `member and guests >= 4`. An f-string with `:.2f` shows two decimals.
