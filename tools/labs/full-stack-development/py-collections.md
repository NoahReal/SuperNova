---
title: Summarise the bookings
lang: python
goal: Write two functions. `paid_names(bookings)` returns the names of people who paid, in alphabetical order. `guests_per_tour(bookings)` returns a dictionary from tour name to the number of guests, counting every booking.
---

## Start
```
bookings = [
    {"tour": "Waterfront", "name": "Mei", "guests": 3, "paid": True},
    {"tour": "Ghosts", "name": "Liam", "guests": 4, "paid": False},
    {"tour": "Waterfront", "name": "Ava", "guests": 2, "paid": True},
]

def paid_names(bookings):
    return []

def guests_per_tour(bookings):
    return {}

print(paid_names(bookings))
print(guests_per_tour(bookings))
```

## Solution
```
bookings = [
    {"tour": "Waterfront", "name": "Mei", "guests": 3, "paid": True},
    {"tour": "Ghosts", "name": "Liam", "guests": 4, "paid": False},
    {"tour": "Waterfront", "name": "Ava", "guests": 2, "paid": True},
]

def paid_names(bookings):
    return sorted(b["name"] for b in bookings if b["paid"])

def guests_per_tour(bookings):
    totals = {}
    for b in bookings:
        totals[b["tour"]] = totals.get(b["tour"], 0) + b["guests"]
    return totals

print(paid_names(bookings))
print(guests_per_tour(bookings))
```

## Checks
- `paid_names` gives Ava, then Mei => paid_names(bookings) == ["Ava", "Mei"]
- `guests_per_tour` adds up both Waterfront bookings => guests_per_tour(bookings) == {"Waterfront": 5, "Ghosts": 4}
- Both work on a new list of bookings => paid_names([{"tour": "Harbour", "name": "Zed", "guests": 1, "paid": True}, {"tour": "Harbour", "name": "Bo", "guests": 6, "paid": True}]) == ["Bo", "Zed"] and guests_per_tour([{"tour": "Harbour", "name": "Zed", "guests": 1, "paid": True}, {"tour": "Harbour", "name": "Bo", "guests": 6, "paid": True}]) == {"Harbour": 7}
- An empty day gives empty results => paid_names([]) == [] and guests_per_tour([]) == {}

## Hint
`sorted` accepts a comprehension directly. For the totals, start with `{}` and add with `totals.get(tour, 0)`.
