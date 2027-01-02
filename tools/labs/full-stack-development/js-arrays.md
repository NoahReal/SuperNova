---
title: Add up a day of bookings
lang: js
goal: A tour company took these bookings today. Use array methods to make `paid` (only the paid bookings), `names` (the names of the people who paid) and `total` (what they paid altogether, guests times price).
---

## Start
```
const bookings = [
  { name: "Ava", guests: 2, price: 20, paid: true },
  { name: "Liam", guests: 4, price: 20, paid: false },
  { name: "Mei", guests: 3, price: 25, paid: true },
];

const paid = [];
const names = [];
const total = 0;

console.log(names, total);
```

## Solution
```
const bookings = [
  { name: "Ava", guests: 2, price: 20, paid: true },
  { name: "Liam", guests: 4, price: 20, paid: false },
  { name: "Mei", guests: 3, price: 25, paid: true },
];

const paid = bookings.filter((b) => b.paid);
const names = paid.map((b) => b.name);
const total = paid.reduce((sum, b) => sum + b.guests * b.price, 0);

console.log(names, total);
```

## Checks
- `paid` holds the two paid bookings => paid.length === 2 && paid.every((b) => b.paid)
- `names` is Ava, then Mei => names.join() === "Ava,Mei"
- `total` is 115 => total === 115
- You did it with array methods, not typed-in answers => /filter\(/.test(src) && /reduce\(|for/.test(src)

## Hint
`filter` keeps items, `map` turns each item into something else, and `reduce` boils a list down to one value. Start `reduce` from 0.
