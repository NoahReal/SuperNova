---
id: extra-depth-ii-3
title: Wireless, batteries, cloud and encryption, in depth
unit: extra-depth-ii
visuals: photo:Encryption | links
builds_on: extra-depth-ii-2
photo_from: how-modern-tech-works/extra-depth-ii-3
sources: About iPhone battery and performance, Apple Support => https://support.apple.com/en-us/101575 ;; End-to-end encryption, Wikipedia => https://en.wikipedia.org/wiki/End-to-end_encryption ;; Bluetooth Low Energy, Wikipedia => https://en.wikipedia.org/wiki/Bluetooth_Low_Energy ;; 5G NR, Wikipedia => https://en.wikipedia.org/wiki/5G_NR
---

## Why it matters

In this lesson: 5G, GPS, Bluetooth, touchscreens, batteries, the cloud and encryption.

Your phone juggles several radios, a chemical battery and remote servers every minute. This lesson explains the trade-offs inside each one: why 5G speeds vary so much, why your battery fades, and who can actually read your messages.

## The basic idea

**5G** uses three kinds of spectrum. Low bands travel far and through walls but add little speed. Mid bands, the main workhorse, balance range and capacity. High millimetre-wave bands deliver very fast speeds and low latency but only over short distances. So "5G" can mean anything from barely faster than 4G to many times faster.

**GPS** finds position by timing signals from at least four satellites; the fourth solves for the error in your phone's own clock. Phones also use Wi-Fi and cell towers to get a quick first fix. **Bluetooth Low Energy**, introduced in 2010, lets fitness bands and tags run for months on a coin battery by sending tiny bursts and sleeping in between. Capacitive **touchscreens** measure capacitance at every crossing of a grid of electrodes, which is how they track several fingers at once.

## How it works

**Lithium-ion batteries** lose capacity with use. Each charge cycle slightly degrades the electrodes and builds up a layer that traps lithium, and heat and keeping the battery at 100% speed this up.

**Cloud computing** means renting servers on demand over the internet. You can start a thousand servers in minutes and shut them off when done, paying only for what you use.

**Encryption** comes in two levels. With encryption in transit, your message is scrambled between you and the company's server, but the company holds the keys and can read it there. With **end-to-end encryption**, only the sender's and recipient's devices hold the keys, so even the service provider can't read the content. Signal and WhatsApp use end-to-end encryption by default for messages.

Example: Apple says an iPhone 14 battery is designed to keep 80% of its original capacity after 500 complete charge cycles, and iPhone 15 models after 1,000 cycles, both under ideal conditions. A complete cycle is using 100% of capacity, even if spread over several charges. If you use one full cycle a day, 500 cycles is 500 ÷ 365, about 1.4 years. A 4,000 mAh battery at 80% holds 4,000 × 0.8 = 3,200 mAh, so you'd lose about a fifth of your daily battery life. Avoiding heat and long stretches at full charge slows the decline.

## Watch out for

End-to-end encryption protects message content, not everything. The provider may still see who you talk to, when and how often, and if your phone is unlocked or backed up unencrypted, the messages can be read there. Encryption protects data in transit, not a compromised device.

## Questions

Type: short
Q: Which type of 5G spectrum gives the fastest speeds but the shortest range?
A: Millimetre-wave high bands
Also: millimetre wave ; high band
Choices: Low bands ; Mid bands ; The same bands as 3G
Why: Very high frequencies carry lots of data but fade fast and are blocked by walls.

Type: short
Q: Why does a GPS receiver need a fourth satellite?
A: To correct the error in its own clock
Choices: To find the time zone ; To measure altitude above sea level only ; To download the map
Why: Three satellites give position if the clock were perfect; the fourth solves the clock error.

Type: short
Q: How does Bluetooth Low Energy save power?
A: It sends tiny bursts and sleeps in between
Choices: It uses fibre-optic cable ; It only works in daylight ; It runs at a higher frequency
Why: Short bursts let small devices run for months on a coin battery.

Type: short
Q: An iPhone 14 battery is designed to keep 80% after 500 cycles. At one cycle a day, about how long is that?
A: About 1.4 years
Also: 1.4 years
Choices: About 5 months ; About 3 years ; About 5 years
Why: 500 ÷ 365 ≈ 1.4 years.

Type: short
Q: What speeds up lithium-ion battery wear?
A: Heat and long periods at 100% charge
Choices: Cold weather and low brightness ; Using Bluetooth ; Charging slowly overnight at a cool temperature
Why: High temperature and high charge levels speed up the chemical reactions that degrade the battery.

Type: short
Q: With end-to-end encryption, who can read your message content?
A: Only the sender and recipient devices
Also: only you and the recipient
Choices: The service provider and the recipient ; Anyone on the same Wi-Fi ; The phone company
Why: Only the endpoints hold the keys, so the provider sees scrambled data.

Type: explain
Q: Why can a messaging company read messages that are encrypted in transit but not ones that are end-to-end encrypted?
Model: With encryption in transit, your message is decrypted at the company's server, which holds the keys, before being re-encrypted to the recipient. With end-to-end encryption the keys exist only on the two users' devices, so the server only ever handles scrambled data it cannot unlock.
Why: Who holds the keys decides who can read the data.
