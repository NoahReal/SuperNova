---
id: core-engineering-ideas-1
title: Loads, safety margins and the bridge that twisted itself apart
unit: core-engineering-ideas
visuals: photo:Fatigue (material) | links
sources: Tacoma Narrows Bridge (1940), Wikipedia => https://en.wikipedia.org/wiki/Tacoma_Narrows_Bridge_(1940) ;; Factor of safety, Wikipedia => https://en.wikipedia.org/wiki/Factor_of_safety ;; De Havilland Comet, Wikipedia => https://en.wikipedia.org/wiki/De_Havilland_Comet
---

## Why it matters

In this lesson: Factor of safety, Stress and strain, Tension vs compression, Fatigue failure, Tacoma Narrows, Redundancy and Control feedback.

You trust your life to engineering every time you cross a bridge or ride an elevator. That trust rests on a few ideas about how things carry loads and how they break. They are simple enough to use on a bookshelf and serious enough to bring down an airliner when they are ignored.

## The basic idea

Things fail when the load on them is greater than what they can carry, so engineers design with room to spare. The **factor of safety** is the strength divided by the expected load. A hook that breaks at 6,000 kg and lifts 2,000 kg has a factor of 3.

To compare parts of different sizes, use **stress**, which is force divided by area. **Strain** is how much something stretches compared with its original length. A thin wire and a thick cable can carry the same load, but the stress in the wire is far higher.

Loads pull or push. **Tension** pulls a material apart, and **compression** squeezes it. Steel handles both. Concrete is strong when squeezed and cracks easily when pulled, so builders put steel bars where the pulling happens.

A part can also break under loads it has carried safely many times. In **fatigue**, small cracks grow a little with each cycle, like a paper clip bent back and forth.

## How it works

Two habits limit the damage when something does go wrong. **Redundancy** gives a system a backup, such as the second engine on an airliner. **Feedback control** measures the result and corrects it: a thermostat senses that the room is cold and turns on the heat.

Feedback can also happen by accident, and then it can destroy things.

Example: The Tacoma Narrows Bridge in Washington State opened on July 1, 1940, with a main span of 853 metres. To save money, its deck was stiffened with shallow girders, 2.4 metres deep, instead of deep trusses. It was so flexible that people felt it move from the start. On November 7, in a wind of only about 64 km/h, the deck began to twist. Each twist changed how the air pushed on it, and that push made the next twist larger. This is called **aeroelastic flutter**. The deck broke up and fell. No people died, though a dog named Tubby did.

The bridge was strong enough for its weight and its traffic. Nobody had checked how it would behave in moving air. Wind-tunnel tests of bridge designs became standard afterward.

## Watch out for

Many books say the bridge fell because of simple resonance, with gusts pushing in time with its natural rhythm. The wind was steady. The twisting deck itself created the pulsing forces, which is why engineers call it flutter. The distinction matters, because the cure is a stiffer, more streamlined deck.

## Questions

Type: short
Q: A rope breaks at 900 kg and is used to lift 300 kg. What is its factor of safety?
A: 3
Also: three
Choices: 600 ; 0.33 ; 1,200
Why: Divide the strength by the load: 900 ÷ 300 = 3.

Type: short
Q: What is stress?
A: Force divided by area
Also: force per area
Choices: Stretch divided by length ; Weight times speed ; Strength divided by load
Why: The same force causes more stress in a thin part than in a thick one.

Type: short
Q: Why are steel bars placed inside concrete beams?
A: To carry the pulling forces
Also: tension
Choices: To make the concrete dry faster ; To make the beam lighter ; To keep the concrete warm
Why: Concrete is weak in tension, so steel takes over where the beam is being stretched.

Type: short
Q: A metal part breaks after a million small loads, each well below its strength. What happened?
A: Fatigue failure
Also: fatigue
Choices: Overloading ; Rusting ; Flutter
Why: Repeated loading makes tiny cracks grow until the part suddenly gives way.

Type: short
Q: What caused the Tacoma Narrows Bridge to collapse in 1940?
A: Wind made the deck twist more and more
Also: flutter ; aeroelastic flutter
Choices: Too many trucks crossed at once ; An earthquake cracked the towers ; The steel had rusted through
Why: The twisting deck and the moving air fed each other. The wind was only about 64 km/h.

Type: short
Q: Which of these is an example of redundancy?
A: A backup generator in a hospital
Choices: A stronger light bulb ; A cheaper material ; A thermostat set lower
Why: Redundancy means that a second part can do the job if the first one fails.

Type: short
Q: How does a thermostat use feedback?
A: It measures the temperature and adjusts the heat
Choices: It runs the heat for the same time every day ; It stores warm air for later ; It asks the power company for more energy
Why: Feedback compares the actual result with the target and corrects the difference.
