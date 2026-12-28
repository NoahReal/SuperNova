---
id: extra-depth-ii-6
title: Phone cameras, noise cancelling, wireless charging and the chips behind them
unit: extra-depth-ii
visuals: photo:Camera | links
builds_on: extra-depth-ii-5
sources: Active noise control, Wikipedia => https://www.wikipedia.org/wiki/Noise_canceling ;; How do Active Noise Canceling Headphones Work?, Scientific American => https://www.scientificamerican.com/article/how-do-active-noise-canceling-headphones-work/ ;; Next-Generation Qi2 Wireless Charging Standard Embraces Apple's MagSafe for Universal Compatibility, MacRumors => https://macrumors.com/2023/01/03/qi2-wireless-charging-standard-gains-magsafe ;; 1965: "Moore's Law" Predicts the Future of Integrated Circuits, Computer History Museum => https://www.computerhistory.org/siliconengine/moores-law-predicts-the-future-of-integrated-circuits/
---

## Why it matters

In this lesson: phone cameras, noise cancelling, wireless charging, Moore's law, semiconductors and chips.

Your earbuds erase the roar of a bus, your phone charges by lying on a pad, and its camera beats the cameras of 20 years ago. All three tricks depend on physics most people never see, plus chips that keep getting denser. Knowing how they work tells you what they can and cannot do.

## The basic idea

A **phone camera** focuses light through a lens onto an image sensor: millions of tiny light-sensitive sites that turn light into electric charge. Each site sits under a red, green or blue filter, and software blends neighbours to get full colour. Because phone sensors are small, phones lean hard on software, merging several quick shots into one to cut noise.

**Active noise cancelling** uses microphones on the earbud to hear outside sound, then plays a matching sound wave that is flipped upside down (in anti-phase). Where a peak of the noise meets a trough of the new wave, they cancel. This is called destructive interference.

**Wireless charging** uses magnetic induction. Alternating current in a coil in the pad creates a changing magnetic field, which induces a current in a coil inside the phone. The Qi standard, from the Wireless Power Consortium, made pads work across brands; Qi2, announced in 2023, added magnets based on Apple's MagSafe to line the coils up.

**Semiconductors** like silicon can be switched between conducting and not conducting, which makes them perfect for transistors. A **chip** packs billions of transistors onto a sliver of silicon, and **Moore's law**, Gordon Moore's observation that transistor counts double about every two years, is why each generation is more capable.

## How it works

Noise cancelling has to produce its anti-noise at exactly the right moment, and that is much easier for slow, low-pitched waves.

Example: Sound travels at about 343 metres per second. A 100 Hz engine hum has a wavelength of 343 / 100 = 3.43 metres, and each wave lasts 1,000 / 100 = 10 milliseconds. A 5,000 Hz voice sound has a wavelength of only 343 / 5,000 = about 7 centimetres and lasts 0.2 milliseconds. A delay of 0.1 milliseconds barely matters for the hum, but for the 5,000 Hz sound it is half a wave, turning cancellation into reinforcement. That is why earbuds silence a plane's drone far better than chatter, and rely on a snug fit to block high sounds.

## Watch out for

Wireless charging is less efficient than a cable: some energy is lost as heat, more if the coils are misaligned. That heat also wears the battery, which is one reason Qi2 added magnetic alignment.

## Questions

Type: short
Q: What does a camera sensor turn light into?
A: Electric charge
Also: electrical signals ; electricity
Choices: Sound ; Heat ; Magnetism
Why: Each site collects charge in proportion to the light that hits it.

Type: short
Q: How do noise-cancelling earbuds cancel sound?
A: They play a flipped copy of the noise that cancels it
Also: anti-phase sound ; destructive interference
Choices: They block the ear with foam only ; They play white noise louder ; They lower the volume of all sound
Why: A peak meeting a trough adds up to silence.

Type: short
Q: Why is low-pitched noise easier to cancel than high-pitched noise?
A: Its long, slow waves make small timing errors matter less
Also: longer wavelengths ; slower waves
Choices: High sounds are louder ; Microphones cannot hear high sounds ; Low sounds travel faster
Why: A 0.1 ms delay is 1% of a 100 Hz wave but half of a 5,000 Hz wave.

Type: short
Q: What is the wavelength of a 100 Hz sound in air?
A: About 3.4 metres
Also: 3.43 m ; 3.4 m
Choices: About 34 centimetres ; About 34 metres ; About 3.4 millimetres
Why: 343 metres per second divided by 100 waves per second is 3.43 metres.

Type: short
Q: What physical effect makes wireless charging work?
A: Magnetic induction
Also: induction ; electromagnetic induction
Choices: Static electricity ; Infrared light ; Radio broadcasting
Why: A changing magnetic field from one coil induces a current in another.

Type: short
Q: What did Qi2 add to wireless charging?
A: Magnets to align the coils
Also: magnetic alignment ; MagSafe-style magnets
Choices: Charging through walls ; Solar charging ; Charging over Wi-Fi
Why: Better alignment means faster, cooler charging.

Type: short
Q: What makes silicon useful for transistors?
A: Its ability to conduct can be switched on and off
Also: it is a semiconductor ; controllable conductivity
Choices: It is magnetic ; It glows under current ; It is the best conductor
Why: A semiconductor sits between a conductor and an insulator, so it can act as a switch.

Type: explain
Q: Why do phones merge several quick photos into one, especially in dim light?
Model: A small phone sensor catches little light in each shot, so a single photo is grainy with random noise. Combining several shots averages out that random noise while keeping the real detail that appears in every frame, giving a cleaner picture than the sensor could manage alone.
Why: Software makes up for the light a small sensor cannot gather.
