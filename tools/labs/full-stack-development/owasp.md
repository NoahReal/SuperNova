---
title: Close a hole in a comment list
lang: html
goal: This page puts each visitor's name and comment in with `innerHTML`, so a comment can run as code. Fix `addComment(name, comment)` so both are always shown as plain text. Each comment stays one `li` in `#comments`, reading like `Ava: Great walk`.
---

## Start
```
<h2>Guest comments</h2>
<ul id="comments"></ul>

<script>
  function addComment(name, comment) {
    const list = document.querySelector("#comments");
    // unsafe: the visitor's text is read as HTML
    list.innerHTML += `<li>${name}: ${comment}</li>`;
  }

  addComment("Ava", "Great walk");
</script>
```

## Solution
```
<h2>Guest comments</h2>
<ul id="comments"></ul>

<script>
  function addComment(name, comment) {
    const list = document.querySelector("#comments");
    const li = document.createElement("li");
    li.textContent = `${name}: ${comment}`;
    list.append(li);
  }

  addComment("Ava", "Great walk");
</script>
```

## Checks
- A normal comment shows up as one `li` => $$('#comments li').length >= 1 && text('#comments li') === 'Ava: Great walk'
- A comment with tags in it is shown as text => (() => { addComment('Liam', '<b>loved it</b>'); const all = $$('#comments li'); return !$('#comments b') && all[all.length - 1].textContent === 'Liam: <b>loved it</b>'; })()
- A name with tags in it is shown as text => (() => { addComment('<i>Mei</i>', 'Nice'); const all = $$('#comments li'); return !$('#comments i') && all[all.length - 1].textContent === '<i>Mei</i>: Nice'; })()
- A comment that tries to run a script does nothing => (async () => { window.ran = false; const n = $$('#comments li').length; addComment('Eve', '<img src="x:" onerror="window.ran = true">'); await sleep(200); return window.ran === false && !$('#comments img') && $$('#comments li').length === n + 1; })()

## Hint
Make the element with `document.createElement("li")`, set its `textContent`, then `append` it to the list. Nothing from the visitor should go near `innerHTML`.
