---
title: Price a tour and count the seats
lang: js
goal: Write `total(priceCents, guests, discountCents)` that returns the price in cents, with a discount of 0 when none is given. Then finish `makeSeats(capacity)` so it returns a function that takes a number of guests, and answers with the seats left. A booking that does not fit changes nothing.
---

## Start
```
function total(priceCents, guests) {
  // return the price in cents
}

function makeSeats(capacity) {
  let left = capacity;
  return (guests) => {
    // take the seats if there is room, then return what is left
  };
}

const book = makeSeats(10);
console.log(total(2000, 3), book(4), book(2));
```

## Solution
```
function total(priceCents, guests, discountCents = 0) {
  return priceCents * guests - discountCents;
}

function makeSeats(capacity) {
  let left = capacity;
  return (guests) => {
    if (guests <= left) left = left - guests;
    return left;
  };
}

const book = makeSeats(10);
console.log(total(2000, 3), book(4), book(2));
```

## Checks
- `total` works with no discount => total(2000, 3) === 6000 && total(1500, 2) === 3000
- `total` takes a discount off => total(2000, 3, 500) === 5500
- The seats go down with each booking => (() => { const s = makeSeats(8); return s(3) === 5 && s(1) === 4; })()
- A booking that does not fit changes nothing => (() => { const s = makeSeats(5); return s(6) === 5 && s(5) === 0 && s(1) === 0; })()
- Two tours keep separate counts => (() => { const a = makeSeats(10), b = makeSeats(10); a(4); return b(0) === 10 && a(0) === 6; })()

## Hint
A default goes in the brackets: `discountCents = 0`. Inside the returned function, use `if (guests <= left)` before taking seats, and `return left` either way.
