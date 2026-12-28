---
id: deep-dive-more-engineeri-3
title: Failure analysis, hydraulics and building it right
unit: deep-dive-more-engineeri
visuals: photo:Hydraulics | links
builds_on: deep-dive-more-engineeri-2
sources: Hyatt Regency walkway collapse, Wikipedia => https://en.wikipedia.org/wiki/Hyatt_Regency_walkway_collapse ;; Toyota Production System, Wikipedia => https://en.wikipedia.org/wiki/Toyota_Production_System ;; Six Sigma, Wikipedia => https://en.wikipedia.org/wiki/Six_Sigma
---

## Why it matters

In this lesson: Failure analysis, Hydraulics, Lean manufacturing, Six Sigma and CAD.

A design has to survive being built. A small change made in a workshop, a leak in a hose or a sloppy process can undo careful calculations. This lesson looks at how things go wrong between drawing and reality, and at the methods that keep them on track.

## The basic idea

Quality comes from the process, not from luck or from inspecting everything at the end.

**Failure analysis** works backward from a broken part to the reason it broke, so that the same thing doesn't happen again. **Lean manufacturing**, developed at Toyota by Taiichi Ohno and Eiji Toyoda between 1948 and 1975, removes waste such as overproduction, waiting and extra stock. **Just-in-time** means making only what is needed, when it is needed. **Six Sigma**, started by Bill Smith at Motorola in 1986, uses statistics to cut variation. Its famous target is 3.4 defects per million chances.

**CAD**, or computer-aided design, lets a team draw, test and change a part on screen before cutting metal.

**Hydraulics** uses trapped liquid to multiply force. Pressure spreads equally through the liquid, a rule known as **Pascal's law**, so a small force on a small piston creates a large force on a large one.

## How it works

Work through a hydraulic jack. You push with 200 newtons on a piston 2 cm wide. The lifting piston is 10 cm wide. Area grows with the square of the width, so it is (10 ÷ 2)² = 25 times larger, and the lift is 200 × 25 = 5,000 newtons, enough to raise about 500 kg. Nothing is free, though: to raise the load 1 cm, you must push the small piston 25 cm in total.

Example: The Hyatt Regency walkways in Kansas City. The original design hung two walkways, one above the other, from single long rods that ran up to the ceiling. The steel company found that awkward to build and proposed two shorter sets of rods: one from the ceiling to the upper walkway, and one from the upper walkway to the lower. It looks like the same thing. But now the upper walkway's beams had to hold up both walkways instead of one, which doubled the load on their connections. The change was approved without a proper calculation. On July 17, 1981, with a crowd below for a dance, the connections pulled through and 114 people were killed.

Picture two people on a rope. If both grip the rope, each holds only their own weight. If the lower person hangs from the upper person's ankles, the upper person's hands carry two. Investigators also found that even the original design met only 60 percent of the city's required strength.

## Watch out for

Lean does not mean having no margin. A factory with no spare parts runs beautifully until a storm or a strike stops one supplier, and then everything stops. Cut waste, but keep a buffer where a single failure would shut you down.

## Questions

Type: short
Q: Why did the change in rod design make the Hyatt walkways weaker?
A: The upper walkway's beams had to carry both walkways
Choices: The new rods were made of plastic ; The walkways became twice as long ; The ceiling was made thinner
Why: The load on those connections doubled, and no one recalculated it.

Type: short
Q: One hydraulic piston has 10 times the area of the other. You push the small one with 50 newtons. What force does the large one give?
A: 500 newtons
Also: 500 N ; 500
Choices: 5 newtons ; 60 newtons ; 5,000 newtons
Why: The pressure is equal, so force scales with area: 50 × 10 = 500.

Type: short
Q: What do you give up when a hydraulic jack multiplies your force?
A: Distance, since you must push much farther
Also: distance
Choices: Pressure, which drops to zero ; Safety, since jacks always leak ; Nothing at all
Why: The work in equals the work out, so more force means less movement.

Type: short
Q: What does just-in-time production aim to do?
A: Make only what is needed, when it is needed
Choices: Finish every order a month early ; Keep a year of parts in storage ; Run every machine at full speed
Why: Extra stock ties up money and hides problems, which Toyota counted as waste.

Type: short
Q: What defect rate is Six Sigma known for?
A: 3.4 per million
Also: 3.4 defects per million
Choices: 3.4 per hundred ; 6 per thousand ; Zero
Why: It is a target for a very consistent process, not a promise of perfection.

Type: short
Q: What is one main benefit of CAD?
A: Designs can be tested and changed before anything is built
Choices: Designs no longer need to be checked ; Parts never wear out ; Factories need no workers
Why: Changes on a screen are cheap, but a computer model still has to be checked against reality.

Type: explain
Q: What should have happened when the steel company proposed new rods for the Hyatt walkways?
Model: The engineers should have redrawn the forces and recalculated the connection for the new arrangement before approving it. That would have shown the load on the upper beams doubling. It might also have shown that the original design was below the required strength.
Why: Any change to how a load travels is a new design and needs a new check.
