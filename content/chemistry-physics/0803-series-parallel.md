---
id: series-parallel
title: Series and parallel circuits at home
unit: electricity
visuals: cmap:Series circuits ; Parallel circuits ; AC and DC ; Grounding ; Household wiring
builds_on: circuits
sources: Series and parallel circuits, Wikipedia => https://en.wikipedia.org/wiki/Series_and_parallel_circuits ;; Alternating current, Wikipedia => https://en.wikipedia.org/wiki/Alternating_current ;; Residual-current device, Wikipedia => https://en.wikipedia.org/wiki/Residual-current_device ;; Ground (electricity), Wikipedia => https://en.wikipedia.org/wiki/Ground_(electricity)
---

## Why it matters

In this lesson: series circuits, parallel circuits, household wiring and breakers, AC and DC, and grounding.

Why does one dead bulb sometimes kill a whole string of old Christmas lights, while unplugging the toaster does not turn off the fridge? Why does the breaker trip when the kettle and the toaster run together? The answer is how a circuit is wired, and it is built into every home.

## The basic idea

In a **series circuit**, components are connected one after another in a single loop. The same current flows through each one, and the supply voltage is shared between them. If one component breaks, the loop is open and everything stops. Fifty old-style mini lights in series on a 120 V outlet each get about 120 ÷ 50 = 2.4 V, and one burnt-out bulb can darken the string.

In a **parallel circuit**, each component has its own branch to the supply. Each gets the full voltage and works on its own: switching one off does not affect the others. Every branch you add draws more current from the supply, so the total current goes up.

## How it works

Homes are wired in parallel, so every outlet gets the full 120 V and appliances work independently. But the currents of everything running on one circuit add together, and the breaker for that circuit trips when the total passes its limit, often 15 A.

Batteries supply **direct current** (DC), which flows one way. The grid supplies **alternating current** (AC), which reverses direction 60 times a second in North America. AC is used because transformers can easily step its voltage up for transmission and down for homes. Your phone charger is a small transformer and rectifier: it steps 120 V AC down and turns it into about 5 to 20 V DC for the battery.

The third, round prong on a plug is the **ground**. It connects an appliance's metal case to the earth, so if a live wire comes loose and touches the case, current flows safely to ground and trips the breaker instead of flowing through you. Bathrooms and kitchens also have **GFCI** outlets, which cut the power within milliseconds if even a few thousandths of an amp leak away.

Example: Breakfast on a 15 A kitchen circuit at 120 V, which can safely deliver 120 × 15 = 1,800 W. A 1,500 W kettle draws 1,500 ÷ 120 = 12.5 A. A 900 W toaster draws 900 ÷ 120 = 7.5 A. Because they are in parallel, the currents add: 12.5 + 7.5 = 20 A, more than the 15 A limit, so the breaker trips. Plug the toaster into an outlet on a different circuit and both run fine.

## Watch out for

Adding appliances in parallel does not reduce the voltage each one gets; it increases the total current. That is exactly why overloading happens. And never replace a breaker or fuse with a bigger one to stop it tripping: the limit exists to protect the wires in the wall from overheating.

## Questions

Type: short
Q: In a series circuit, what happens if one bulb breaks?
A: All the bulbs go out
Also: the whole circuit stops
Choices: Only that bulb goes out ; The others get brighter ; Nothing changes
Why: There is only one path, so a break anywhere stops the current everywhere.

Type: short
Q: How are the outlets in a house wired?
A: In parallel
Also: parallel
Choices: In series ; In a single loop ; Each to its own battery
Why: Parallel wiring gives each outlet the full voltage and lets appliances work independently.

Type: short
Q: Fifty identical lights are wired in series across 120 V. What voltage does each get?
A: 2.4 V
Also: 2.4
Choices: 120 V ; 6,000 V ; 50 V
Why: In series the supply voltage is shared: 120 ÷ 50.

Type: short
Q: A 1,500 W kettle and a 900 W toaster run together on a 120 V circuit. What total current do they draw?
A: 20 A
Also: 20 ; 20 amps
Choices: 12.5 A ; 7.5 A ; 2,400 A
Why: 1,500 ÷ 120 = 12.5 A and 900 ÷ 120 = 7.5 A, and parallel currents add.

Type: short
Q: How often does North American household current reverse direction?
A: 60 times a second
Also: 60 hertz ; 60 Hz
Choices: 50 times a second ; Once a second ; It never reverses
Why: The grid uses alternating current at 60 Hz; much of Europe uses 50 Hz.

Type: short
Q: What is the round third prong on a plug for?
A: Grounding the metal case so stray current flows safely to earth
Also: ground ; earth
Choices: Carrying extra power ; Making the plug fit only one way ; Turning AC into DC
Why: A fault sends current to ground and trips the breaker instead of passing through you.

Type: explain
Q: Why does running a kettle and a toaster on the same kitchen circuit often trip the breaker?
Model: The outlets are wired in parallel, so each appliance draws its own current and the currents add up on the circuit's wires. A kettle and toaster together can draw about 20 A, more than a 15 A breaker allows, so it cuts the power to protect the wiring from overheating.
Why: In parallel, more appliances mean more total current, not less voltage.
