---
title: A booking form that checks itself
lang: html
goal: Fix this booking form. Give every box a label, require a name and a real email (named `email`), and make `guests` a required number from 1 to 8. Keep the button.
---

## Start
```
<form action="/bookings" method="post">
  <input id="name" name="name" placeholder="Your name">
  <input id="email" name="email" placeholder="Email">
  <input id="guests" name="guests" placeholder="Guests">
  <button>Book</button>
</form>
```

## Solution
```
<form action="/bookings" method="post">
  <p><label for="name">Your name</label>
  <input id="name" name="name" autocomplete="name" required></p>
  <p><label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="email" required></p>
  <p><label for="guests">Guests</label>
  <input id="guests" name="guests" type="number" min="1" max="8" required></p>
  <button>Book</button>
</form>
```

## Checks
- Every box has its own label => $$('form input').length === 3 && $$('form input').every((i) => i.labels.length > 0 && i.labels[0].textContent.trim() !== '')
- The name cannot be left empty => $('[name="name"]').required
- The email box rejects `hello` and accepts a real address => (() => { const e = $('[name="email"]'); const old = e.value; e.value = 'hello'; const no = !e.checkValidity(); e.value = 'mei@example.com'; const yes = e.checkValidity(); e.value = old; return no && yes && e.required; })()
- 0 guests and 12 guests are refused, 3 is fine => (() => { const g = $('[name="guests"]'); const old = g.value; const ok = (v) => { g.value = v; return g.checkValidity(); }; const r = g.type === 'number' && !ok('0') && !ok('12') && ok('3') && !ok(''); g.value = old; return r; })()
- There is still a button that submits => !!$('form button:not([type="button"]), form input[type="submit"]')

## Hint
Write `<label for="name">Your name</label>` before each input. Then add `required`, `type="email"`, and for guests `type="number"` with `min` and `max`.
