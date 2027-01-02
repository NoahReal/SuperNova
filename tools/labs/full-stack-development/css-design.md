---
title: Give the page a theme
lang: html
goal: Define `--brand`, `--bg` and `--ink` on `:root`, use them for the heading, the button and the page, give body text a line height of 1.5, and add a dark version of the colours.
---

## Start
```
<style>
  body { font-family: system-ui; background: white; color: #222; }
  h1 { color: #1f5f63; }
  button { background: #1f5f63; color: white; border: 0; padding: 8px 16px; }
</style>

<h1>Harbour Lane Walks</h1>
<p>Two hours on foot with a local guide.</p>
<button>Book a tour</button>
```

## Solution
```
<style>
  :root { color-scheme: light dark; --bg: #ffffff; --ink: #1b2526; --brand: #1f5f63; }
  @media (prefers-color-scheme: dark) {
    :root { --bg: #10191a; --ink: #e8f0f0; --brand: #7fc6ca; }
  }
  body { font-family: system-ui; line-height: 1.5; background: var(--bg); color: var(--ink); }
  h1 { color: var(--brand); }
  button { background: var(--brand); color: var(--bg); border: 0; padding: 8px 16px; }
</style>

<h1>Harbour Lane Walks</h1>
<p>Two hours on foot with a local guide.</p>
<button>Book a tour</button>
```

## Checks
- `--brand`, `--bg` and `--ink` are defined on `:root` => ['--brand', '--bg', '--ink'].every((n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim() !== '')
- Changing `--brand` recolours the heading and the button => (() => { const r = document.documentElement.style; r.setProperty('--brand', 'rgb(1, 2, 3)'); const ok = css('h1', 'color') === 'rgb(1, 2, 3)' && css('button', 'background-color') === 'rgb(1, 2, 3)'; r.removeProperty('--brand'); return ok; })()
- The page uses `--bg` and `--ink` => (() => { const r = document.documentElement.style; r.setProperty('--bg', 'rgb(4, 5, 6)'); r.setProperty('--ink', 'rgb(7, 8, 9)'); const ok = css('body', 'background-color') === 'rgb(4, 5, 6)' && css('p', 'color') === 'rgb(7, 8, 9)'; r.removeProperty('--bg'); r.removeProperty('--ink'); return ok; })()
- Body text has a line height of 1.5 => Math.abs(parseFloat(css('p', 'line-height')) / parseFloat(css('p', 'font-size')) - 1.5) < 0.01
- There is a dark version of the colours => /light-dark\s*\(|prefers-color-scheme\s*:\s*dark/i.test(src)

## Hint
Start with `:root { --brand: #1f5f63; }` and write `color: var(--brand);`. For dark mode, set the same names again inside `@media (prefers-color-scheme: dark)`.
