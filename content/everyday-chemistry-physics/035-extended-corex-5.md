---
id: extended-corex-5
title: Coulomb's law, electric fields, current, voltage, resistance and circuits
unit: extended-corex
visuals: photo:Coulomb | links
builds_on: extended-corex-4
photo_from: pre-course-physics/extended-core-5
sources: Coulomb's law, Wikipedia => https://en.wikipedia.org/wiki/Coulomb%27s_law ;; Electric field, Wikipedia => https://en.wikipedia.org/wiki/Electric_field ;; Series and parallel circuits, Wikipedia => https://en.wikipedia.org/wiki/Series_and_parallel_circuits ;; Electric power, Wikipedia => https://en.wikipedia.org/wiki/Electric_power
---

## Why it matters

In this lesson: Coulomb's law, electric fields, current, voltage, resistance, power, series circuits and parallel circuits.

Electricity runs nearly everything you own. Knowing how voltage, current and resistance relate lets you understand why a breaker trips, why string lights go dark together and how much a heater costs to run.

## The basic idea

**Coulomb's law**: the force between two charges is F = kq1q2 / r², with k about 8.99 x 10^9 N·m²/C². Like gravity, it falls with the square of the distance. Unlike gravity, it can repel as well as attract.

An **electric field** is the force per unit charge at a point. It describes how a charge would be pushed if you placed it there.

**Current** is the flow of charge, measured in amperes: 1 A is 1 coulomb per second. **Voltage** is energy per unit charge, in volts; it is the push that drives current. **Resistance**, in ohms, opposes current. Ohm's law links them: V = IR.

**Electrical power** is voltage times current, P = VI, in watts.

In a **series circuit**, there is one path, so the current is the same through every part and the voltages add up to the supply. In a **parallel circuit**, each branch connects across the supply, so every branch gets the same voltage and the currents add up.

## How it works

Resistances in series simply add: R = R1 + R2. In parallel, the reciprocals add: 1/R = 1/R1 + 1/R2, so the combined resistance is less than the smallest branch. Adding branches in parallel draws more total current, which is why plugging too many appliances into one circuit trips the breaker.

Example: A 12 V battery drives a 2 ohm and a 4 ohm resistor in series. Total resistance is 6 ohms, so I = 12 / 6 = 2 A everywhere. The 4 ohm resistor gets 2 x 4 = 8 V and the 2 ohm gets 4 V, adding to 12 V. The circuit uses P = 12 x 2 = 24 W. Put the same two in parallel: 1/R = 1/2 + 1/4, so R is about 1.33 ohms. The currents are 12 / 2 = 6 A and 12 / 4 = 3 A, totalling 9 A.

## Watch out for

Mixing up the series and parallel rules is the classic error. In series, current is shared equally and voltage is split. In parallel, voltage is shared equally and current is split. An electric field is also not itself a force; it is force per unit charge.

## Questions

Type: short
Q: If the distance between two charges triples, what happens to the force?
A: It becomes one ninth
Also: 1/9 ; one-ninth
Choices: One third ; Three times larger ; Nine times larger
Why: Coulomb's force falls with distance squared, and 3² = 9.

Type: short
Q: What does a current of 1 ampere mean?
A: 1 coulomb of charge passing per second
Also: one coulomb per second
Choices: 1 volt per ohm of power ; 1 joule per second ; 1 electron per second
Why: Current is the rate of charge flow.

Type: short
Q: A 6 ohm and a 3 ohm resistor are in series on 18 V. What current flows?
A: 2 A
Also: 2 ; 2 amps
Choices: 6 A ; 9 A ; 3 A
Why: Total R = 9 ohms, and I = 18 / 9 = 2 A.

Type: short
Q: What is the combined resistance of two 10 ohm resistors in parallel?
A: 5 ohms
Also: 5 ; 5 Ω
Choices: 20 ohms ; 10 ohms ; 100 ohms
Why: 1/R = 1/10 + 1/10 = 1/5, so R = 5 ohms.

Type: short
Q: In a parallel circuit, what is the same across every branch?
A: The voltage
Also: voltage
Choices: The current ; The resistance ; The power
Why: Each branch connects directly across the supply.

Type: short
Q: A 120 V heater draws 10 A. What is its power?
A: 1,200 W
Also: 1200 ; 1.2 kW
Choices: 12 W ; 130 W ; 12,000 W
Why: P = VI = 120 x 10 = 1,200 W.

Type: explain
Q: Why does plugging too many appliances into one household circuit trip the breaker?
Model: Household outlets are wired in parallel, so each appliance adds its own branch and draws its own current at the full voltage. The currents add up in the shared wire. When the total exceeds the breaker's rating, often 15 A, it trips to stop the wire from overheating.
Why: Parallel branches add current, not voltage.
