---
id: js-arrays
title: Arrays and the methods you will use every day
unit: js
visuals: cmap:filter ; map ; reduce ; find ; Arrow functions | links
builds_on: js-functions
sources: Array, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array ;; Array.prototype.reduce(), MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce ;; Array.prototype.toSorted(), MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted
---

## Why it matters

In this lesson: filter, map, reduce, find and sorting without surprises.

Almost everything a web app shows is a list: bookings, messages, products, search results. Most of your day as a developer goes into taking a list from somewhere, keeping the parts you need, and turning them into something a person can read. Four array methods do nearly all of that work.

## The basic idea

An **array** holds items in order, and you reach each one by its position, counting from 0. You could handle every list with a loop, but array methods say what you want instead of how to step through it.

Each one takes a small function and runs it on every item. **filter** keeps the items that pass a test. **map** turns every item into something else. **reduce** boils the whole list down to one value, such as a total. **find** hands back the first item that matches, or `undefined` if nothing does.

## How it works

Here is a morning's bookings for a walking tour company:

```js
const bookings = [
  { name: "Ava", guests: 2, price: 20, paid: true },
  { name: "Liam", guests: 4, price: 20, paid: false },
  { name: "Mei", guests: 3, price: 25, paid: true },
];
const paid = bookings.filter((b) => b.paid);
const names = paid.map((b) => b.name);
const total = paid.reduce((sum, b) => sum + b.guests * b.price, 0);
console.log(names, total);
```

`(b) => b.paid` is an arrow function: it takes one booking, called `b`, and gives back whether it was paid. `filter` keeps the two bookings where that is true, and `map` pulls out the names.

`reduce` carries a running value from item to item. The `0` at the end is where the running value, `sum`, begins.

Example: Follow `sum` through the two paid bookings. It starts at 0. Ava adds 2 × 20, which makes 40. Mei adds 3 × 25, which is 75, so the total is 115. Liam never appears, because `filter` already left him out.

Notice that `bookings` itself has not changed. `filter` and `map` always build a new array, which is why you can chain them: `bookings.filter(...).map(...)`.

## Watch out for

Not every method leaves the original alone. `sort` rearranges the array you call it on, and by default it compares items as text, so `[5, 10, 1].sort()` gives `[1, 10, 5]`. For numbers, pass a comparison, and use the newer `toSorted` when you want a sorted copy: `prices.toSorted((a, b) => a - b)`.

The other classic slip is an arrow function with curly braces and no `return`. `names.map((n) => { n.toUpperCase() })` gives you a list of `undefined`, because braces start a full function body that has to return its answer.

## Questions

Type: short
Q: Which array method keeps only the items that pass a test?
A: filter
Choices: map ; reduce ; push
Why: filter runs your test on each item and builds a new array from the ones where it is true.

Type: short
Q: You have a list of 12 booking objects and call map on it. How many items are in the result?
A: 12
Choices: 1 ; 0 ; It depends on the function
Why: map makes exactly one new item for every old one, so the length never changes.

Type: short
Q: In bookings.reduce((sum, b) => sum + b.guests, 0), what is the 0 for?
A: It is the starting value of sum
Choices: It is the position to start reading from ; It is the value to ignore ; It is the number of decimals to keep
Why: reduce carries sum from item to item, and the second argument says what it holds before the first item.

Type: short
Q: What does find return when nothing matches?
A: undefined
Choices: An empty array ; false ; An error that stops the program
Why: find looks for one item, so with no match there is nothing to give back; filter would return an empty array.

Type: short
Q: What does [5, 10, 1].sort() give you?
A: [1, 10, 5]
Choices: [1, 5, 10] ; [10, 5, 1] ; [5, 10, 1]
Why: With no comparison function, sort treats the numbers as text, and "10" comes before "5" the way "ab" comes before "b".

Type: short
Q: Which one gives you a sorted copy and leaves the original array alone?
A: toSorted
Choices: sort ; reverse ; splice
Why: sort, reverse and splice all change the array you call them on; toSorted returns a new one.

Type: short
Q: names.map((n) => { n.toUpperCase() }) gives a list of undefined. What is missing?
A: The word return
Also: return ; a return statement
Choices: A second set of brackets ; The word const ; An index
Why: Curly braces start a full function body, and a full body only gives back what you return.
