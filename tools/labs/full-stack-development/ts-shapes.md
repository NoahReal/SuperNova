---
title: Label every kind of booking
lang: ts
goal: Finish `label(status)`. It returns `Waiting` for waiting, `Paid $50` for a paid status of 5000 cents, and `Cancelled: rain` for a cancelled one. Then finish `contact(booking)` so it returns the phone number, or `no phone` when there is none. This lab runs your code but does not check types.
---

## Start
```
type Status =
  | { kind: "waiting" }
  | { kind: "paid"; cents: number }
  | { kind: "cancelled"; reason: string };

type Booking = { name: string; phone?: string };

function label(status: Status): string {
  return "";
}

function contact(booking: Booking): string {
  return "";
}

console.log(label({ kind: "paid", cents: 5000 }));
console.log(contact({ name: "Ava" }));
```

## Solution
```
type Status =
  | { kind: "waiting" }
  | { kind: "paid"; cents: number }
  | { kind: "cancelled"; reason: string };

type Booking = { name: string; phone?: string };

function label(status: Status): string {
  if (status.kind === "paid") return `Paid $${status.cents / 100}`;
  if (status.kind === "cancelled") return `Cancelled: ${status.reason}`;
  return "Waiting";
}

function contact(booking: Booking): string {
  return booking.phone ?? "no phone";
}

console.log(label({ kind: "paid", cents: 5000 }));
console.log(contact({ name: "Ava" }));
```

## Checks
- A waiting booking says `Waiting` => label({ kind: "waiting" }) === "Waiting"
- A paid booking shows its own amount in dollars => label({ kind: "paid", cents: 5000 }) === "Paid $50" && label({ kind: "paid", cents: 7550 }) === "Paid $75.5"
- A cancelled booking shows its reason => label({ kind: "cancelled", reason: "fog" }) === "Cancelled: fog"
- `contact` gives the phone or `no phone` => contact({ name: "Mei", phone: "555-0142" }) === "555-0142" && contact({ name: "Ava" }) === "no phone"

## Hint
Test `status.kind` with `if`, and use `status.cents / 100` inside the paid branch. The `??` operator gives a fallback for a missing phone.
