---
title: Refuse bad guest counts
lang: python
goal: Write `parse_guests(text)` to return a whole number from 1 to 12 and raise `ValueError` for anything else. Then write `load_bookings(texts)` to return two lists as a pair, the good counts and the rejected texts.
---

## Start
```
def parse_guests(text):
    return int(text)

def load_bookings(texts):
    good, bad = [], []
    return good, bad

print(load_bookings(["2", "two", "15", "4"]))
```

## Solution
```
def parse_guests(text):
    guests = int(text)
    if guests < 1 or guests > 12:
        raise ValueError("Guests must be from 1 to 12")
    return guests

def load_bookings(texts):
    good, bad = [], []
    for text in texts:
        try:
            good.append(parse_guests(text))
        except ValueError:
            bad.append(text)
    return good, bad

print(load_bookings(["2", "two", "15", "4"]))
```

## Setup
```
def _raises(fn, value):
    try:
        fn(value)
    except ValueError:
        return True
    return False
```

## Checks
- `parse_guests("3")` returns the number 3 => parse_guests("3") == 3
- 0, 13 and "two" all raise `ValueError` => all(_raises(parse_guests, t) for t in ["0", "13", "two", "-1"])
- The limits 1 and 12 are accepted => parse_guests("1") == 1 and parse_guests("12") == 12
- `load_bookings` sorts new input into good and bad => load_bookings(["12", "x", "0", "7", "7.5"]) == ([12, 7], ["x", "0", "7.5"])

## Hint
`int` already raises `ValueError` for text such as "two". Add your own `raise` for the range, then use `try` and `except ValueError` inside a loop.
