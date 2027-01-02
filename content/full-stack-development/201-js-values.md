---
id: js-values
title: Values, variables and comparisons
unit: js
visuals: cmap:const ; let ; Strict equality ; Truthiness | links
builds_on: css-design
sources: Grammar and types, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types ;; Equality comparisons and sameness, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness
---

## Why it matters

In this lesson: const and let, the basic types, template literals and comparisons.

HTML and CSS show a page; **JavaScript** makes it do things. It runs in every browser, and with a tool such as Node.js it runs on servers too. Every program starts with values and names for them.

## The basic idea

A **variable** is a name for a value. Use `const` by default, which means the name cannot be pointed at something else. Use `let` when the value has to change, such as a running count.

Every value has a **type**. The everyday ones are numbers, strings of text, booleans (`true` or `false`), `undefined` (nothing was given) and `null` (deliberately empty).

## How it works

Here is the price of a booking:

```js
const tour = "Waterfront";
const priceCents = 2000;
let guests = 2;
guests = guests + 1;
const totalCents = priceCents * guests;
const message = `${tour}: ${guests} guests, $${totalCents / 100}`;
console.log(message);
console.log(guests === 3, totalCents > 5000);
```

This prints `Waterfront: 3 guests, $60` and then `true true`. Text in backticks is a **template literal**, and `${...}` drops a value into it. `console.log` prints to the browser's console, which is where you look while you work. Lines usually end with a semicolon, and `//` starts a comment.

Notice what can change. `guests` was made with `let`, so adding one is fine. Writing `priceCents = 2500` would stop the program with an error, because that name is a `const`.

Compare with `===` and `!==`. They check type and value. The older `==` converts types first, so `"3" == 3` is `true`, which hides mistakes.

An `if` does not need a true boolean. These count as false: `false`, `0`, `""`, `null`, `undefined` and `NaN`. Almost everything else counts as true, including `"0"` and an empty array. To supply a fallback only when a value is `null` or `undefined`, use `??`.

Example: A guest's discount is 0. Writing `discount || 10` gives 10, because 0 counts as false, so she gets a discount nobody offered. Writing `discount ?? 10` gives 0, which is what you meant.

## Watch out for

A single `=` assigns and does not compare. `if (guests = 3)` changes the number and then counts as true.

Numbers are stored in binary, so `0.1 + 0.2` gives `0.30000000000000004`. For money, count whole cents, as above, and divide only when you show it.

Form fields always hand you strings. `"2" + 1` is `"21"`, not 3. Convert first with `Number(value)`.

## Questions

Type: short
Q: Which keyword should you reach for first?
A: const
Choices: let ; var ; new
Why: const stops the name from being reassigned by accident; switch to let only when it must change.

Type: short
Q: What does "2" + 1 give?
A: "21"
Choices: 3 ; "3" ; An error
Why: With a string on one side, + joins the two as text.

Type: short
Q: What does "3" === 3 give?
A: false
Choices: true ; undefined ; "3"
Why: Strict equality asks for the same type, and one is a string while the other is a number.

Type: short
Q: Which of these counts as false in an if?
A: 0
Choices: "0" ; [] ; "false"
Why: The number zero is falsy, but any non-empty string and any array are truthy.

Type: short
Q: What does 0 ?? 10 give?
A: 0
Choices: 10 ; null ; true
Why: ?? only falls back when the left side is null or undefined.

Type: short
Q: With const name = "Mei", what does `Hi ${name}` produce?
A: Hi Mei
Choices: Hi ${name} ; Hi name ; An error
Why: Backticks make a template literal, which fills in the value.

Type: short
Q: How should a price of $19.99 be stored to avoid rounding surprises?
A: As 1999 cents
Choices: As the string "19.99" ; As 19.99 dollars ; As true
Why: Whole numbers add up exactly, while many decimals cannot be stored exactly in binary.
