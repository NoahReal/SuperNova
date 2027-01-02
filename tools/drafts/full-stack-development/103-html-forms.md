---
id: html-forms
title: Forms and built-in checks
unit: pages
visuals: cmap:label ; input ; required ; Server check | links
builds_on: html-semantics
sources: Client-side form validation, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation ;; Constraint validation, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation ;; The input element, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input
---

## Why it matters

In this lesson: labels, input types, the name attribute and built-in validation.

Forms are how visitors talk to your site: they sign in, search, pay and book. A clear form gets filled in, and HTML can catch many mistakes before you write any JavaScript.

## The basic idea

A **form** is a group of fields that get sent together. Each field has three jobs covered by three things: a **label** tells the person what to type, a **type** tells the browser what kind of answer to expect, and a **name** tells the server what the answer is called.

## How it works

Here is a booking form for a walking tour:

```html
<form action="/bookings" method="post">
  <label for="name">Your name</label>
  <input id="name" name="name" autocomplete="name" required>
  <label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="email" required>
  <label for="guests">Guests</label>
  <input id="guests" name="guests" type="number" min="1" max="8" required>
  <button>Book</button>
</form>
```

The label's `for` matches the input's `id`, which joins them: clicking the words puts the cursor in the box, and a screen reader reads the label aloud.

`type="email"` asks a phone to show a keyboard with `@`, and rejects text that is not shaped like an address. `required` blocks an empty field. `min` and `max` set the allowed range. Other useful types are `date`, `tel`, `password`, `checkbox` and `radio`.

`action` is the address the data goes to, and `method="post"` puts it in the body of the request, not in the web address. A `button` inside a form submits it unless you say `type="button"`. The `autocomplete` values let the browser fill in details it already knows, which saves typing on a phone.

Example: A guest types 12 into Guests and presses Book. The limit is 8, so the browser stops the submit and shows a message beside the field. She changes it to 3, and the form sends `name`, `email` and `guests=3`.

## Watch out for

Built-in checks help honest people; they protect nothing. Anyone can edit your page in their browser, or send a request without using it at all. The server must check every value again, and that includes the price: never trust a total the browser sends you.

Don't use `placeholder` as the label. It vanishes as soon as someone types, and they can no longer tell what the box was for. Also remember that a field without a `name` is not sent.

## Questions

Type: short
Q: What joins a label to its input?
A: The label's for matches the input's id
Choices: The label's name matches the input's type ; Putting them on the same line ; The input's placeholder
Why: Matching for and id links the two, so screen readers announce the label and clicking it focuses the field.

Type: short
Q: Which attribute decides what a value is called when the form is sent?
A: name
Choices: id ; for ; type
Why: The server receives name and value pairs, and a field with no name is left out.

Type: short
Q: Which input type suits a guest's email address?
A: email
Choices: text ; url ; search
Why: The email type gives a suitable phone keyboard and checks the shape of the address.

Type: short
Q: A guest can choose 1 to 8 places. Which attributes set that range?
A: min and max
Choices: minlength and maxlength ; size and step ; required and pattern
Why: min and max limit a number's value, while minlength and maxlength count characters.

Type: short
Q: Why use method="post" for a booking?
A: The details go in the request body, not in the web address
Choices: It encrypts the data by itself ; It skips the server ; It checks the values for you
Why: Values in a web address end up in history and logs; encryption comes from HTTPS, not from post.

Type: short
Q: Your form limits guests to 8. What must the server do?
A: Check the limit again
Choices: Trust the form ; Remove the max attribute ; Hide the button
Why: Anyone can bypass checks that run in their own browser.

Type: short
Q: Why is placeholder a poor replacement for a label?
A: It disappears once the person types
Choices: It is sent to the server ; It only works on phones ; It makes the field required
Why: People need to see what a field is for while and after they fill it in.
