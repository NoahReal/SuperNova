---
title: Fill the last spots on the boat
lang: js
goal: A boat has `spots` places left and `groups` lists the size of each waiting group. Write `findPair(groups, spots)` to return the positions of two different groups whose sizes add up to exactly `spots`, smaller position first, such as `[1, 2]`. Return `null` if no two groups fit.
---

## Start
```
function findPair(groups, spots) {
  // try an example by hand first
  return null;
}

console.log(findPair([4, 7, 3, 6], 10));
```

## Solution
```
function findPair(groups, spots) {
  const seen = new Map();
  for (let i = 0; i < groups.length; i++) {
    const need = spots - groups[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(groups[i], i);
  }
  return null;
}

console.log(findPair([4, 7, 3, 6], 10));
```

## Checks
- Finds a pair in the sample list => (() => { const g = [4, 7, 3, 6], r = findPair(g, 10); return Array.isArray(r) && r.length === 2 && r[0] < r[1] && g[r[0]] + g[r[1]] === 10; })()
- Works on a list it has not seen => findPair([9, 2, 11, 5], 7).join() === "1,3"
- Never uses the same group twice => findPair([5, 2, 1], 10) === null && findPair([], 4) === null
- Two groups of the same size can pair => findPair([5, 2, 5], 10).join() === "0,2"

## Hint
For each group, work out the size you still need: `spots - size`. Have you already passed a group of that size? A `Map` from size to position answers that. Two loops also work.
