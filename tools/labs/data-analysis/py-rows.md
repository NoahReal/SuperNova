---
title: Total the guests on each tour
lang: python
goal: Write `guests_by_tour(data)`, which reads CSV text and returns a dictionary of total guests for each tour. Leave out rows with a blank guest count. The bookings are invented.
---

## Start
```
import csv
import io

data = """date,tour,guests
2026-07-03,Waterfront,4
2026-07-03,Ghosts,7
2026-07-04,Food,
2026-07-04,Waterfront,9
"""

def guests_by_tour(data):
    totals = {}
    for row in csv.DictReader(io.StringIO(data)):
        pass  # your code here
    return totals

print(guests_by_tour(data))
```

## Solution
```
import csv
import io

data = """date,tour,guests
2026-07-03,Waterfront,4
2026-07-03,Ghosts,7
2026-07-04,Food,
2026-07-04,Waterfront,9
"""

def guests_by_tour(data):
    totals = {}
    for row in csv.DictReader(io.StringIO(data)):
        if row["guests"] == "":
            continue
        tour = row["tour"]
        totals[tour] = totals.get(tour, 0) + int(row["guests"])
    return totals

print(guests_by_tour(data))
```

## Checks
- Waterfront has 13 guests and Ghosts has 7 => guests_by_tour(data).get("Waterfront") == 13 and guests_by_tour(data).get("Ghosts") == 7
- The blank Food row is left out => guests_by_tour(data) == {"Waterfront": 13, "Ghosts": 7}
- It works on a new file => guests_by_tour("date,tour,guests\n2026-08-01,Food,2\n2026-08-02,Food,11\n2026-08-02,Harbour,\n2026-08-03,Ghosts,3\n") == {"Food": 13, "Ghosts": 3}

## Hint
`io.StringIO` lets the text act like a file. Use `continue` to skip a blank row, then add `int(row["guests"])` to `totals.get(tour, 0)`.
