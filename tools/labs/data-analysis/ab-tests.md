---
title: Measure a reminder test
lang: python
goal: Write `compare(a, na, b, nb)`, where `a` of `na` guests showed up without a change and `b` of `nb` with it. Return a pair, the difference in percentage points (B minus A) and the z-score. The numbers are invented.
---

## Start
```
from math import sqrt

def compare(a, na, b, nb):
    difference = b - a
    z = 0
    return difference, z

print(compare(340, 400, 364, 400))
```

## Solution
```
from math import sqrt

def compare(a, na, b, nb):
    pa, pb = a / na, b / nb
    p = (a + b) / (na + nb)
    se = sqrt(p * (1 - p) * (1 / na + 1 / nb))
    difference = (pb - pa) * 100
    z = (pb - pa) / se
    return difference, z

print(compare(340, 400, 364, 400))
```

## Checks
- The reminder adds 6 percentage points => abs(compare(340, 400, 364, 400)[0] - 6) < 0.01
- Its z-score is about 2.61 => abs(compare(340, 400, 364, 400)[1] - 2.61) < 0.01
- It handles groups of different sizes => abs(compare(50, 100, 120, 200)[0] - 10) < 0.01 and abs(compare(50, 100, 120, 200)[1] - 1.648) < 0.01
- A change that did worse gives negative numbers => compare(90, 100, 80, 100)[0] < 0 and compare(90, 100, 80, 100)[1] < -1.9

## Hint
Work out each rate by dividing by its own group size. The pooled rate is `(a + b) / (na + nb)`, and the standard error uses `sqrt`.
