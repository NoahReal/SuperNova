---
id: js-async
title: Promises and async/await
unit: js
visuals: cmap:Promise ; async ; await ; Promise.all | links
builds_on: js-events
sources: Using promises, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises ;; await, MDN Web Docs => https://developer.mozilla.org/en-US/docs/web/javascript/reference/operators/await
---

## Why it matters

In this lesson: promises, async functions, await, errors and running tasks together.

Asking a server for today's bookings takes time. If JavaScript stopped to wait, the page would freeze and no button would respond. Instead it carries on and comes back when the answer arrives, and you need to know how to write code for that.

## The basic idea

A **promise** is an object standing for a result that is not ready yet. It ends in one of two ways: **fulfilled** with a value, or **rejected** with an error. `await` pauses your function until the promise settles and then gives you the value.

## How it works

Here `wait` fakes a slow server:

```js
const wait = (ms, value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));
async function show() {
  console.log("asking");
  const guide = await wait(500, "Noor");
  console.log("guide is", guide);
}
show();
console.log("page still works");
```

This prints `asking`, then `page still works`, then half a second later `guide is Noor`. The `await` paused `show`, not the whole program.

You can only use `await` inside a function marked `async`, or at the top level of a module. An `async` function always returns a promise, so its caller awaits it too.

Inside `show`, the lines still run in order, so you can read it from top to bottom like ordinary code. Older code chains `.then()` and `.catch()` onto a promise, which does the same job.

A rejected promise becomes a thrown error at the `await`. Catch it with `try` and `catch`, and tell the person what happened.

When tasks don't depend on each other, start them all and wait once with `Promise.all`:

```js
const [tours, guides] = await Promise.all([getTours(), getGuides()]);
```

Example: Each request takes 300 milliseconds. Awaiting one and then the other takes about 600. Starting both inside `Promise.all` takes about 300, because they wait at the same time. If either one fails, `Promise.all` rejects.

## Watch out for

Forgetting `await` gives you the promise, not the value. If you print something and see `[object Promise]` or `Promise { <pending> }`, look for the missing word.

Catching an error and doing nothing with it is another trap: the page looks stuck and you have no clue why.

`forEach` does not wait for an `async` function. Use a `for...of` loop to do things one at a time, or `map` with `Promise.all` to do them together.

## Questions

Type: short
Q: What is a promise?
A: An object for a result that is not ready yet
Choices: A guarantee that code has no bugs ; A kind of variable that cannot change ; A loop that repeats until success
Why: It settles later, either with a value or with an error.

Type: short
Q: What does await do?
A: Pauses the async function until the promise settles
Choices: Freezes the whole page ; Runs the code twice ; Turns errors into zero
Why: Only that function waits, so the rest of the page keeps responding.

Type: short
Q: What does an async function return?
A: A promise
Choices: The raw value at once ; Always undefined ; An array
Why: Even a plain returned value is wrapped in a promise.

Type: short
Q: How do you handle a rejected promise you are awaiting?
A: try and catch
Choices: if and else ; A second await ; console.log
Why: The rejection is thrown at the await, where catch can take it.

Type: short
Q: Two independent requests take 2 seconds each. About how long does Promise.all take?
A: 2 seconds
Choices: 4 seconds ; 1 second ; 0 seconds
Why: Both are in progress at once, so you wait for the slower one.

Type: short
Q: You log a result and see a pending promise. What did you forget?
A: await
Choices: return ; const ; catch
Why: Without await you have the promise itself and not its value.

Type: short
Q: One request inside Promise.all fails. What happens?
A: The whole thing rejects
Choices: The others are returned alone ; It waits forever ; The failure becomes null
Why: Promise.all needs every promise to fulfil, and the first rejection ends it.
