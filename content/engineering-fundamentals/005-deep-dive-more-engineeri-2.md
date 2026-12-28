---
id: deep-dive-more-engineeri-2
title: Transformers, I-beams and reinforced concrete
unit: deep-dive-more-engineeri
visuals: photo:Concrete | links
builds_on: deep-dive-more-engineeri-1
sources: Hydro-Québec's electricity transmission system, Wikipedia => https://en.wikipedia.org/wiki/Hydro-Qu%C3%A9bec%27s_electricity_transmission_system ;; I-beam, Wikipedia => https://en.wikipedia.org/wiki/I-beam ;; Concrete, Wikipedia => https://en.wikipedia.org/wiki/Concrete
---

## Why it matters

In this lesson: Transformers, Beam design, Concrete and steel, Material selection, Reliability and redundancy and Systems engineering.

Look around a city and you see the same few solutions everywhere: grey boxes on power poles, I-shaped steel, concrete with bars inside. Each exists because it solves a problem with less material or less waste. Knowing why lets you read a building or a power line at a glance.

## The basic idea

Efficient design puts material, or voltage, where it does the most good.

A **transformer** changes the voltage of alternating current. Two coils share an iron core, and the voltage changes with the number of turns: twice as many turns on the output coil gives twice the voltage and half the current.

A **beam** bends under load, so its top is squeezed and its bottom is stretched, while the middle does little of that work. An **I-beam** puts most of its steel in the top and bottom **flanges** and joins them with a thin **web**, which resists shear.

**Reinforced concrete** pairs concrete, strong in compression, with steel, strong in tension. The two expand by almost the same amount when they warm up, so they stay bonded.

**Material selection** is always a trade. Aluminum is about a third as dense as steel, but also about a third as stiff. For the same shape, an aluminum part is lighter and bends more.

## How it works

Depth matters more than width in a beam. For a rectangle, stiffness goes up with the cube of the depth. Lay a plank that measures 50 by 200 mm flat, then stand it on edge: it becomes (200 ÷ 50)², or 16 times, as stiff with the same wood.

Example: Quebec's 735-kilovolt lines. In the early 1960s, Hydro-Québec needed to bring power from dams on the Manicouagan and Outardes rivers over a distance of nearly 700 km. The usual top voltage was 300 to 400 kilovolts. It chose 735, a world first, and the first line went into service on November 29, 1965. The reason is simple arithmetic. Power is voltage times current, and heat lost in a wire is current squared times resistance. Send 10 megawatts at 10 kilovolts and the current is 1,000 amps. In a line with 10 ohms of resistance, the loss would be 10 megawatts, the entire load. Send it at 100 kilovolts and the current is 100 amps, so the loss falls to 0.1 megawatts. Ten times the voltage means a hundredth of the loss.

Whole networks need more than good parts. **Redundancy** adds spare lines so that one failure doesn't black out a city. **Systems engineering** manages requirements and the points where parts meet, because that is where many projects go wrong.

## Watch out for

A transformer needs a changing current. Connect it to a battery and, after a brief jolt, the steady current produces no output and the coil may overheat. That is one reason alternating current won the early contest for power grids. Modern direct-current lines exist, but they rely on electronic converters.

## Questions

Type: short
Q: A transformer has 100 turns on its input coil and 500 on its output coil. The input is 120 volts AC. What is the output?
A: 600 volts
Also: 600 V ; 600
Choices: 24 volts ; 120 volts ; 500 volts
Why: Voltage follows the turns ratio: 120 × 500 ÷ 100 = 600.

Type: short
Q: If a line carries the same power at ten times the voltage, what happens to the heat loss?
A: It falls to one hundredth
Also: 1/100 ; 100 times less
Choices: It falls to one tenth ; It stays the same ; It rises ten times
Why: The current is ten times smaller, and the loss depends on the current squared.

Type: short
Q: What job do the flanges of an I-beam do?
A: They resist the bending
Also: resist bending
Choices: They keep rain off the web ; They carry most of the shear ; They make the beam heavier
Why: Bending forces are largest at the top and bottom, which is where the flanges are. The web takes the shear.

Type: short
Q: Why do steel and concrete stay bonded as the temperature changes?
A: They expand by nearly the same amount
Choices: Concrete never changes size ; The steel melts into the concrete ; They are glued with epoxy
Why: If one grew much more than the other, the joint between them would crack.

Type: short
Q: Why does a transformer not work with a steady direct current?
A: It needs a changing magnetic field
Choices: Direct current has no voltage ; Its core would freeze ; Direct current flows only in air
Why: Only a changing field induces a voltage in the second coil.

Type: short
Q: A plank is turned from flat to standing on edge. What happens to its stiffness?
A: It increases a great deal
Also: increases
Choices: It drops by half ; It stays the same ; It depends only on the plank's colour
Why: Stiffness grows with the cube of the depth, so a deeper shape bends far less.

Type: explain
Q: Why did Hydro-Québec choose a voltage about twice as high as was usual in the 1960s?
Model: Its dams were nearly 700 km from the cities, so losses in the lines would have been large. For the same power, a higher voltage means less current, and heat loss depends on the current squared. Doubling the voltage cuts the loss to about a quarter.
Why: Over long distances, voltage is the cheapest way to save energy.
