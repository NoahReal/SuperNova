---
id: js-events
title: Events and state in plain JavaScript
unit: js
visuals: cmap:Event ; addEventListener ; State ; render | links
builds_on: js-dom
sources: addEventListener, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener ;; Event bubbling, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling
---

## Why it matters

In this lesson: events, listeners, state, a render function and delegation.

Clicks, key presses and form submits are how a person tells your page what they want. Handle them well and you have an app. This lesson also shows the pattern that libraries such as React are built around.

## The basic idea

An **event** is the browser saying that something happened. You attach a **listener**, a function that runs when it does. Keep the facts your page is tracking, called **state**, in variables, and have one function that draws the page from them.

## How it works

The HTML is a button with id `add` and a span with id `count`.

```js
let guests = 1;
const count = document.querySelector("#count");
function render() {
  count.textContent = guests;
}
document.querySelector("#add").addEventListener("click", () => {
  guests = guests + 1;
  render();
});
render();
```

The first call to `render` at the bottom draws the starting state, before anyone has clicked. Every change follows the same two steps: update the state, then call `render`. The screen never holds information that your variables do not.

Common events are `click`, `input` for each keystroke in a field, and `submit` on a form. Use `input` to react while someone types, and read the field with `event.target.value`, which is always a string. The listener receives an event object. `event.target` is the element where it started.

A form reloads the page when submitted. To handle it yourself, call `event.preventDefault()` first.

To see what is happening, put `console.log(guests)` inside the listener and watch the console as you click.

Events **bubble**: after firing on an element, they travel up through its parents. So one listener on a list can handle clicks on all its buttons, including ones added later. This is called **delegation**. Use `event.target.closest("button")` to find which button was meant.

Example: A booking list has 30 rows, each with a Cancel button. Instead of 30 listeners, you put one on the `ul`. A click on row 17 bubbles up, your function finds the button, reads its `data-id` of 17 and removes that booking from the array.

## Watch out for

Pass the function, don't call it. `addEventListener("click", save())` runs `save` once, immediately, and nothing happens on click.

Listen for `submit` on the form rather than `click` on its button, so pressing Enter works too. And remember that state in a variable disappears on reload. Anything that must last goes to a server.

## Questions

Type: short
Q: Which method attaches a function to a click?
A: addEventListener
Choices: querySelector ; createElement ; preventDefault
Why: You give it the event name and the function to run.

Type: short
Q: What is state in a page?
A: The facts it is tracking, held in variables
Choices: The country the visitor is in ; The CSS file ; The list of HTML tags
Why: The render function draws the screen from these values.

Type: short
Q: After changing a state variable, what should you do?
A: Call render
Choices: Reload the page ; Add another listener ; Delete the element
Why: Changing a variable does not update the screen by itself.

Type: short
Q: A form submit reloads your page. Which call stops that?
A: event.preventDefault()
Choices: event.stop() ; return render() ; form.remove()
Why: preventDefault cancels the browser's built-in response to the event.

Type: short
Q: Why can one listener on a list handle clicks on every button in it?
A: Events bubble up to parents
Choices: Buttons share one id ; The list copies the listener to each button ; Clicks are sent to every element
Why: A click fires on the button and then travels up through its ancestors.

Type: short
Q: What is wrong with addEventListener("click", save())?
A: It runs save immediately instead of on click
Choices: click should be capitalised ; save cannot be a function ; It needs three arguments
Why: The brackets call the function, so its result is passed as the listener.

Type: short
Q: Your counter resets when the page reloads. Why?
A: Variables only live while the page is open
Choices: render was called twice ; The button has no class ; const was not used
Why: Reloading starts the script again from the top.
