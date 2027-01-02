---
title: Put types on a booking
lang: ts
goal: Finish `bookingTotal` so it returns guests times price, and write `describe(booking)` so it returns text like `Ava: 2 guests`. The total must be a number even though the form sent `guests` as text, so also fix `toBooking`. This lab runs your code but does not check types.
---

## Start
```
type Booking = {
  name: string;
  guests: number;
};

function toBooking(name: string, guestsText: string): Booking {
  // the form gives text, but guests must be a number
  return { name: name, guests: guestsText as any };
}

function bookingTotal(booking: Booking, price: number): number {
  return 0;
}

function describe(booking: Booking): string {
  return "";
}

const ava = toBooking("Ava", "2");
console.log(describe(ava), bookingTotal(ava, 20));
```

## Solution
```
type Booking = {
  name: string;
  guests: number;
};

function toBooking(name: string, guestsText: string): Booking {
  return { name: name, guests: Number(guestsText) };
}

function bookingTotal(booking: Booking, price: number): number {
  return booking.guests * price;
}

function describe(booking: Booking): string {
  return `${booking.name}: ${booking.guests} guests`;
}

const ava = toBooking("Ava", "2");
console.log(describe(ava), bookingTotal(ava, 20));
```

## Checks
- `toBooking` stores `guests` as a number => toBooking("Mei", "3").guests === 3
- `bookingTotal` multiplies guests by price => bookingTotal({ name: "Noor", guests: 5 }, 25) === 125 && bookingTotal(toBooking("Sam", "4"), 30) === 120
- `describe` works for any booking => describe({ name: "Liam", guests: 4 }) === "Liam: 4 guests" && describe(toBooking("Mei", "3")) === "Mei: 3 guests"

## Hint
`Number("2")` turns text into a number. A template literal, with backticks and `${booking.name}`, builds the sentence.
