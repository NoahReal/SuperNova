---
id: ts-shapes
title: Unions, optional fields and narrowing
unit: react
visuals: cmap:Union ; Optional field ; Literal type ; Narrowing ; never | links
builds_on: ts-basics
sources: Narrowing, TypeScript Handbook => https://www.typescriptlang.org/docs/handbook/2/narrowing.html ;; Object Types, TypeScript Handbook => https://www.typescriptlang.org/docs/handbook/2/objects.html ;; Everyday Types, TypeScript Handbook => https://www.typescriptlang.org/docs/handbook/2/everyday-types.html
---

## Why it matters

In this lesson: union types, optional fields, narrowing and states that cannot contradict each other.

Real data is uneven. Some guests leave a phone number and some do not. A booking may be waiting, paid or cancelled. If your types say so, the checker reminds you to handle each case before a guest finds the one you forgot.

## The basic idea

A **union** says a value is one of several types, written with `|`. Before you use it, you **narrow** it: you test which one you have, and inside that branch TypeScript knows.

## How it works

A `?` after a field name makes it **optional**, so its value may be `undefined`. Exact strings can be types too, called **literal types**:

```ts
type Booking = { name: string; phone?: string };
type Status =
  | { kind: "waiting" }
  | { kind: "paid"; cents: number }
  | { kind: "cancelled"; reason: string };
function label(status: Status): string {
  if (status.kind === "paid") return `Paid $${status.cents / 100}`;
  if (status.kind === "cancelled") return `Cancelled: ${status.reason}`;
  return "Waiting for payment";
}
```

The three shapes share a field, `kind`, with a different literal in each. This is a **discriminated union**. Checking `kind` tells TypeScript which other fields exist. Asking for `status.cents` before that check is an error.

Narrowing also follows your returns. After the two `if` lines have returned, the only shape left on the last line is the waiting one, and TypeScript knows it.

Other tests narrow as well. `typeof x === "string"` separates text from numbers, and comparing with `undefined` handles a missing field. Two short tools help with that: `booking.phone?.trim()` gives `undefined` instead of crashing, and `booking.phone ?? "none"` supplies a fallback when the value is `null` or `undefined`.

Example: Mei pays $50 for two places, so her status is `{ kind: "paid", cents: 5000 }` and the label reads `Paid $50`. Later you add a fourth kind, `refunded`. The function above would label it waiting, with no warning. Rewrite it as a `switch` that returns in each case, with a `default` that assigns `status` to a variable of type `never`, which means "no value can get here". Now the checker reports that `refunded` is not handled.

Start with the union when you design a feature. Ask which states a booking can really be in, write one shape for each, and the screens and server code that follow have a checklist to work from.

## Watch out for

Testing `if (booking.guests)` treats `0` as missing, and `||` does the same. When zero or an empty string is a real value, compare with `undefined` or use `??`.

Writing `as Booking` or adding `!` after a value does not check anything. It tells the compiler to trust you. Prefer a real test, especially for data from a server.

## Questions

Type: short
Q: What does string | number mean?
A: The value is either a string or a number
Also: a string or a number ; either a string or a number
Choices: The value is both at once ; The value is a string that holds digits ; The string is converted to a number
Why: A union lists the types a value is allowed to be.

Type: short
Q: A type has phone?: string. What can reading phone give you?
A: A string or undefined
Also: string or undefined ; string | undefined
Choices: Only a string ; Only null ; A number
Why: The question mark means the field may be left out.

Type: short
Q: Which field lets TypeScript tell the three Status shapes apart in the lesson?
A: kind
Choices: cents ; reason ; name
Why: Each shape gives kind a different literal value, so testing it picks out one shape.

Type: short
Q: guests is 0. What does guests ?? 1 give?
A: 0
Choices: 1 ; undefined ; null
Why: The ?? operator only falls back for null and undefined, and zero is neither.

Type: short
Q: What does booking.phone?.trim() give when there is no phone?
A: undefined
Choices: An empty string ; null ; A crash
Why: Optional chaining stops at the missing value and returns undefined.

Type: short
Q: What does writing value as Booking check while the program runs?
A: Nothing
Choices: Every field of the object ; Only the field names ; Only that it is not null
Why: A type assertion only changes what the compiler believes, and it is removed with the other types.

Type: explain
Q: Why is a union of waiting, paid and cancelled safer than one object with paid and cancelled both as true or false fields?
Model: Two true or false fields allow a booking that is paid and cancelled at once, and nothing says which details belong to which. The union allows exactly one state at a time, and each state carries only the fields that make sense for it.
Why: Types that cannot express an impossible state remove a whole group of bugs.
