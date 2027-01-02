---
id: js-objects
title: Objects, destructuring and spread
unit: js
visuals: cmap:Property ; Destructuring ; Spread ; Optional chaining | links
builds_on: js-arrays
sources: Destructuring, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring ;; Spread syntax, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax ;; Optional chaining, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining
---

## Why it matters

In this lesson: objects, destructuring, spread, optional chaining and copies.

A booking is more than one value: it has a name, a tour, a number of guests and a status. **Objects** keep those together. Data from a server almost always arrives as objects and arrays, so this is what you will handle all day.

## The basic idea

An object is a set of **properties**, each a name with a value. You read one with a dot, as in `booking.name`, or with brackets when the property name is in a variable: `booking[field]`.

## How it works

```js
const booking = { name: "Ava", guests: 2, guide: { name: "Noor" } };
const { name, guests } = booking;
console.log(name, guests);
const updated = { ...booking, guests: 3 };
console.log(booking.guests, updated.guests);
console.log(booking.guide?.name);
console.log(booking.payment?.method ?? "not paid yet");
```

The first line builds an object with another object inside it. **Destructuring** on the second line pulls properties into variables of the same name.

**Spread**, the three dots, copies every property into a new object. Anything written after it replaces what was copied. So `updated` has 3 guests while `booking` still has 2.

**Optional chaining**, `?.`, stops and gives `undefined` if the thing on its left is missing, instead of crashing. Paired with `??`, it supplies a fallback. The four lines print `Ava 2`, then `2 3`, `Noor` and `not paid yet`.

You can destructure in a parameter list too: `function label({ name, guests })` takes a whole booking and picks out what it needs.

Example: Ava adds a friend. You write `{ ...booking, guests: booking.guests + 1 }` and get a new booking for 3. The original is still there, so you can compare the two or undo the change. Tools such as React rely on this habit to notice that something changed.

## Watch out for

Reading a property that does not exist gives `undefined` without complaint, so a spelling slip such as `booking.guest` can travel a long way before you notice. Reading a property of `undefined` is what crashes.

Assigning an object does not copy it. After `const same = booking`, both names point to one object, and changing `same.guests` changes `booking.guests` too. `const` only stops the name being reassigned; the contents can still change.

Spread makes a **shallow** copy. The `guide` inside is still shared. Use `structuredClone(booking)` when you need a copy all the way down.

## Questions

Type: short
Q: How do you read the property whose name is held in the variable field?
A: booking[field]
Choices: booking.field ; booking->field ; booking("field")
Why: The dot looks for a property literally called field, while brackets use the variable's value.

Type: short
Q: What does const { guests } = booking; do?
A: Makes a variable guests from the guests property
Choices: Deletes the guests property ; Copies the whole booking ; Renames booking to guests
Why: Destructuring takes properties out into variables.

Type: short
Q: After const a = { n: 1 }; and const b = { ...a, n: 2 }; what is a.n?
A: 1
Choices: 2 ; 3 ; undefined
Why: Spread built a new object, so changing n in the copy leaves a alone.

Type: short
Q: booking has no payment. What does booking.payment?.method give?
A: undefined
Choices: An error ; null ; "method"
Why: ?. stops when the left side is missing and gives undefined.

Type: short
Q: After const b = a; you set b.guests = 9. What is a.guests?
A: 9
Choices: Its old value ; undefined ; 0
Why: Both names point to the same object.

Type: short
Q: Which call copies an object including the objects inside it?
A: structuredClone
Choices: Spread ; const ; Object destructuring
Why: Spread copies only the top level, so nested objects stay shared.

Type: short
Q: In { ...booking, status: "paid" }, which status wins if booking already had one?
A: "paid"
Choices: The old one ; Both are kept ; Neither
Why: Properties written later replace earlier ones with the same name.
