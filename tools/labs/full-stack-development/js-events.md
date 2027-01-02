---
title: A guest counter
lang: html
goal: Make the plus and minus buttons work. Keep the number of guests between 1 and 8, show it in `#guests`, and show the total in `#total` at 20 dollars each, like `$40`.
---

## Start
```
<button id="minus">-</button>
<span id="guests">1</span>
<button id="plus">+</button>
<p>Total: <span id="total">$20</span></p>

<script>
  let count = 1;

  function render() {
    // show count and the total
  }

  // listen for clicks on both buttons
  render();
</script>
```

## Solution
```
<button id="minus">-</button>
<span id="guests">1</span>
<button id="plus">+</button>
<p>Total: <span id="total">$20</span></p>

<script>
  let count = 1;

  function render() {
    document.querySelector("#guests").textContent = count;
    document.querySelector("#total").textContent = `$${count * 20}`;
  }

  document.querySelector("#plus").addEventListener("click", () => {
    count = Math.min(count + 1, 8);
    render();
  });

  document.querySelector("#minus").addEventListener("click", () => {
    count = Math.max(count - 1, 1);
    render();
  });

  render();
</script>
```

## Checks
- Plus adds a guest and updates the total => (async () => { for (let i = 0; i < 10; i++) await click('#minus'); await click('#plus'); await click('#plus'); return text('#guests') === '3' && text('#total') === '$60'; })()
- Minus takes a guest away => (async () => { const before = Number(text('#guests')); await click('#minus'); return before > 1 && Number(text('#guests')) === before - 1 && text('#total') === '$' + (before - 1) * 20; })()
- It never goes above 8 => (async () => { for (let i = 0; i < 12; i++) await click('#plus'); return text('#guests') === '8' && text('#total') === '$160'; })()
- It never goes below 1 => (async () => { await click('#plus'); const high = Number(text('#guests')) > 1; for (let i = 0; i < 12; i++) await click('#minus'); return high && text('#guests') === '1' && text('#total') === '$20'; })()

## Hint
In each listener, change `count` and then call `render()`. `Math.min(count + 1, 8)` stops it going too high.
