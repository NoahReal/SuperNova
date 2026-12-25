---
id: extra-depth-ii-6
title: Cameras, noise cancelling, wireless charging and chips, in depth
unit: extra-depth-ii
visuals: photo:Camera | links
builds_on: extra-depth-ii-5
photo_from: how-modern-tech-works/extra-depth-ii-6
sources: Active noise control, Wikipedia => https://en.wikipedia.org/wiki/Active_noise_control ;; Bayer filter, Wikipedia => https://en.wikipedia.org/wiki/Bayer_filter ;; Qi (standard), Wikipedia => https://en.wikipedia.org/wiki/Qi_(standard) ;; Doping (semiconductor), Wikipedia => https://en.wikipedia.org/wiki/Doping_(semiconductor)
---

## Why it matters

In this lesson: phone cameras, noise cancelling, wireless charging, Moore's law, semiconductors and chips.

Your phone and earbuds rely on physics tricks most people never notice: fooling your ears with opposite sound waves, charging through a magnetic field, and building colour photos from sensors that can't see colour. Under them all are chips whose progress is slowing.

## The basic idea

A **phone camera** sensor is a grid of millions of photosites that turn light into electrical charge. On their own they measure only brightness, not colour. A **Bayer filter**, a mosaic of tiny red, green and blue filters, sits over them, with twice as many green as red or blue because human eyes are most sensitive to green. Software then estimates the full colour at every pixel from its neighbours.

**Active noise cancelling** uses microphones to sample incoming sound and a speaker to play the same wave flipped upside down. Where a peak meets a trough, they cancel out, an effect called destructive interference.

**Wireless charging** uses magnetic induction. Alternating current in a coil in the charger creates a changing magnetic field, which drives a current in a matching coil in the phone. Most phones follow the Qi standard from the Wireless Power Consortium. Some energy is lost as heat, so it's less efficient than a cable, and coils must line up, which is why magnets are now used to snap phones into place.

## How it works

A **semiconductor** such as silicon conducts electricity only under certain conditions. Engineers control that by doping: adding a tiny amount of phosphorus gives extra electrons (n-type), and boron leaves gaps called holes (p-type). Where those regions meet, a small voltage on a gate can switch current on or off, which is a transistor.

**Moore's law** says transistor counts roughly double every two years, and for decades shrinking transistors made **chips** faster and cheaper. Today the most advanced chips are made mainly by TSMC in Taiwan, using machines from ASML, and each new generation costs more to develop than the last.

Example: Noise cancelling works best on low, steady sounds like a plane's engine drone and poorly on sharp, high sounds like voices. The reason is wavelength. Sound travels about 343 metres per second, so a 100 Hz hum has a wavelength of 343 ÷ 100 = 3.43 metres, while a 5,000 Hz sound has a wavelength of 343 ÷ 5,000 = about 7 centimetres. The earbud must line its anti-wave up with the noise. For a long, slow wave, a tiny timing error barely matters; for a short, fast one, the same error can turn cancelling into adding. That's why earbuds also rely on a snug seal to block high sounds physically.

## Watch out for

Noise cancelling doesn't create silence; it subtracts predictable sound. Sudden or high-pitched noises still get through, and that's by design, too: you can still hear someone call your name or a car horn.

## Questions

Type: short
Q: Why does a Bayer filter have twice as many green filters as red or blue?
A: Human eyes are most sensitive to green
Choices: Green filters are cheaper ; Green light carries more data ; Green filters block heat
Why: Matching the sensor to human vision gives sharper-looking photos.

Type: short
Q: How does active noise cancelling reduce sound?
A: It plays an inverted copy of the noise so the waves cancel
Choices: It blocks sound with thicker foam ; It turns the volume of everything down ; It filters noise out of the music file
Why: Peaks meeting troughs cancel each other, which is destructive interference.

Type: short
Q: What physical effect does wireless charging use?
A: Magnetic induction
Also: electromagnetic induction ; induction
Choices: Static electricity ; Infrared light ; Radio waves from cell towers
Why: A changing magnetic field from one coil drives current in a second coil.

Type: short
Q: Which element is added to silicon to make n-type material with extra electrons?
A: Phosphorus
Choices: Boron ; Carbon ; Oxygen
Why: Boron makes p-type material by leaving holes instead.

Type: short
Q: What is the wavelength of a 100 Hz sound if sound travels at 343 metres per second?
A: About 3.43 metres
Also: 3.43 m ; 3.43
Choices: About 34.3 metres ; About 34 centimetres ; About 3.4 centimetres
Why: Wavelength = speed ÷ frequency = 343 ÷ 100 = 3.43 metres.

Type: short
Q: Why is wireless charging less efficient than charging with a cable?
A: Some energy is lost as heat in the magnetic transfer
Choices: The battery stores less charge ; It uses a different voltage standard ; The phone's screen stays on
Why: Transferring energy across a gap between coils wastes more than a direct wire.

Type: explain
Q: Why do noise-cancelling earbuds handle a plane's engine drone better than nearby conversation?
Model: Engine drone is a steady, low-frequency sound with long wavelengths, so the earbuds can predict it and line up an inverted wave even with small timing errors. Speech is higher-pitched and keeps changing, with short wavelengths, so the same tiny delay throws the anti-wave out of step and cancellation fails.
Why: Cancellation depends on predicting the wave and matching its timing.
