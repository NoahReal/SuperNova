---
id: extended-core-1
title: Latitude, longitude and the Mercator problem
unit: extended-core
visuals: photo:Longitude | map:Canada | links
sources: Longitude, Wikipedia => https://en.wikipedia.org/wiki/Longitude ;; Mercator projection, Wikipedia => https://en.wikipedia.org/wiki/Mercator_projection ;; Scale (map), Wikipedia => https://en.wikipedia.org/wiki/Scale_(map)
---

## Why it matters

In this lesson: Latitude, Longitude, Equator, Prime meridian, Hemispheres, Map scale, Projection and Mercator.

Coordinates and projections shape what you believe about the world. If you grew up with a Mercator map on the wall, you may think Greenland rivals Africa. A little arithmetic fixes that.

## The basic idea

Latitude and longitude look like a matching pair, but they behave differently.

Lines of **latitude** run east-west and stay parallel. One degree of latitude is about 111 km wherever you are. The **equator**, at 0°, is the longest of these circles and divides the northern and southern **hemispheres**.

Lines of **longitude** run pole to pole and squeeze together as they go. A degree of longitude is about 111 km at the equator, 79 km at 45° and 56 km at 60°. At the poles it shrinks to nothing. The **prime meridian**, at 0°, passes through Greenwich, England.

Computers often write coordinates with signs: north and east are positive, south and west are negative. Halifax becomes 44.6, −63.6.

## How it works

A **projection** is a rule for moving points from the globe to a flat sheet. Gerardus Mercator published his in 1569 for navigation. A line of constant compass bearing comes out straight, so a sailor could draw a line and steer one heading.

The price is size. Mercator draws every line of latitude the same length as the equator, although the real ones shrink toward the poles. To keep shapes right locally, it stretches north-south by the same amount.

Example: At 60° north, roughly the southern edge of Yukon, the stretch factor is 2. Everything is drawn twice as wide and twice as tall as the same object at the equator, so its area looks 2 × 2 = 4 times too large. At 80° the factor is about 5.76, and area is inflated by about 33 times. That is how Greenland appears to match Africa, which is really about 14 times larger.

This also spoils the **map scale**. On a Mercator world map, a single scale bar can't be right everywhere, because 1 cm covers half as much ground at 60° as it does at the equator.

## Watch out for

Mercator isn't a "wrong" map. It is a good tool for direction and a poor one for comparing sizes. Pick the projection for the job: an equal-area map for population or forests, Mercator for bearings.

Also, a straight line on Mercator is the easiest route to steer, not the shortest. The shortest path follows a great circle, which is why flights from Toronto to Asia curve north.

## Questions

Type: short
Q: About how many kilometres is one degree of latitude?
A: 111 km
Also: 111 ; about 110 km
Choices: 15 km ; 60 km ; 360 km
Why: Lines of latitude are evenly spaced, so this works almost anywhere.

Type: short
Q: What happens to the length of a degree of longitude as you move from the equator to a pole?
A: It shrinks to zero
Also: it gets smaller ; it shrinks
Choices: It stays at 111 km ; It doubles ; It grows until 45° and then shrinks
Why: The meridians all meet at the poles.

Type: short
Q: What was the Mercator projection designed for?
A: Navigation at sea
Also: navigation ; sailing
Choices: Comparing the areas of countries ; Drawing city streets ; Mapping rainfall
Why: A constant compass bearing becomes a straight line on the map.

Type: short
Q: At 60° latitude, how many times too large does Mercator make areas look, compared with the equator?
A: 4
Also: four ; 4 times
Choices: 2 ; 14 ; 60
Why: It doubles both width and height, and 2 × 2 is 4.

Type: short
Q: Africa is about how many times larger than Greenland?
A: 14
Also: fourteen ; 14 times
Choices: 2 ; 5 ; 40
Why: Mercator hides this by stretching high latitudes.

Type: short
Q: In signed coordinates, what does a negative longitude tell you?
A: The place is west of the prime meridian
Also: west ; west of Greenwich
Choices: The place is south of the equator ; The place is below sea level ; The place is east of Greenwich
Why: West and south are written as negative numbers.

Type: explain
Q: A classmate uses a Mercator wall map to argue that Greenland is as large as Africa. What went wrong, and what kind of map should they use?
Model: Mercator stretches land more and more toward the poles, so Greenland is drawn far too large while Africa, on the equator, is not. Africa is really about 14 times larger. An equal-area projection is the right choice for comparing sizes.
Why: Every projection protects one property at the cost of another.
