---
id: extended-core-5
title: Charge, electric fields and simple circuits
unit: extended-core
visuals: photo:Coulomb | links
builds_on: extended-core-4
sources: Coulomb's law, Wikipedia => https://en.wikipedia.org/wiki/Coulomb%27s_law ;; Electric field, Wikipedia => https://en.wikipedia.org/wiki/Electric_field ;; Ohm's law, Wikipedia => https://en.wikipedia.org/wiki/Ohm%27s_law ;; Series and parallel circuits, Wikipedia => https://en.wikipedia.org/wiki/Series_and_parallel_circuits
---

## Why it matters

In this lesson: Coulomb's law, electric field, current, voltage and resistance, electrical power, and series vs parallel circuits.

Every phone charger, light switch and electric car runs on these ideas. Knowing them tells you why one burnt-out bulb can kill a whole string of old holiday lights, and why plugging a heater and a kettle into one outlet can trip the breaker.

## The basic idea

Electric charge comes in two kinds, positive and negative, measured in coulombs (C). Like charges repel and unlike charges attract. **Coulomb's law**, published by Charles-Augustin de Coulomb in 1785, gives the force: F = kq₁q₂/r², where k is about 9 × 10⁹ N·m²/C². Like gravity, it is an inverse square law, but far stronger.

An **electric field** describes the force a charge would feel at each point: E = F/q, in newtons per coulomb (the same as volts per metre). Field lines point away from positive charges and toward negative ones.

In a circuit, **voltage** (V) is the energy given to each coulomb of charge, **current** (I) is the charge flowing per second in amperes, and **resistance** (R) in ohms limits the current. Ohm's law ties them together: V = IR. **Electrical power** is P = VI, in watts.

In a **series circuit** the parts are in one loop, so the same current passes through each, and resistances add: R = R₁ + R₂. In a **parallel circuit** each part has its own branch across the same voltage, and 1/R = 1/R₁ + 1/R₂, so the total resistance is less than the smallest branch.

## How it works

Example: Take a 12 V battery and two 6 Ω bulbs. In series, R = 6 + 6 = 12 Ω, so I = 12 ÷ 12 = 1 A. Each bulb gets 6 V and uses 6 × 1 = 6 W. In parallel, 1/R = 1/6 + 1/6, so R = 3 Ω and the battery supplies 12 ÷ 3 = 4 A. Each bulb now has the full 12 V and 2 A, using 24 W, four times as bright in power terms. The battery drains four times faster too.

Your house is wired in parallel, so every outlet gets the same 120 V and one device switching off doesn't affect the others. But each extra device adds current to the shared wire. A 1,500 W heater draws 12.5 A and a 1,500 W kettle another 12.5 A; together that's 25 A, more than a typical 15 A household circuit is built for, so the breaker trips.

## Watch out for

Current is not "used up" as it goes around a circuit. The same current that leaves the battery returns to it; what gets used is energy, as voltage drops across each part. Also, adding resistors in parallel lowers the total resistance, which surprises many students: more paths means easier flow.

## Questions

Type: short
Q: If the distance between two charges is tripled, what happens to the force between them?
A: It drops to one ninth
Also: 1/9 ; a ninth ; one-ninth
Choices: It drops to one third ; It triples ; It stays the same
Why: Coulomb's law is an inverse square law, so 3² = 9 times weaker.

Type: short
Q: A 2 C charge feels a force of 10 N in an electric field. What is the field strength?
A: 5 N/C
Also: 5 ; 5 V/m
Choices: 20 N/C ; 0.2 N/C ; 12 N/C
Why: E = F/q = 10 ÷ 2 = 5 N/C.

Type: short
Q: What is the total resistance of 4 Ω and 8 Ω resistors in series?
A: 12 Ω
Also: 12 ; 12 ohms
Choices: 2.7 Ω ; 32 Ω ; 4 Ω
Why: In series, resistances simply add.

Type: short
Q: What is the total resistance of two 10 Ω resistors in parallel?
A: 5 Ω
Also: 5 ; 5 ohms
Choices: 20 Ω ; 10 Ω ; 100 Ω
Why: 1/R = 1/10 + 1/10 = 2/10, so R = 5 Ω.

Type: short
Q: A phone charger supplies 5 V at 2 A. What power does it deliver?
A: 10 W
Also: 10 ; 10 watts
Choices: 2.5 W ; 7 W ; 0.4 W
Why: P = VI = 5 × 2 = 10 W.

Type: short
Q: Why are the outlets in a house wired in parallel?
A: Each device gets the full voltage and works independently
Also: same voltage for each ; one device off doesn't affect others
Choices: It uses less copper wire ; It keeps the current the same everywhere ; It raises total resistance for safety
Why: Parallel branches share the same voltage and each can be switched on its own.

Type: short
Q: In a series circuit, how does the current through each part compare?
A: It is the same everywhere
Also: the same ; equal
Choices: It is largest at the first part ; It is used up along the way ; It splits evenly between parts
Why: There is only one path, so the same charge flows through every part.

Type: explain
Q: In an old string of holiday lights wired in series, why does one burnt-out bulb make the whole string go dark?
Model: A series circuit has only one path for current. When one bulb's filament breaks, the loop is open, so no current can flow through any of the bulbs. In a parallel string, each bulb has its own branch and the others would stay lit.
Why: How parts are connected decides whether one failure stops the whole circuit.
