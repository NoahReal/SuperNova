---
title: A tour that cannot be overbooked
lang: python
goal: Finish the dataclass `Tour`. `spots_left()` returns the free places. `book(name, guests)` adds `guests` places under `name` to the `bookings` dictionary, and raises `ValueError` if that is fewer than 1 or more than the places left.
---

## Start
```
from dataclasses import dataclass, field

@dataclass
class Tour:
    title: str
    capacity: int = 12
    bookings: dict[str, int] = field(default_factory=dict)

    def spots_left(self) -> int:
        return self.capacity

    def book(self, name: str, guests: int) -> None:
        pass

walk = Tour("Waterfront", capacity=8)
walk.book("Ava", 2)
print(walk.spots_left())
```

## Solution
```
from dataclasses import dataclass, field

@dataclass
class Tour:
    title: str
    capacity: int = 12
    bookings: dict[str, int] = field(default_factory=dict)

    def spots_left(self) -> int:
        return self.capacity - sum(self.bookings.values())

    def book(self, name: str, guests: int) -> None:
        if guests < 1 or guests > self.spots_left():
            raise ValueError("Not enough places")
        self.bookings[name] = self.bookings.get(name, 0) + guests

walk = Tour("Waterfront", capacity=8)
walk.book("Ava", 2)
print(walk.spots_left())
```

## Setup
```
def _try(capacity, *groups):
    tour = Tour("Test", capacity=capacity)
    refused = 0
    for i, n in enumerate(groups):
        try:
            tour.book(f"g{i}", n)
        except ValueError:
            refused += 1
    return tour.spots_left(), refused
```

## Checks
- `spots_left()` counts the guests already booked => _try(8, 3) == (5, 0)
- A group that is too big is refused and changes nothing => _try(5, 3, 3) == (2, 1)
- A booking can fill the tour exactly => _try(4, 4, 1) == (0, 1)
- Zero or negative guests are refused => _try(6, 0, -2) == (6, 2)
- `book` records the name and number => walk.bookings.get("Ava") == 2

## Hint
Add up `self.bookings.values()` to find the places taken. Check the number before you change the dictionary.
