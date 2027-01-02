---
id: html-structure
title: The structure of a page
unit: pages
visuals: cmap:Element ; head ; body ; Attribute | links
builds_on:
sources: Basic HTML syntax, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax ;; Creating the content, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Creating_the_content
---

## Why it matters

In this lesson: elements, attributes, the head, the body and headings.

Every web page you have ever opened, from your bank to a video site, reaches your browser as HTML. Once you can read and write it, you can put a real page on your screen with nothing but a text editor.

## The basic idea

**HTML** describes what each piece of a page is: this is a heading, this is a paragraph, this is a list. It does not decide colours or layout, which is the job of CSS.

You describe a piece by wrapping it in an **element**. Most elements have an opening tag, some content and a closing tag, as in `<p>Tours run daily.</p>`. An **attribute** adds information inside the opening tag, as in `lang="en"`.

## How it works

Here is a complete page for a walking tour company. Save it as `index.html`, then open the file in your browser.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Harbour Lane Walks</title>
  </head>
  <body>
    <h1>Harbour Lane Walks</h1>
    <p>Two hours on foot with a local guide.</p>
  </body>
</html>
```

The first line, the doctype, tells the browser to follow modern rules. `html` wraps everything, and `lang="en"` says the page is in English, which helps screen readers pronounce it.

The `head` holds facts about the page that do not appear in it. `charset` lets accented letters show correctly, the viewport line makes the page fit a phone, and `title` names the browser tab. The `body` holds everything a visitor sees.

Elements go inside one another, and they must close in the reverse order they opened. Headings run from `h1` to `h6` and work like an outline. Lists use `ul` for bullets or `ol` for numbers, with one `li` per item.

Example: Harbour Lane offers three walks. You write one `ul`, and inside it three `li` elements: Waterfront, Old Town and Ghost Stories. Adding a fourth walk means adding one more `li`, and the browser draws the bullet for you.

A few elements, such as `meta` and `img`, hold no content, so they have no closing tag.

## Watch out for

A browser will not show an error for broken HTML. It guesses what you meant, and the guess can be wrong: forget to close an `h1` and the text after it may turn into a giant heading too. Indent nested elements so a missing tag is easy to spot.

Don't choose a heading for its size. Pick the level that fits the outline: one `h1` for the page, `h2` for its sections. You can set the size later with CSS.

## Questions

Type: short
Q: What does HTML describe?
A: What each piece of content is
Choices: The colours and spacing of the page ; The rules the server follows ; The way data is stored in tables
Why: HTML marks content as headings, paragraphs, lists and so on, while CSS handles the looks.

Type: short
Q: In <html lang="en">, what is lang="en"?
A: An attribute
Choices: A closing tag ; A heading ; The page title
Why: An attribute sits inside the opening tag and adds information about the element.

Type: short
Q: Which part of the page holds the title?
A: head
Choices: body ; h1 ; footer
Why: The head carries facts about the page, and the title there names the browser tab rather than appearing in the page.

Type: short
Q: A phone shows your page shrunk down and tiny. Which line is most likely missing?
A: The viewport meta tag
Choices: The charset meta tag ; The doctype ; The lang attribute
Why: The viewport line tells a phone to lay the page out at the width of its own screen.

Type: short
Q: You want a numbered list of meeting steps. Which element wraps the items?
A: ol
Choices: ul ; li ; h2
Why: ol is an ordered list, so the browser numbers each li inside it.

Type: short
Q: Which is correctly nested?
A: <p><strong>Free</strong></p>
Choices: <p><strong>Free</p></strong> ; <p><strong>Free</strong> ; <strong><p>Free</strong></p>
Why: Elements close in the reverse order they opened, so the inner one closes first.

Type: short
Q: You want a section title under the main page heading to look smaller. What should you do?
A: Use h2 and set its size with CSS
Choices: Use h6 because it is small ; Use a second h1 ; Use a p with capital letters
Why: Heading levels give the page its outline, and size is a styling choice.
