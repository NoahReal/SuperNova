---
id: under-the-hood-1
title: Under the hood of your phone
unit: under-the-hood
visuals: photo:Global Positioning System | links
photo_from: how-modern-tech-works/under-the-hood-1
sources: Error analysis for the Global Positioning System, Wikipedia => https://en.wikipedia.org/wiki/Error_analysis_for_the_Global_Positioning_System ;; Samsung Galaxy Note 7, Wikipedia => https://en.wikipedia.org/wiki/Samsung_Galaxy_Note_7 ;; Touchscreen, Wikipedia => https://en.wikipedia.org/wiki/Touchscreen ;; Semiconductor, Wikipedia => https://en.wikipedia.org/wiki/Semiconductor
---

## Why it matters

In this lesson: internet packet switching, GPS, lithium-ion batteries, touchscreens and semiconductors.

Your phone does five remarkable things at once: it sends data across the world, knows where it is to within a few metres, runs all day on a thin battery, responds to a fingertip and thinks with billions of switches. Each relies on physics you can understand.

## The basic idea

**Packet switching**: your data is split into packets, each stamped with a destination address. Routers forward them along independent routes and the receiver reassembles them. When too many packets arrive at a busy router, they queue up or get dropped, which shows up as lag or a frozen video call.

**GPS**: your phone measures how long signals take to arrive from at least four satellites, converts those times into distances and calculates where the distances meet. This works only because the satellites carry atomic clocks precise to billionths of a second. Tall buildings, which reflect signals, and deliberate jamming can throw the position off.

**Lithium-ion battery**: during charging, lithium ions move from the cathode through a liquid electrolyte into the anode; during use they flow back, and electrons travel through your phone's circuits to match. Energy is stored in the chemical difference between the two electrodes.

## How it works

**Touchscreens**: a capacitive screen has a fine grid of transparent electrodes. Your finger conducts electricity, so touching the glass changes the capacitance at that point, and sensors locate the change. That's why ordinary gloves don't work and water droplets cause phantom taps.

**Semiconductors**: silicon is a semiconductor, a material whose ability to carry current can be switched on and off. Chips use it to make transistors, billions of them, forming both logic and memory. Making them smaller is now hitting physical limits and soaring factory costs.

Batteries have a dangerous failure mode called **thermal runaway**: if a cell is damaged or overheats, chemical reactions release more heat, which speeds up the reactions, until it catches fire. In 2016 Samsung recalled its Galaxy Note 7 after battery fires and then stopped making it entirely.

Example: GPS must even correct for Einstein's relativity. Because satellites orbit where gravity is weaker, their clocks run fast by about 45 microseconds a day; because they move fast, they run slow by about 7. The net effect is about 38 microseconds a day. Radio travels 300,000 km per second, so 0.000038 seconds × 300,000 km = about 11 km. Without correction, GPS positions would drift by roughly 11 km every day.

## Watch out for

GPS satellites don't know where you are. They only broadcast time signals; your phone does all the calculating. GPS itself works without mobile data or internet, though your map app may need a connection to download the map underneath.

## Questions

Type: short
Q: What happens when too many packets reach a busy router?
A: They queue up or get dropped, causing lag
Choices: They are deleted from the sender ; They are sent by satellite instead ; They merge into one big packet
Why: Congestion causes delay and lost packets, which TCP then resends.

Type: short
Q: How does a GPS receiver turn satellite signals into distances?
A: By measuring how long each signal took to arrive
Choices: By measuring how bright each signal is ; By asking a cell tower ; By reading a map stored on the satellite
Why: Travel time multiplied by the speed of light gives the distance.

Type: short
Q: During charging, where do lithium ions move?
A: From the cathode through the electrolyte into the anode
Choices: Out of the battery into the charger ; From the screen into the battery ; Around the outside wire
Why: On discharge they flow back, while electrons travel through your phone's circuits.

Type: short
Q: Why don't ordinary gloves work on a capacitive touchscreen?
A: The glove doesn't conduct electricity
Choices: The glove is too heavy ; The screen senses body heat ; The glove blocks light
Why: The screen detects a change in capacitance, which needs a conductive touch.

Type: short
Q: What is thermal runaway?
A: Overheating that speeds up reactions, which makes more heat, until fire
Choices: A battery draining fast in cold weather ; A charger switching off when full ; A phone's processor slowing to save power
Why: It's why damaged lithium-ion batteries can catch fire, as with the Galaxy Note 7.

Type: short
Q: GPS clocks drift about 38 microseconds a day. About how far off would positions get each day?
A: About 11 km
Also: 11 kilometres ; 11 km
Choices: About 11 metres ; About 110 km ; About 1 km
Why: 0.000038 seconds × 300,000 km per second ≈ 11.4 km.

Type: explain
Q: Why must GPS satellites carry extremely precise atomic clocks?
Model: GPS works out distance from the time a signal takes to travel, and radio covers 300 metres in a millionth of a second. Even tiny timing errors therefore become large position errors, so satellites need clocks accurate to billionths of a second, plus corrections for relativity.
Why: Precision in time is precision in distance when signals move at light speed.
