---
title: Answer a booking with the right status
lang: python
goal: Write `create_booking(data)` to return a pair of status code and body. Return 422 unless `data["guests"]` is a whole number from 1 to 12, then 404 if `data["tour_id"]` is not in `TOURS`, then 409 if there are too few spots. Otherwise take the spots and return 201.
---

## Start
```
TOURS = {1: {"title": "Waterfront", "spots": 12}, 2: {"title": "Old Town", "spots": 3}}

def create_booking(data):
    return 200, {"message": "Booked"}

print(create_booking({"tour_id": 2, "guests": 2}))
```

## Solution
```
TOURS = {1: {"title": "Waterfront", "spots": 12}, 2: {"title": "Old Town", "spots": 3}}

def create_booking(data):
    guests = data.get("guests")
    if not isinstance(guests, int) or not 1 <= guests <= 12:
        return 422, {"detail": "Guests must be a whole number from 1 to 12"}
    tour = TOURS.get(data.get("tour_id"))
    if tour is None:
        return 404, {"detail": "No such tour"}
    if guests > tour["spots"]:
        return 409, {"detail": "Not enough places"}
    tour["spots"] -= guests
    return 201, {"tour": tour["title"], "guests": guests}

print(create_booking({"tour_id": 2, "guests": 2}))
```

## Setup
```
def _status(data, spots=5):
    TOURS[77] = {"title": "Test", "spots": spots}
    return create_booking(data)[0]
```

## Checks
- A good booking returns 201 => _status({"tour_id": 77, "guests": 2}) == 201
- A booking takes the spots away => _status({"tour_id": 77, "guests": 4}) == 201 and TOURS[77]["spots"] == 1
- Bad guest counts return 422, including text and a missing value => all(_status(d) == 422 for d in [{"tour_id": 77, "guests": 0}, {"tour_id": 77, "guests": 13}, {"tour_id": 77, "guests": "2"}, {"tour_id": 77, "guests": 2.5}, {"tour_id": 77}])
- An unknown tour returns 404 => _status({"tour_id": 999, "guests": 2}) == 404
- Too few spots returns 409 and leaves them unchanged => _status({"tour_id": 77, "guests": 6}) == 409 and TOURS[77]["spots"] == 5

## Hint
`isinstance(guests, int)` refuses text and decimals. Return early for each problem, and change `spots` only on the last line before you report success.
