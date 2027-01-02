---
title: Write a test that catches bugs
lang: js
goal: The rule for `total(guests, price)` is guests times price, 10% off for 6 guests or more, and an error for fewer than 1 guest. Finish `testTotal(fn)` so it returns `true` when `fn` follows the rule and `false` when it does not. The checks run your test against good and broken versions.
---

## Start
```
function total(guests, price) {
  if (guests < 1) throw new Error("Need a guest");
  const full = guests * price;
  return guests >= 6 ? (full * 9) / 10 : full;
}

function testTotal(fn) {
  if (fn(2, 20) !== 40) return false;
  // test the discount edge and the error too
  return true;
}

console.log(testTotal(total));
```

## Solution
```
function total(guests, price) {
  if (guests < 1) throw new Error("Need a guest");
  const full = guests * price;
  return guests >= 6 ? (full * 9) / 10 : full;
}

function testTotal(fn) {
  if (fn(2, 20) !== 40) return false;
  if (fn(5, 20) !== 100) return false;
  if (fn(6, 20) !== 108) return false;
  if (fn(10, 30) !== 270) return false;
  try {
    fn(0, 20);
    return false;
  } catch (e) {
    return true;
  }
}

console.log(testTotal(total));
```

## Checks
- A correct function passes your test => testTotal(total) === true && testTotal((g, p) => { if (g <= 0) throw new Error('no'); return g > 5 ? g * p * 9 / 10 : g * p; }) === true
- It catches a missing discount => testTotal((g, p) => { if (g < 1) throw new Error('no'); return g * p; }) === false
- It catches a discount that starts at 7 => testTotal((g, p) => { if (g < 1) throw new Error('no'); return g > 6 ? g * p * 9 / 10 : g * p; }) === false
- It catches a discount that starts at 5 => testTotal((g, p) => { if (g < 1) throw new Error('no'); return g >= 5 ? g * p * 9 / 10 : g * p; }) === false
- It catches a function that accepts zero guests => testTotal((g, p) => g >= 6 ? g * p * 9 / 10 : g * p) === false

## Hint
Test both sides of the edge, 5 and 6 guests. For the error, call `fn(0, 20)` inside `try`: if the next line is reached, return `false`, and in `catch` return `true`.
