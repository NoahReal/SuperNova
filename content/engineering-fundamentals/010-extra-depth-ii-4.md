---
id: extra-depth-ii-4
title: Circuit parts and control loops
unit: extra-depth-ii
visuals: photo:Transformer | links
builds_on: extra-depth-ii-3
sources: Transistor, Wikipedia => https://en.wikipedia.org/wiki/Transistor ;; Proportional-integral-derivative controller, Wikipedia => https://en.wikipedia.org/wiki/Proportional%E2%80%93integral%E2%80%93derivative_controller
---

## Why it matters

In this lesson: Power, Transformer, Resistor, Capacitor, Diode, Transistor, Control systems and PID.

A phone charger, a drone and a car's cruise control are built from the same short list of parts. Each part does one small job. Most of them also rely on feedback, which lets a machine check its own results and correct them.

## The basic idea

**Electrical power** is voltage times current, P = VI. Each component does one simple thing to that voltage or current.

A **resistor** limits current and turns some energy into heat. A **capacitor** stores charge and releases it, which smooths out bumps. A **diode** lets current through in one direction only. A **transformer** raises or lowers AC voltage. A **transistor** uses a small signal to control a larger current, either as a switch or as an amplifier. John Bardeen, Walter Brattain and William Shockley developed it at Bell Labs in 1947, and a modern processor contains billions.

Put them together and you have a basic charger: a transformer lowers the voltage, diodes turn AC into one-way current, and a capacitor smooths it. Modern chargers add fast transistor switching, which allows a much smaller transformer.

**Control systems** make machines hit a target. An **open-loop** system just runs, like a toaster on a timer. A **closed-loop** system measures the result and corrects the error.

## How it works

Start with a resistor for an LED. The supply is 9 volts, the LED needs 2 volts, and it should carry 20 milliamps. The resistor has to drop 9 − 2 = 7 volts, so R = 7 ÷ 0.02 = 350 ohms. The nearest common size is 330, which gives about 21 milliamps, close enough. The resistor's power is 7 × 0.021 = 0.15 watts, so a quarter-watt part will do.

Example: Steering a battleship. In 1922, Nicolas Minorsky studied how helmsmen kept US Navy ships on course and turned it into mathematics. A good helmsman reacts to three things, and each became a term in what is now called a **PID controller**. **Proportional**: how far off course are we now? **Integral**: have we been off to one side for a while, perhaps because of a steady wind? **Derivative**: how fast is the error changing? In trials on the USS New Mexico, the version without the derivative term kept the ship within about 2 degrees of its course. Adding it cut that to about one sixth of a degree.

Cruise control works in the same way. On a hill, the car slows, so the proportional term adds throttle. It alone would settle slightly below the set speed, because it needs some error in order to push. The integral term adds up that leftover error and removes it. The derivative term eases off so the car doesn't shoot past.

## Watch out for

Stronger correction is not always better. Turn the gain up too high and the system overshoots, corrects too hard the other way and starts to swing. You have done this in a shower with slow pipes: too cold, more hot, scalding, more cold. The cure is smaller, more patient corrections.

## Questions

Type: short
Q: A kettle on a 120-volt outlet draws 12.5 amps. What is its power?
A: 1,500 watts
Also: 1500 W ; 1.5 kW ; 1500
Choices: 9.6 watts ; 132.5 watts ; 15,000 watts
Why: P = VI = 120 × 12.5 = 1,500.

Type: short
Q: An LED that needs 3 volts and 0.02 amps runs from a 5-volt supply. What resistor does it need?
A: 100 ohms
Also: 100
Choices: 250 ohms ; 150 ohms ; 0.04 ohms
Why: The resistor drops 5 − 3 = 2 volts, and 2 ÷ 0.02 = 100.

Type: short
Q: Which component lets current flow in only one direction?
A: A diode
Also: diode
Choices: A resistor ; A capacitor ; A transformer
Why: Four diodes together can turn alternating current into one-way current.

Type: short
Q: What can a transistor do with a small signal?
A: Control a much larger current
Also: switch or amplify
Choices: Store it as charge for hours ; Change AC voltage with coils ; Turn it completely into heat
Why: That lets it act as a switch in computers and as an amplifier in audio and radio.

Type: short
Q: Which PID term removes a small error that never goes away?
A: The integral term
Also: integral ; I
Choices: The proportional term ; The derivative term ; The open-loop term
Why: It keeps adding up the leftover error, so its push grows until the error is gone.

Type: short
Q: Which of these is a closed-loop system?
A: An oven that measures its temperature and adjusts the heat
Choices: A toaster that runs for two minutes ; A lawn sprinkler on a timer ; A fan with one fixed speed
Why: Closed-loop systems compare the actual result with the target.

Type: explain
Q: Why does cruise control with only a proportional term settle slightly below the set speed on a hill?
Model: The proportional term adds throttle only when there is an error. Holding speed on a hill takes extra throttle all the time, so some error has to remain to produce it. An integral term removes the gap by building up the extra throttle over time.
Why: This leftover gap is called steady-state error.
