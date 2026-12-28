---
id: extra-depth-ii-3
title: Heat engines, moving fluids and Ohm's law
unit: extra-depth-ii
visuals: photo:Heat exchanger | links
builds_on: extra-depth-ii-2
sources: Combined-cycle power plant, Wikipedia => https://en.wikipedia.org/wiki/Combined-cycle_power_plant ;; Lift (force), Wikipedia => https://en.wikipedia.org/wiki/Lift_(force) ;; Heat transfer, Wikipedia => https://en.wikipedia.org/wiki/Heat_transfer
---

## Why it matters

In this lesson: Second law, Efficiency, Heat exchanger, Bernoulli, Lift, Drag, Pump and Ohm's law.

Most of the world's electricity still comes from heat, and much of that heat is thrown away. The reason is a law of nature, not lazy engineering. This lesson shows where the limit comes from, how clever plants get close to it, and how the same kind of thinking applies to wings and wires.

## The basic idea

Flows need a difference to drive them. Heat flows from hot to cold, fluid from high pressure to low, and current from high voltage to low.

The **second law of thermodynamics** says that the total entropy, or spreading out of energy, of an isolated system never decreases. One result is that heat will not flow from cold to hot by itself. Another is that no engine can turn all of its heat into work.

The best possible efficiency is 1 − T(cold)/T(hot), in kelvins. This is the **Carnot limit**. Only a hotter source or a colder sink raises it.

**Bernoulli's principle** says that along a smooth flow, where a fluid speeds up, its pressure drops. **Lift** comes from a wing turning air downward, with lower pressure above and higher pressure below. **Drag** is the resistance of the fluid, and it grows with roughly the square of speed. A **pump** adds energy to a fluid to push it uphill or through pipes.

**Ohm's law** is the electrical version: voltage equals current times resistance, or V = IR.

## How it works

A **heat exchanger** passes heat between two fluids that don't mix, like a car's radiator. Suppose 2 kg of water a second enters at 70°C and leaves at 50°C. Water holds about 4,186 joules per kilogram per degree, so it gives up 2 × 4,186 × 20 = 167,000 watts. If 4 kg a second of cold water takes that heat, it warms by 10°C: twice the flow, half the change.

Example: The power plant at Bouchain, France. In April 2016, Guinness World Records certified it as the most efficient combined-cycle plant, at 62.22 percent. A gas turbine alone turns about 40 percent of its fuel's energy into electricity, and its exhaust is still at several hundred degrees. A combined-cycle plant uses that exhaust to boil water and drive a steam turbine. Check it with round numbers: if the gas turbine takes 40 percent, 60 is left. If the steam side turns 35 percent of that into power, it adds 21, for a total of 61. Newer plants claim about 64 percent.

Compare the limit. With gas at 1,500°C (1,773 K) and surroundings at 27°C (300 K), Carnot allows 1 − 300/1,773 = 83 percent. Friction, heat leaks and material limits account for the gap.

## Watch out for

You may have read that air going over a wing has farther to travel and speeds up to "catch up" with the air below. That is false. Nothing makes the two streams meet again, and measurements show that the air above arrives first. The pressure difference is real, but it comes from the way the wing turns the flow.

## Questions

Type: short
Q: An engine runs between 600 K and 300 K. What is its Carnot limit?
A: 50 percent
Also: 50% ; 0.5
Choices: 200 percent ; 30 percent ; 100 percent
Why: 1 − 300/600 = 0.5. Real engines fall below this.

Type: short
Q: Why is a combined-cycle plant more efficient than a gas turbine alone?
A: It uses the hot exhaust to make steam for a second turbine
Choices: It burns its fuel twice ; It has no waste heat at all ; It runs at a lower temperature
Why: Energy that would have gone up the chimney does more work first.

Type: short
Q: A 24-volt supply is connected across a 6-ohm resistor. What current flows?
A: 4 amps
Also: 4 A ; 4
Choices: 144 amps ; 0.25 amps ; 18 amps
Why: I = V ÷ R = 24 ÷ 6 = 4.

Type: short
Q: Water flows from a wide pipe into a narrow section and speeds up. What happens to its pressure there?
A: It drops
Also: decreases ; falls
Choices: It rises ; It stays the same ; It becomes zero
Why: Bernoulli's principle links higher speed to lower pressure along a smooth flow.

Type: short
Q: A car doubles its speed. Roughly what happens to the air drag?
A: It becomes four times as large
Also: four times ; quadruples
Choices: It doubles ; It is cut in half ; It stays the same
Why: Drag grows with about the square of speed, which is why fast driving uses so much fuel.

Type: short
Q: What does a heat exchanger do?
A: Passes heat between two fluids without mixing them
Choices: Turns heat fully into electricity ; Makes heat flow from cold to hot for free ; Stores heat in a battery
Why: Radiators, fridges and power plants all rely on them.

Type: explain
Q: Why can no engine turn all of its heat into work, however well it is built?
Model: The second law says that total entropy cannot decrease, so an engine must release some heat to a colder place. The largest possible efficiency depends on the hot and cold temperatures. It would reach 100 percent only if the cold side were at absolute zero.
Why: Better engineering closes the gap to the Carnot limit but can't remove the limit.
