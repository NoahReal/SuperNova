---
id: extra-depth-ii-5
title: Inference, blockchains, cookies and how screens draw images
unit: extra-depth-ii
visuals: photo:Cookie | links
builds_on: extra-depth-ii-4
photo_from: how-modern-tech-works/extra-depth-ii-5
sources: The Merge (Ethereum), Ethereum.org => https://ethereum.org/roadmap/merge/ ;; Run-length encoding, Wikipedia => https://en.wikipedia.org/wiki/Run-length_encoding ;; Refresh rate, Wikipedia => https://en.wikipedia.org/wiki/Refresh_rate ;; HTTP cookie, Wikipedia => https://en.wikipedia.org/wiki/HTTP_cookie
---

## Why it matters

In this lesson: inference, blockchains, cookies, compression, pixels, refresh rate and OLED.

These ideas look unrelated, but each is about a cost trade-off: compute every time or save work, store everything or squeeze it, draw faster or save battery. Seeing the trade-off is what turns a buzzword into understanding.

## The basic idea

**Inference** is using a trained AI model to make a prediction or write an answer. Training happens once and is enormously expensive; inference is cheap per request but happens billions of times, so for a popular chatbot the total cost of serving users can exceed the cost of training.

A **blockchain** is a shared ledger of linked, tamper-resistant records. To agree on new blocks, Bitcoin uses proof of work: computers race to solve a costly puzzle, which makes rewriting history require redoing all that work. Proof of stake instead asks validators to lock up coins they lose if they cheat.

**Cookies** are small pieces of data a site stores in your browser. Each cookie belongs to one domain, can have an expiry date, and is sent back with every request to that site, which is how a site remembers you between pages.

## How it works

**Compression** reduces file size by removing redundancy. Lossless methods rebuild the exact original; lossy methods drop detail people won't notice. A simple lossless method, run-length encoding, replaces repeats with a count: "AAAAABBB" becomes "5A3B", 8 characters down to 4.

A **pixel** is the smallest unit of a digital image. On a colour screen, each pixel is made of red, green and blue subpixels whose brightness mix to make any colour. **Refresh rate** is how many times per second a display redraws the picture, in hertz. In an **OLED** display each subpixel emits its own light, so black pixels are simply off: true black, high contrast and lower power use on dark screens.

Example: Two numbers show the trade-offs. Refresh rate first: at 60 Hz, each frame stays on screen for 1 ÷ 60 = 16.7 milliseconds; at 120 Hz, 8.3 ms; at 240 Hz, about 4.2 ms. Shorter frames make scrolling and fast games look smoother but use more power, which is why many phones drop their refresh rate when the image is still. Now blockchains: on September 15, 2022, Ethereum switched from proof of work to proof of stake in an upgrade called the Merge, and the official ethereum.org site says that cut its energy use by about 99.95%.

## Watch out for

Inference isn't "free" just because training is finished. Every chatbot reply runs the model on expensive GPUs and uses electricity. As AI is used more, inference, not training, becomes the main cost and energy draw.

## Questions

Type: short
Q: What is inference in AI?
A: Using a trained model to make predictions or answers
Choices: Collecting training data ; Adjusting weights by backpropagation ; Building a data centre
Why: Training builds the model once; inference runs it every time someone uses it.

Type: short
Q: Why can serving a popular chatbot cost more than training it?
A: Inference runs billions of times
Choices: Training is free ; Inference needs new data every time ; Servers must retrain after each question
Why: A small cost per request adds up across huge numbers of users.

Type: short
Q: How does proof of stake secure a blockchain?
A: Validators lock up coins they lose if they cheat
Choices: Computers race to solve costly puzzles ; A central bank approves each block ; Users vote by email
Why: Proof of work uses puzzles; proof of stake uses money at risk.

Type: short
Q: About how much did Ethereum's 2022 Merge cut its energy use?
A: About 99.95%
Also: 99.95% ; about 99.9%
Choices: About 10% ; About 50% ; About 75%
Why: Switching from proof of work to proof of stake removed the energy-hungry puzzle race.

Type: short
Q: Using run-length encoding, what does "AAAAABBB" become?
A: 5A3B
Choices: AB53 ; A5B3B ; 8AB
Why: Each run is replaced by its length and the character, 8 characters down to 4.

Type: short
Q: How long is each frame shown on a 120 Hz display?
A: About 8.3 milliseconds
Also: 8.3 ms ; 8.3
Choices: About 16.7 milliseconds ; About 4.2 milliseconds ; About 120 milliseconds
Why: 1 ÷ 120 seconds ≈ 0.0083 seconds.

Type: explain
Q: Why does an OLED phone use less power showing a dark-mode screen than a bright white one?
Model: Each OLED subpixel makes its own light, so a black pixel is simply switched off and uses almost no power. On a mostly dark screen, most pixels are off or dim, while a white screen lights every subpixel; an LCD's backlight, by contrast, stays on regardless of what's shown.
Why: Self-lit pixels make power use depend on the image itself.
