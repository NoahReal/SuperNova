---
title: Update a booking without breaking it
lang: js
goal: Write `label(booking)` returning text like `Ava, 2 guests`. Write `addGuest(booking)` returning a new booking with one more guest and leaving the old one alone. Write `guideName(booking)` returning the guide's name, or `To be announced` when there is no guide.
---

## Start
```
const booking = { name: "Ava", guests: 2, guide: { name: "Noor" } };

function label(booking) {
}

function addGuest(booking) {
}

function guideName(booking) {
}

console.log(label(booking), guideName(booking));
```

## Solution
```
const booking = { name: "Ava", guests: 2, guide: { name: "Noor" } };

function label({ name, guests }) {
  return `${name}, ${guests} guests`;
}

function addGuest(booking) {
  return { ...booking, guests: booking.guests + 1 };
}

function guideName(booking) {
  return booking.guide?.name ?? "To be announced";
}

console.log(label(booking), guideName(booking));
```

## Checks
- `label` gives the name and number of guests => label(booking) === "Ava, 2 guests" && label({ name: "Liam", guests: 5 }) === "Liam, 5 guests"
- `addGuest` returns one more guest and keeps the other details => (() => { const a = { name: "Mei", guests: 3, tour: "Ghosts" }; const b = addGuest(a); return b.guests === 4 && b.name === "Mei" && b.tour === "Ghosts"; })()
- `addGuest` leaves the original alone => (() => { const a = { name: "Mei", guests: 3 }; const b = addGuest(a); return b !== a && a.guests === 3; })()
- `guideName` finds the guide => guideName(booking) === "Noor" && guideName({ guide: { name: "Theo" } }) === "Theo"
- `guideName` copes with no guide => guideName({ name: "Liam" }) === "To be announced"

## Hint
Return `{ ...booking, guests: booking.guests + 1 }`. For the guide, try `booking.guide?.name ?? "To be announced"`.
