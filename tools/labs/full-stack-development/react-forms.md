---
title: A booking form
lang: react
goal: Make the input controlled by `name`. On submit, add the trimmed name to `names`, show each as an `li`, and clear the box. A name that is empty or only spaces is not added.
---

## Start
```
import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [names, setNames] = useState([]);

  function submit(e) {
    e.preventDefault();
    // add the name, then clear the box
  }

  return (
    <form onSubmit={submit}>
      <label>Name <input /></label>
      <button>Book</button>
      <ul></ul>
    </form>
  );
}
```

## Solution
```
import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [names, setNames] = useState([]);

  function submit(e) {
    e.preventDefault();
    const clean = name.trim();
    if (!clean) return;
    setNames([...names, clean]);
    setName("");
  }

  return (
    <form onSubmit={submit}>
      <label>Name <input value={name} onChange={(e) => setName(e.target.value)} /></label>
      <button>Book</button>
      <ul>
        {names.map((n, i) => (
          <li key={i}>{n}</li>
        ))}
      </ul>
    </form>
  );
}
```

## Checks
- A booked name appears in the list and the box clears => (async () => { await type('input', 'Ava'); await click('button'); return $$('li').some((li) => li.textContent === 'Ava') && $('input').value === ''; })()
- A second name is added after the first, without spaces around it => (async () => { await type('input', '  Noor  '); await click('button'); const all = $$('li').map((li) => li.textContent); return all.length >= 2 && all[all.length - 1] === 'Noor'; })()
- Spaces alone are not added => (async () => { await type('input', 'Sam'); await click('button'); const n = $$('li').length; await type('input', '   '); await click('button'); return n > 0 && $$('li').length === n; })()

## Hint
Give the input `value={name}` and `onChange={(e) => setName(e.target.value)}`. In `submit`, use `name.trim()`, then `setNames([...names, clean])` and `setName("")`.
