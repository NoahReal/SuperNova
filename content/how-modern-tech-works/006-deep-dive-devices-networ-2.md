---
id: deep-dive-devices-networ-2
title: Screens, cameras, compression, cookies, search and recommendations
unit: deep-dive-devices-networ
visuals: photo:Pixel | links
builds_on: deep-dive-devices-networ-1
sources: Netflix-recommended internet speeds, Netflix Help Center => https://help.netflix.com/en/node/306 ;; How OLEDs Work, HowStuffWorks => https://electronics.howstuffworks.com/oled.htm/printable ;; OLEDs and LEPs, Explain That Stuff => https://www.explainthatstuff.com/how-oleds-and-leps-work.html
---

## Why it matters

In this lesson: pixels and displays, camera sensors, digital vs analogue, compression, cookies, search engines and recommendation algorithms.

Most of what you see online passes through these seven ideas: a screen lights up pixels, a sensor captured the photo, software squeezed the video, a cookie remembered your login, and an algorithm chose what to show you next. Knowing how they work helps you judge a phone's specs and understand why your feed looks the way it does.

## The basic idea

A screen is a grid of **pixels**, each made of red, green and blue parts. An **LCD** shines a backlight through liquid crystals that block more or less light. An **OLED** has no backlight: each pixel glows on its own and switches fully off for true black, which also saves power on dark images.

A **camera sensor** is a grid of light-sensitive sites that turn light into an electrical charge. Bigger sensors, with bigger sites, catch more light, so photos taken in dim rooms have less grainy noise.

**Analogue** signals vary smoothly, like the groove of a vinyl record. **Digital** signals are measured into numbers at fixed steps. Numbers can be copied perfectly, checked for errors and compressed.

**Compression** shrinks files. Lossless compression (ZIP, PNG) rebuilds the original exactly. Lossy compression (JPEG, MP3, streaming video) throws away detail people barely notice.

## How it works

A **cookie** is a small piece of text a website asks your browser to store and send back on later visits, which is how a site keeps you logged in or remembers your cart. Third-party cookies, set by advertisers on many sites, can track you across the web.

A **search engine** sends crawlers to fetch pages, builds an index of the words on them (like the index at the back of a book), and ranks matching pages by relevance and by how many trusted pages link to them. **Recommendation algorithms** predict what you will like from what you and people with similar habits watched, clicked or skipped.

Example: Streaming a 1080p movie. Uncompressed, each frame has 1,920 x 1,080 pixels at 24 bits of colour, and there are 30 frames a second: 1,920 x 1,080 x 24 x 30 = about 1.49 billion bits per second. Netflix recommends just 5 megabits per second for 1080p. So compression makes the stream about 1,490 / 5, or roughly 300 times smaller. It works because most of each frame is the same as the last, so the encoder sends mainly what changed.

## Watch out for

Cookies are not programs and cannot run code or carry viruses. The privacy issue is tracking: who sets the cookie and what they learn from it. Clearing cookies logs you out of sites, and blocking third-party cookies is what cuts cross-site tracking.

## Questions

Type: short
Q: Why can an OLED screen show a truer black than an LCD?
A: Its pixels make their own light and can switch fully off
Also: no backlight ; pixels turn off
Choices: It uses a brighter backlight ; Its liquid crystals are thicker ; It has more pixels
Why: An LCD's backlight always leaks a little light through; an OLED pixel just goes dark.

Type: short
Q: Why do bigger camera sensors take better photos in dim light?
A: They gather more light, which means less noise
Also: more light per pixel ; less noise
Choices: They have more megapixels ; They use a flash automatically ; They zoom further
Why: More light reaching each site gives a stronger signal compared with random noise.

Type: short
Q: Which kind of compression rebuilds the original file exactly?
A: Lossless
Also: lossless compression
Choices: Lossy ; JPEG ; MP3
Why: ZIP and PNG are lossless; JPEG and MP3 throw some detail away.

Type: short
Q: What does Netflix recommend for streaming in 4K Ultra HD?
A: 15 megabits per second or higher
Also: 15 Mbps
Choices: 5 megabits per second ; 1 megabit per second ; 100 megabits per second
Why: Netflix lists 3 Mbps for HD, 5 for full HD and 15 for 4K.

Type: short
Q: How many times smaller does compression make a 1080p stream at 5 megabits per second?
A: About 300 times
Also: 300 ; roughly 300
Choices: About 3 times ; About 30 times ; About 3,000 times
Why: About 1,490 megabits per second raw divided by 5 is about 300.

Type: short
Q: What is a web cookie?
A: A small piece of text a site stores in your browser
Also: a small file a site stores to remember you
Choices: A program that runs on your computer ; A type of virus ; A copy of the whole website
Why: The browser sends it back on each visit so the site recognizes you.

Type: short
Q: What does a search engine build so it can answer queries quickly?
A: An index of the words on crawled pages
Also: an index ; a search index
Choices: A copy of every user's history ; A list of domain names only ; A live connection to every website
Why: Looking up words in a prebuilt index is far faster than reading the web at query time.

Type: explain
Q: Why does a streaming video of a talk show compress far better than one of falling confetti?
Model: Video compression mostly sends what changes between frames. In a talk show the background and people barely move, so little new data is needed each frame, while confetti changes almost every pixel every frame and forces the encoder to send much more.
Why: Compression depends on repetition; the less repeats, the bigger the file.
