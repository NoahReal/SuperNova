---
id: js-dom
title: Changing the page
unit: js
visuals: cmap:DOM ; querySelector ; textContent ; createElement | links
builds_on: js-objects
sources: Document Object Model, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model ;; textContent, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent ;; Cross Site Scripting Prevention, OWASP => https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
---

## Why it matters

In this lesson: the DOM, selecting elements, changing them and doing it safely.

A page that only shows what was typed into the HTML file cannot list today's bookings. JavaScript can read and rewrite the page while someone is looking at it, and that is what turns a document into an app.

## The basic idea

The browser reads your HTML and builds a tree of objects called the **DOM**, the Document Object Model. Each element is an object in that tree. Change the object and the screen updates.

## How it works

Suppose the HTML holds `<h2 id="title"></h2>` and `<ul id="tours"></ul>`. Then:

```js
const title = document.querySelector("#title");
title.textContent = "Today's walks";
const list = document.querySelector("#tours");
for (const name of ["Waterfront", "Old Town"]) {
  const item = document.createElement("li");
  item.textContent = name;
  list.append(item);
}
```

The first two lines find the heading and change its words. The loop then builds one list item per tour name.

`querySelector` takes the same selectors as CSS and gives back the first match, or `null` if there is none. `querySelectorAll` gives back all of them. `textContent` sets the text inside an element.

To add something, make it with `createElement`, fill it, then attach it with `append`. To change an attribute, assign it, as in `link.href = "tours.html"` or `button.disabled = true`. `list.replaceChildren()` empties a list before you redraw it, and `element.classList.add("soldout")` switches on a style you wrote in CSS.

Put your `script` at the end of the body, or add `type="module"` or `defer`, so the elements exist before the code looks for them.

Example: The company has 2 tours today. The loop runs twice and the list gains two `li` elements. Tomorrow there are 7, and the same seven lines of code draw all of them. You describe how one item looks and let the data decide the rest.

## Watch out for

`innerHTML` reads a string as HTML. If that string contains anything a person typed, such as a guest's name, they can slip in code that runs in other visitors' browsers. This attack is called **cross-site scripting**.

```js
item.innerHTML = guestName;   // mistake: reads the name as HTML
item.textContent = guestName; // safe: shows it as plain text
```

Even data from your own database may have started as something a stranger typed. Use `textContent` for data. It treats every character as text, angle brackets included.

## Questions

Type: short
Q: What is the DOM?
A: The browser's tree of objects for the page
Choices: A database on the server ; The CSS file ; A kind of domain name
Why: The browser builds it from your HTML, and scripts change the page through it.

Type: short
Q: What does document.querySelector(".card") return when three elements match?
A: The first one
Choices: All three ; The last one ; The number 3
Why: querySelector stops at the first match; querySelectorAll returns every one.

Type: short
Q: Which property is safe for showing a name a visitor typed?
A: textContent
Choices: innerHTML ; outerHTML ; insertAdjacentHTML
Why: textContent never treats the value as markup.

Type: short
Q: Which pair adds a new list item to a list?
A: createElement and append
Choices: querySelector and remove ; textContent and alert ; classList and log
Why: You create the element first and then attach it to its parent.

Type: short
Q: querySelector returns null even though the element is in the HTML. What is a likely cause?
A: The script ran before the element existed
Choices: The element has a class ; textContent was used ; The list is empty
Why: Code at the top of the page runs before the browser has read the rest, unless deferred.

Type: short
Q: What is the attack called where typed text runs as code on your page?
A: Cross-site scripting
Choices: Phishing ; A brute force attack ; Denial of service
Why: It happens when untrusted text is treated as HTML or script.

Type: short
Q: You redraw a list and items appear twice. What is missing?
A: Emptying the list first
Choices: A second loop ; A CSS class ; A semicolon
Why: append adds to what is already there, so clear it with replaceChildren before redrawing.
