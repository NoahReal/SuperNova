---
title: A guest picker in React
lang: react
goal: Add state called `guests` that starts at 1. The `+` and `-` buttons change it, never below 1 or above 8. The `p` shows text like `2 guests, $40`, at 20 dollars each.
---

## Start
```
import { useState } from "react";

function App() {
  const guests = 1;

  return (
    <div>
      <button id="minus">-</button>
      <button id="plus">+</button>
      <p>{guests} guests, $20</p>
    </div>
  );
}
```

## Solution
```
import { useState } from "react";

function App() {
  const [guests, setGuests] = useState(1);

  return (
    <div>
      <button id="minus" onClick={() => setGuests(Math.max(guests - 1, 1))}>-</button>
      <button id="plus" onClick={() => setGuests(Math.min(guests + 1, 8))}>+</button>
      <p>{guests} guests, ${guests * 20}</p>
    </div>
  );
}
```

## Checks
- Plus adds guests and the total follows => (async () => { for (let i = 0; i < 10; i++) await click('#minus'); await click('#plus'); await click('#plus'); return text('p') === '3 guests, $60'; })()
- Minus takes one away => (async () => { for (let i = 0; i < 10; i++) await click('#minus'); await click('#plus'); await click('#plus'); await click('#minus'); return text('p') === '2 guests, $40'; })()
- It stops at 8 => (async () => { for (let i = 0; i < 12; i++) await click('#plus'); return text('p') === '8 guests, $160'; })()
- It never drops below 1 => (async () => { await click('#plus'); const rose = text('p') !== '1 guests, $20'; for (let i = 0; i < 12; i++) await click('#minus'); return rose && text('p') === '1 guests, $20'; })()

## Hint
`const [guests, setGuests] = useState(1);` then give each button an `onClick`. `Math.min(guests + 1, 8)` keeps the number from going too high.
