---
id: under-the-hood-1
title: Inside your phone: packets, GPS, batteries, touchscreens and chips
unit: under-the-hood
visuals: photo:Global Positioning System | links
sources: Space Segment, GPS.gov => https://www.gps.gov/systems/gps/space ;; Popular information: The Nobel Prize in Chemistry 2019, Nobel Prize => https://www.nobelprize.org/prizes/chemistry/2019/popular-information/See/ ;; Packet switching, Wikipedia => https://en.wikipedia.org/wiki/Packet_switching
---

## Why it matters

In this lesson: internet packet switching, GPS, the lithium-ion battery, touchscreens and semiconductors.

Your phone does five remarkable things before you finish your coffee: it sends data in pieces across the world, finds where you stand to within a few metres, runs all day on a slim battery, feels your finger through glass and does billions of calculations a second. Each one rests on a single clever idea.

## The basic idea

**Packets.** Data travels the internet in small numbered chunks called packets. Each finds its own route, and your phone reassembles them, asking again for any that went missing.

**GPS.** The US Global Positioning System uses a constellation of at least 24 working satellites orbiting about 20,200 km up, each circling Earth twice a day. Every satellite carries atomic clocks and broadcasts the time and its position. Your phone does not send anything back; it just listens.

**Lithium-ion batteries.** When you charge, lithium ions move through a liquid electrolyte from the positive side (cathode) into the negative side (anode), usually graphite. When you use the phone, they flow back and the electrons travel through the circuit to power it. John Goodenough, Stanley Whittingham and Akira Yoshino shared the 2019 Nobel Prize in Chemistry for developing this battery.

**Touchscreens.** Under the glass is a grid of transparent conductors holding a small electric field. Your finger conducts electricity, so it changes the field where it touches, and the chip works out the point from the grid. That is why a regular glove does not work.

**Semiconductors.** Silicon conducts electricity only under certain conditions, so engineers can use it to build transistors: switches with no moving parts. A modern phone chip holds billions of them.

## How it works

GPS turns time into distance. Your phone compares when each signal was sent with when it arrived, and since radio waves travel at the speed of light, that delay gives a distance. Three distances pin down a point; a fourth satellite lets the phone correct its own cheap clock.

Example: A GPS satellite directly overhead is about 20,200 km away. The signal needs 20,200 / 299,792 = about 0.067 seconds to arrive. Light covers about 300 metres in one microsecond, so a timing error of just one millionth of a second would put you 300 metres off. That is why the satellites carry atomic clocks, and why the phone needs that fourth satellite to fix its own timing.

## Watch out for

A battery does not "wear out" only from age. Each full charge cycle, and especially heat and long stretches at 100%, slowly damage the electrodes, so capacity drops. Keeping a phone cool matters more than the exact charging habit.

## Questions

Type: short
Q: What does your phone do with packets that go missing on the way?
A: Asks for them to be sent again
Also: requests them again ; retransmission
Choices: Ignores them for good ; Rebuilds them by guessing ; Switches to a satellite link
Why: Protocols like TCP number packets so missing ones can be spotted and resent.

Type: short
Q: How many working GPS satellites does the system need at minimum?
A: 24
Also: twenty-four ; at least 24
Choices: 4 ; 12 ; 100
Why: A constellation of 24 or more keeps at least four in view almost anywhere on Earth.

Type: short
Q: Why does a phone need a signal from a fourth GPS satellite?
A: To correct its own clock
Also: to fix timing errors ; clock correction
Choices: To find the altitude of the satellite ; To send its location back ; To boost the signal strength
Why: Three distances fix a point, but the phone's clock is not precise, so a fourth signal solves for the time error.

Type: short
Q: How far off would a one-microsecond timing error put a GPS position?
A: About 300 metres
Also: 300 m ; 300 metres
Choices: About 3 centimetres ; About 30 kilometres ; About 3 metres
Why: Light travels about 300 metres in a millionth of a second.

Type: short
Q: In a lithium-ion battery, what moves through the electrolyte when you charge it?
A: Lithium ions
Also: ions ; lithium
Choices: Electrons ; Water molecules ; Oxygen atoms
Why: Ions move inside the battery; the electrons travel the outside circuit.

Type: short
Q: Why does an ordinary glove not work on a phone screen?
A: The screen senses electrical changes from a conductive finger
Also: capacitive screens need a conductor ; the glove doesn't conduct
Choices: The screen measures heat ; The screen measures pressure only ; The glove is too thick to see
Why: A capacitive touchscreen detects how a conductor changes its electric field.

Type: short
Q: Which element are most computer chips made from?
A: Silicon
Also: Si
Choices: Copper ; Lithium ; Carbon
Why: Silicon is a semiconductor, so its conductivity can be controlled to make transistors.
