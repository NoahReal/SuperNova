---
id: extra-depth-ii-5
title: Trig ratios, the unit circle, the triangle inequality, congruence and Euler's formula
unit: extra-depth-ii
visuals: photo:Trigonometric functions | links
builds_on: extra-depth-ii-4
sources: Trigonometric functions, Wikipedia => https://en.wikipedia.org/wiki/Trigonometric_functions ;; Triangle inequality, Wikipedia => https://en.wikipedia.org/wiki/Triangle_inequality ;; Congruence (geometry), Wikipedia => https://en.wikipedia.org/wiki/Congruence_(geometry) ;; Euler characteristic, Wikipedia => https://en.wikipedia.org/wiki/Euler_characteristic
---

## Why it matters

In this lesson: trig ratios, the unit circle, the triangle inequality, congruence and Euler's formula for polyhedra.

Trigonometry lets you find heights and distances you cannot measure directly, which is how builders set safe ladder angles and surveyors map land. Euler's formula reveals a hidden rule shared by every simple solid, from a dice cube to a soccer ball.

## The basic idea

In a right triangle, the **trig ratios** compare sides. **Sine** is opposite over hypotenuse, **cosine** is adjacent over hypotenuse and **tangent** is opposite over adjacent: SOH CAH TOA.

On the **unit circle**, a circle of radius 1, the point at angle θ has coordinates (cos θ, sin θ). At 0 degrees, the point is (1, 0), so cos 0° = 1 and sin 0° = 0.

The **triangle inequality**: each side of a triangle is shorter than the sum of the other two. Sides 3, 4 and 8 cannot form a triangle, because 3 + 4 = 7 is less than 8.

Triangles are **congruent**, identical in shape and size, if they match by certain tests. **SAS**: two sides and the angle between them are equal. Others are SSS, ASA and AAS.

**Euler's formula** for a convex polyhedron: V - E + F = 2, where V is vertices, E edges and F faces.

## How it works

Example: A 5 m ladder leans against a wall at 70 degrees to the ground. The wall height it reaches is the side opposite the angle, so height = 5 x sin 70°, about 5 x 0.940 = 4.70 m. For Euler's formula, check a cube: 8 vertices, 12 edges and 6 faces, so 8 - 12 + 6 = 2. A classic soccer ball pattern, the truncated icosahedron, has 60 vertices, 90 edges and 32 faces (12 pentagons and 20 hexagons): 60 - 90 + 32 = 2.

## Watch out for

SSA, two sides and an angle that is not between them, does not prove congruence. Two different triangles can share those three measurements, which is called the ambiguous case. The angle has to be the one included between the two sides. And cosine is adjacent over hypotenuse, not opposite; mixing them up is the most common trig slip.

## Questions

Type: short
Q: In a right triangle, what is sine?
A: Opposite over hypotenuse
Also: opposite / hypotenuse
Choices: Adjacent over hypotenuse ; Opposite over adjacent ; Hypotenuse over opposite
Why: SOH: sine is opposite over hypotenuse.

Type: short
Q: What are cos 0° and sin 0°?
A: 1 and 0
Also: cos 0 = 1, sin 0 = 0
Choices: 0 and 1 ; 1 and 1 ; 0 and 0
Why: At 0 degrees, the unit circle point is (1, 0).

Type: short
Q: Can sides of 3, 4 and 8 form a triangle?
A: No
Choices: Yes ; Only a right triangle ; Only if it is obtuse
Why: 3 + 4 = 7 is less than 8, breaking the triangle inequality.

Type: short
Q: A 5 m ladder makes a 70 degree angle with the ground. About how high up the wall does it reach?
A: About 4.7 m
Also: 4.70 ; 4.7
Choices: About 1.7 m ; About 5.0 m ; About 3.5 m
Why: Height = 5 x sin 70°, about 5 x 0.940 = 4.70 m.

Type: short
Q: A polyhedron has 12 vertices and 30 edges. How many faces does it have?
A: 20
Choices: 18 ; 42 ; 16
Why: V - E + F = 2 gives F = 2 - 12 + 30 = 20, an icosahedron.

Type: short
Q: Which condition does NOT guarantee congruent triangles?
A: SSA, two sides and a non-included angle
Also: SSA
Choices: SAS ; SSS ; ASA
Why: SSA can fit two different triangles.

Type: explain
Q: Why do sides of 3, 4 and 8 fail to make a triangle?
Model: To close a triangle, the two shorter sides must reach from each end of the longest side and meet. Even laid out in a straight line, 3 and 4 together only cover 7, which is less than 8, so they can never meet. The triangle inequality says each side must be shorter than the other two combined.
Why: The shortest path between two points is a straight line.
