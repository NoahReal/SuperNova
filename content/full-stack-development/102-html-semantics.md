---
id: html-semantics
title: Landmarks, links, images and alt text
unit: pages
visuals: cmap:header ; nav ; main ; Alt text | links
builds_on: html-structure
sources: The main element, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/main ;; The img element, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img ;; Web Content Accessibility Guidelines 2.2, W3C => https://www.w3.org/TR/WCAG22/
---

## Why it matters

In this lesson: landmarks, links, images and alt text.

Some of your visitors do not see your page: they hear it read aloud, or move through it with a keyboard. Choosing the right elements makes a page work for them, and it also helps search engines understand it.

## The basic idea

Use the element that says what a thing **is**. A `div` is a box with no meaning. A `nav` is also a box, but the browser and screen readers know it holds navigation. This is called **semantic HTML**.

The big areas are called **landmarks**: `header`, `nav`, `main` and `footer`. A screen reader user can jump straight to any of them.

## How it works

Here is the body of a tour company's page:

```html
<header>
  <h1>Harbour Lane Walks</h1>
  <nav><a href="#tours">Tours</a> <a href="contact.html">Contact</a></nav>
</header>
<main>
  <section id="tours">
    <h2>Our tours</h2>
    <img src="lighthouse.jpg" alt="Guide Noor pointing up at the red lighthouse">
    <a href="book.html">Book the Waterfront tour</a>
  </section>
</main>
<footer>Meet at the ferry dock.</footer>
```

A link is an `a` element, and `href` says where it goes. It can be a full web address, another file beside this one, or `#` plus the `id` of a spot on the same page.

An image is `img`. `src` says which file to load, and `alt` is the text used when the picture cannot be seen. Use one `main` for the content that is the point of the page, and `section` to group a topic under its own heading.

Headings still matter inside landmarks, because screen reader users often move through a page heading by heading.

Things people click need the right element too. Use `a` to go somewhere and `button` to do something. Both work with the keyboard without any extra code.

Example: A visitor using a screen reader lands on Harbour Lane. She asks for a list of links and hears "Tours", "Contact" and "Book the Waterfront tour". Each makes sense alone. If all three said "click here", the list would be useless to her.

## Watch out for

Alt text should say what the picture is doing on the page, not "image" or a file name. For a purely decorative picture, write `alt=""` so screen readers skip it. Leaving `alt` out entirely is different: the reader may announce the file name instead.

Avoid building a button from a `div`. It looks fine with a mouse, but the keyboard cannot reach it.

## Questions

Type: short
Q: Which element is meant for the main content of a page?
A: main
Choices: header ; div ; footer
Why: main marks what the page is about, so people can jump past the repeated parts.

Type: short
Q: What is a div's meaning to a screen reader?
A: None, it is just a box
Choices: It is a navigation area ; It is a heading ; It is a button
Why: A div only groups things, so use a landmark or another meaningful element when one fits.

Type: short
Q: What does href="#tours" do?
A: Jumps to the element with id tours
Choices: Opens a file called tours ; Searches the web for tours ; Loads an image of tours
Why: The # points to an id on the current page.

Type: short
Q: What is the best alt text for a photo used to show your meeting point?
A: The green bench beside the ferry dock ticket office
Choices: image ; IMG_4021.jpg ; A nice picture
Why: Alt text should pass on what the reader needs from the picture, which here is how to find the spot.

Type: short
Q: What alt should a purely decorative swirl have?
A: An empty one, alt=""
Choices: No alt attribute at all ; alt="swirl decoration image" ; alt="ignore"
Why: An empty alt tells screen readers to skip the picture.

Type: short
Q: You need something that opens a booking panel on the same page. Which element?
A: button
Choices: a with no href ; div ; img
Why: A button is for actions, and the keyboard can reach and press it without extra code.

Type: short
Q: Which link text is most useful read on its own?
A: Book the Ghost Stories tour
Choices: Click here ; Read more ; This link
Why: People often browse a list of links, so each one should say where it leads.
