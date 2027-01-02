---
title: Add up the week's walks
lang: python
goal: Each pair in `walks` is (price, guests) and the data is invented. Write `total_sales(walks)` that returns the money taken altogether, and `big_groups(walks)` that returns how many walks had 8 or more guests.
---

## Start
```
walks = [(20, 12), (25, 9), (60, 6), (20, 4)]

def total_sales(walks):
    total = 0
    return total

def big_groups(walks):
    count = 0
    return count

print(total_sales(walks), big_groups(walks))
```

## Solution
```
walks = [(20, 12), (25, 9), (60, 6), (20, 4)]

def total_sales(walks):
    total = 0
    for price, guests in walks:
        total = total + price * guests
    return total

def big_groups(walks):
    count = 0
    for price, guests in walks:
        if guests >= 8:
            count = count + 1
    return count

print(total_sales(walks), big_groups(walks))
```

## Checks
- The sample walks take 905 altogether => total_sales(walks) == 905
- Two of the sample walks had 8 or more guests => big_groups(walks) == 2
- `total_sales` works on new walks => total_sales([(10, 3), (5, 5)]) == 55 and total_sales([]) == 0
- A group of exactly 8 counts as big => big_groups([(20, 8), (20, 7), (20, 30)]) == 2

## Hint
Loop with `for price, guests in walks:`. Add `price * guests` to the total, and use `if guests >= 8:` before adding 1 to the count.
