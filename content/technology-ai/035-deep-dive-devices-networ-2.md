---
id: deep-dive-devices-networ-2
title: Screens, cameras, compression and how the web finds things
unit: deep-dive-devices-networ
visuals: photo:Pixel | links
builds_on: deep-dive-devices-networ-1
photo_from: how-modern-tech-works/deep-dive-devices-networ-2
sources: OLED, Wikipedia => https://en.wikipedia.org/wiki/OLED ;; Data compression, Wikipedia => https://en.wikipedia.org/wiki/Data_compression ;; Compact Disc Digital Audio, Wikipedia => https://en.wikipedia.org/wiki/Compact_Disc_Digital_Audio ;; Search engine, Wikipedia => https://en.wikipedia.org/wiki/Search_engine
---

## Why it matters

In this lesson: pixels and displays, camera sensors, digital versus analogue, compression, cookies, search engines and recommendation algorithms.

You spend hours a day looking at a screen, streaming video and searching. These ideas explain why some screens look better, why a 4K stream fits through your internet connection at all, and how the web decides what to show you.

## The basic idea

**Displays**: an LCD uses a backlight that shines through liquid crystals, which block or pass light at each pixel. In an **OLED** screen, every pixel makes its own light and can switch fully off, giving true blacks and high contrast. The trade-off is burn-in: a static image, like a logo, shown for hundreds of hours can leave a faint ghost.

**Camera sensors**: a bigger sensor gathers more light per pixel, which means less grainy "noise" in dim scenes. Phones can't fit big sensors, so they use computational photography, combining several quick shots into one cleaner image.

**Digital versus analogue**: an analogue signal varies smoothly, like a vinyl groove; a digital one is a series of numbers. Digital copies don't degrade and resist noise, but sampling captures only snapshots. CD audio takes 44,100 samples per second, enough to cover the range of human hearing.

## How it works

**Compression** shrinks files so they send faster. Lossless formats, like ZIP, rebuild every bit exactly. Lossy formats, like JPEG and streaming video, throw away detail people barely notice; squeeze too hard and you see blocky artefacts.

**Cookies** are small files a site stores in your browser to keep you logged in and remember your cart. Third-party cookies, set by advertisers, can track you across sites.

**Search engines** work in three stages: they crawl the web by following links, index the words on each page, then rank results using hundreds of signals such as links, relevance and freshness. Because ranking brings traffic and money, people constantly try to game it. **Recommendation algorithms** predict what you'll like from your behaviour and similar users; more data improves them, but they can trap you in a filter bubble.

Example: Raw video is enormous. One 1080p frame is 1,920 × 1,080 pixels, and each pixel needs 3 bytes for red, green and blue: about 6.2 million bytes. At 30 frames per second, that's about 187 MB per second, or roughly 1,500 megabits per second. Netflix recommends about 5 megabits per second for HD streaming. Divide: 1,500 ÷ 5 = 300. Modern video compression makes the stream about 300 times smaller, mostly by sending only what changes between frames.

## Watch out for

Megapixels aren't the same as image quality. A phone with 200 megapixels on a tiny sensor can take noisier photos in dim light than a camera with 24 megapixels on a large sensor, because each tiny pixel catches less light.

## Questions

Type: short
Q: Why can an OLED screen show deeper blacks than an LCD?
A: Each pixel makes its own light and can switch fully off
Choices: It uses a brighter backlight ; It has more pixels ; Its glass is darker
Why: An LCD's backlight always leaks a little light through "black" pixels.

Type: short
Q: Why do bigger camera sensors give cleaner photos in dim light?
A: They gather more light per pixel, lowering noise
Choices: They store more photos ; They zoom further ; They use less battery
Why: More light per pixel means a stronger signal compared with random noise.

Type: short
Q: How many samples per second does CD audio take?
A: 44,100
Also: 44100 ; 44.1 kHz
Choices: 1,000 ; 8,000 ; 1,000,000
Why: That rate captures sounds up to the limit of human hearing.

Type: short
Q: Which kind of compression rebuilds the original file exactly?
A: Lossless
Also: lossless compression
Choices: Lossy ; JPEG ; Streaming
Why: ZIP files are lossless; JPEG and video streams discard some detail.

Type: short
Q: What are the three main stages of a search engine?
A: Crawling, indexing and ranking
Choices: Encrypting, sending and decrypting ; Recording, editing and posting ; Hashing, salting and storing
Why: It follows links to find pages, records their words, then orders results.

Type: short
Q: Raw 1080p video is about 1,500 megabits per second and Netflix HD uses about 5. How much smaller is the stream?
A: About 300 times
Also: 300
Choices: About 3 times ; About 30 times ; About 3,000 times
Why: 1,500 ÷ 5 = 300.

Type: explain
Q: Why can a streaming service shrink video so much without it looking terrible?
Model: Most of a video frame is the same as the one before, so compression sends only what changes instead of every pixel every time. Lossy compression also drops fine detail and colour information that human eyes barely notice, though pushing it too far causes blocky artefacts.
Why: Compression works by removing repetition and what our senses ignore.
