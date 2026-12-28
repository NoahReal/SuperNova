---
id: extra-depth-ii-5
title: AI inference, blockchain, cookies, compression and how screens draw pictures
unit: extra-depth-ii
visuals: photo:Cookie | links
builds_on: extra-depth-ii-4
sources: What does 120Hz mean? Mobile phone screen refresh rates explained, What Hi-Fi? => https://www.whathifi.com/advice/what-does-120hz-mean-mobile-phone-screen-refresh-rates-explained ;; How OLEDs Work, HowStuffWorks => https://electronics.howstuffworks.com/oled.htm/printable ;; Energy and AI: Executive summary, International Energy Agency => https://www.iea.org/reports/energy-and-ai/executive-summary
---

## Why it matters

In this lesson: inference, blockchain, cookies, data compression, pixels, refresh rate and OLED.

These terms turn up in phone ads, privacy pop-ups and AI news. A "120 Hz OLED" screen, a cookie banner and a chatbot answering you all rest on simple ideas, and knowing them helps you judge what is worth paying for or agreeing to.

## The basic idea

**Inference** is the working phase of an AI model. Training adjusts the model's weights using huge amounts of data, often for weeks; inference uses the finished, frozen weights to answer a new question in seconds. Every chatbot reply is inference, and because huge numbers of requests arrive every day, inference adds up to a lot of electricity.

A **blockchain** is a shared ledger of records grouped into blocks, each holding a hash of the one before. Tampering with an old record breaks the chain, which every copy-holder can spot.

A **cookie** is a small piece of text a site stores in your browser so it can recognize you on your next visit, keeping you logged in or holding your shopping cart.

**Data compression** shrinks files by removing redundancy. Lossless methods (ZIP, PNG) rebuild the exact original; lossy ones (JPEG, MP3, streaming video) drop detail you are unlikely to notice.

## How it works

A screen is a grid of **pixels**, each with red, green and blue parts that mix to make any colour. In an **OLED** screen, each pixel is made of organic material that glows when current passes through it, so black pixels simply switch off. An LCD instead shines a constant backlight through liquid crystals.

The **refresh rate** is how many times per second the screen redraws the picture, measured in hertz (Hz). Higher rates make scrolling and games look smoother but use more power, so many phones lower the rate when the image is still.

Example: A 1080p screen has 1,920 x 1,080 = 2,073,600 pixels. At 60 Hz it gets a new frame every 1,000 / 60 = 16.7 milliseconds; at 120 Hz, every 8.3 milliseconds. At 120 Hz the phone must update 2,073,600 x 120 = about 249 million pixels every second, twice the work of 60 Hz, which is why high refresh rates drain the battery faster.

## Watch out for

A high refresh rate only helps if the content keeps up. A movie filmed at 24 frames per second does not gain new frames on a 120 Hz screen, and a game running at 50 frames per second will not look like 120. Match the setting to what you watch.

## Questions

Type: short
Q: What is inference in AI?
A: Using a trained model to produce answers
Also: running a trained model ; making predictions with a trained model
Choices: Collecting training data ; Adjusting the model's weights ; Building the chips
Why: Training sets the weights once; inference uses them every time someone asks.

Type: short
Q: What makes tampering with an old blockchain record easy to spot?
A: Each block holds a hash of the one before
Also: the hash links ; linked hashes
Choices: Each block is password protected ; Records are stored on one secure server ; Blocks are printed on paper
Why: Changing a record changes its hash and breaks every later link.

Type: short
Q: What is the main job of a website cookie?
A: To let the site recognize your browser on later visits
Also: remember you ; keep you logged in
Choices: To speed up your internet connection ; To scan for viruses ; To compress images
Why: The browser sends the cookie back so the site knows it is you.

Type: short
Q: Which file type uses lossless compression?
A: PNG
Also: ZIP ; PNG image
Choices: JPEG ; MP3 ; Streaming video
Why: PNG keeps every pixel exactly; JPEG discards fine detail.

Type: short
Q: Why can an OLED pixel show true black?
A: It can switch off completely
Also: it makes its own light ; no backlight
Choices: It has a darker backlight ; It uses black ink ; It reflects room light away
Why: Each OLED pixel is its own light source, so off means no light at all.

Type: short
Q: How often does a 120 Hz screen draw a new frame?
A: About every 8.3 milliseconds
Also: 8.3 ms ; every 8.3 milliseconds
Choices: Every 16.7 milliseconds ; Every 120 milliseconds ; Every second
Why: 1,000 milliseconds divided by 120 is about 8.3.

Type: short
Q: How many pixels does a 1080p screen have?
A: About 2.07 million
Also: 2,073,600 ; about 2 million
Choices: About 1,080 ; About 200,000 ; About 8.3 million
Why: 1,920 times 1,080 is 2,073,600; 8.3 million is a 4K screen.

Type: explain
Q: Why does a phone often lower its refresh rate when you are reading a still page?
Model: Every redraw costs power, and when nothing on screen is moving, redrawing 120 times a second shows the same image over and over. Dropping the rate saves battery without any visible change, then the phone raises it again as soon as you scroll.
Why: Smoothness only matters when the picture changes.
