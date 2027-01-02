---
id: js-functions
title: Functions and scope
unit: js
visuals: cmap:Parameter ; return ; Scope ; Closure | links
builds_on: js-values
sources: Functions, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions ;; Closures, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures
---

## Why it matters

In this lesson: parameters, return values, arrow functions, scope and closures.

Once you work out a price in two places, the two copies start to disagree. A **function** gives a piece of work a name so you write it once, test it once and use it everywhere. It is the main building block of every JavaScript program.

## The basic idea

A function takes values in, does something and hands a value back. You run it by writing its name with brackets after it. The names in its definition are **parameters**, and the values you pass when you call it are **arguments**. `return` is the answer it hands back.

## How it works

```js
function total(priceCents, guests, discountCents = 0) {
  return priceCents * guests - discountCents;
}
const toDollars = (cents) => `$${(cents / 100).toFixed(2)}`;
console.log(toDollars(total(2000, 3)));
console.log(toDollars(total(2000, 3, 500)));
```

This prints `$60.00` and `$55.00`. `discountCents = 0` is a **default value**, used when the argument is left out. The second function is an **arrow function**: with no curly braces, the expression after `=>` is returned for you.

**Scope** is where a name can be seen. A variable made with `const` or `let` lives inside the nearest pair of curly braces. Code inside can read names from outside, but not the other way round.

A function also remembers the variables around the place it was made, even after that outer function has finished. This is called a **closure**. It is how a piece of code can keep private data between calls.

```js
function makeCounter() {
  let booked = 0;
  return (guests) => {
    booked = booked + guests;
    return booked;
  };
}
const waterfront = makeCounter();
```

Example: Calling `waterfront(2)` gives 2, and then `waterfront(3)` gives 5. Each call to `makeCounter` creates a fresh `booked`, so a second counter for the Old Town tour starts at 0. Nothing outside can change either number directly.

## Watch out for

A function with no `return` gives back `undefined`. Printing inside a function is not the same as returning: the screen shows the value, but the code that called it gets nothing.

Keep each function to one job. `total` works out a number and `toDollars` formats it, so you can test and reuse them separately.

Also tell apart `total`, which is the function itself, from `total(2000, 3)`, which runs it. When you hand a function to something else, such as a button click, pass the name without brackets.

## Questions

Type: short
Q: What does a function return if it has no return statement?
A: undefined
Choices: 0 ; null ; The last value it printed
Why: Without return there is no answer to hand back, so you get undefined.

Type: short
Q: In function greet(name = "friend"), what does greet() use for name?
A: "friend"
Choices: undefined ; An empty string ; null
Why: A default value fills in when the argument is missing.

Type: short
Q: What does const double = (n) => n * 2; return for double(4)?
A: 8
Choices: undefined ; 4 ; "n * 2"
Why: An arrow function without braces returns the expression.

Type: short
Q: A const is declared inside a function. Where can it be used?
A: Only inside that function
Choices: Anywhere in the file ; Only outside the function ; In other files
Why: const is scoped to the braces it sits in.

Type: short
Q: With const count = makeCounter(), what does count(4) then count(1) give on the second call?
A: 5
Choices: 1 ; 4 ; 0
Why: The closure keeps booked between calls, so 4 and then 1 more makes 5.

Type: short
Q: You want a click to run save later. What do you pass?
A: save
Choices: save() ; "save()" ; return save
Why: Brackets would run the function immediately and pass its result instead.

Type: short
Q: In total(2000, 3), what are 2000 and 3 called?
A: Arguments
Choices: Parameters ; Returns ; Scopes
Why: Arguments are the values you pass, and parameters are the names that receive them.
