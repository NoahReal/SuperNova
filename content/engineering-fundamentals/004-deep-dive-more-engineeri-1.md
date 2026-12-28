---
id: deep-dive-more-engineeri-1
title: Torque, sampling and circuits: the numbers behind machines
unit: deep-dive-more-engineeri
visuals: photo:Thermal efficiency | links
sources: 44,100 Hz, Wikipedia => https://en.wikipedia.org/wiki/44,100_Hz ;; Aloha Airlines Flight 243, Wikipedia => https://en.wikipedia.org/wiki/Aloha_Airlines_Flight_243 ;; Combined-cycle power plant, Wikipedia => https://en.wikipedia.org/wiki/Combined-cycle_power_plant
---

## Why it matters

In this lesson: Stress and strain, Fatigue failure, Thermodynamic efficiency, Torque and power, Signal and noise and Circuits series and parallel.

Mechanical, thermal and electrical engineering look like separate worlds, but each runs on a few short formulas. Learn the six here and you can check a claim about an engine, a speaker or a string of lights yourself.

## The basic idea

Each topic links two quantities that people tend to confuse.

**Stress and strain.** Stress is force per area, and strain is stretch per length. For small loads, their ratio is constant and is called stiffness, or Young's modulus. Steel's is about 200 gigapascals.

**Fatigue.** Repeated loads far below a part's breaking strength can still grow cracks. That is why aircraft are tracked by number of flights as well as by hours.

**Thermodynamic efficiency.** A heat engine turns only part of its heat into work. The best possible fraction is 1 − T(cold)/T(hot), with both temperatures in kelvins.

**Torque and power.** Torque is twisting force. Power is torque times rotational speed. Gears trade one for the other: a low gear gives you more torque and less speed, and the power stays about the same.

**Series and parallel.** Resistors in series add up. In parallel, the total is smaller than the smallest one, because current has more than one path.

## How it works

Try the formulas on real numbers. An engine makes 200 newton-metres at 3,000 revolutions per minute. That is 3,000 × 2π ÷ 60 = 314 radians per second, so the power is 200 × 314, or about 63 kilowatts. An engine with half the torque makes the same power at 6,000 rpm.

Now a circuit. A 4-ohm and a 12-ohm resistor in series give 16 ohms. In parallel they give (4 × 12) ÷ (4 + 12) = 3 ohms.

Example: Why a CD stores 44,100 samples a second. To turn sound into numbers, a recorder measures the wave at regular moments. The **Nyquist** rule says you must sample at more than twice the highest frequency you want to keep. People hear up to about 20,000 hertz, so the rate must be above 40,000. The filters that remove higher frequencies need some room to work, so engineers wanted extra. The exact figure came from practical history: early digital audio was stored on video tape, and 44,100 fit both the European and North American video formats.

What happens if you sample too slowly? High frequencies turn into false low ones, an error called **aliasing**. Film shows it when a car's wheels seem to turn backward. **Noise** is different: it is random unwanted signal, and faster sampling alone does not remove it.

## Watch out for

High torque does not mean high power. A person pushing on a long wrench can produce more torque than a small car engine, but turns so slowly that the power is tiny. When you compare two engines, ask for the speed as well as the torque.

## Questions

Type: short
Q: An engine produces 100 newton-metres at 300 radians per second. What is its power?
A: 30 kilowatts
Also: 30 kW ; 30,000 watts
Choices: 3 kilowatts ; 400 watts ; 300 kilowatts
Why: Power is torque times rotational speed: 100 × 300 = 30,000 watts.

Type: short
Q: What is the total resistance of 6 ohms and 3 ohms in parallel?
A: 2 ohms
Also: 2
Choices: 9 ohms ; 4.5 ohms ; 3 ohms
Why: (6 × 3) ÷ (6 + 3) = 2, which is smaller than either resistor.

Type: short
Q: A sensor signal contains frequencies up to 500 hertz. What must the sampling rate be?
A: More than 1,000 samples a second
Also: more than 1000 ; above 1,000
Choices: At least 250 samples a second ; Exactly 500 samples a second ; At least 600 samples a second
Why: The Nyquist rule asks for more than twice the highest frequency.

Type: short
Q: On film, a car's wheels seem to spin backward. What is this an example of?
A: Aliasing
Also: aliasing
Choices: Noise ; Fatigue ; Low torque
Why: The camera takes too few pictures per second to follow the fast rotation.

Type: short
Q: What does shifting to a lower gear do to the torque at the wheels?
A: It increases it, while wheel speed drops
Also: increases torque
Choices: It increases it, and wheel speed rises too ; It leaves it unchanged ; It lowers it to protect the engine
Why: Gears trade speed for twisting force, and the power stays about the same.

Type: short
Q: Why do airlines count an aircraft's flights as well as its hours?
A: Each flight adds one cycle of stress to the fuselage
Choices: Pilots are paid by the flight ; Short flights burn no fuel ; Engines run only during takeoff
Why: Cabin pressure rises and falls once per flight, and fatigue cracks grow with the number of cycles.

Type: explain
Q: Why was 40,000 samples per second not enough for a CD that covers hearing up to 20,000 hertz?
Model: The rate has to be more than twice the highest frequency, not equal to it. Real filters also need a gap between the sounds they keep and those they remove. A rate of 44,100 leaves that gap, and it also matched the video equipment used for early digital recording.
Why: Theory sets the minimum, and real equipment decides how much margin you add.
