---
title: Work out a booking
lang: js
goal: Mei books 3 places at 2500 cents each. Make `totalCents`, a boolean `isGroup` (true for 3 guests or more), and `message`, which must read exactly `Mei: 3 guests, $75`. Build the message from the variables with a template literal.
---

## Start
```
const guestName = "Mei";
const guests = 3;
const priceCents = 2500;

const totalCents = 0;
const isGroup = false;
const message = "";

console.log(message, isGroup);
```

## Solution
```
const guestName = "Mei";
const guests = 3;
const priceCents = 2500;

const totalCents = priceCents * guests;
const isGroup = guests >= 3;
const message = `${guestName}: ${guests} guests, $${totalCents / 100}`;

console.log(message, isGroup);
```

## Checks
- `totalCents` is 7500, worked out from the price and guests => totalCents === 7500 && /totalCents\s*=\s*[^;\n]*(priceCents|guests)/.test(src)
- `isGroup` is true, from a comparison => isGroup === true && /isGroup\s*=\s*[^;\n]*guests/.test(src)
- `message` reads Mei: 3 guests, $75 => message === "Mei: 3 guests, $75"
- The message is built from your variables => /\$\{\s*guestName\s*\}/.test(src) && /\$\{\s*guests\s*\}/.test(src)

## Hint
`guests >= 3` is already true or false. Inside backticks, a dollar sign you want to show comes right before `${...}`.
