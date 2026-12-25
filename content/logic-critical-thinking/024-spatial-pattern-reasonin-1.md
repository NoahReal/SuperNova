---
id: spatial-pattern-reasonin-1
title: Painted cubes, hidden squares and counting shapes
unit: spatial-pattern-reasonin
visuals: cmap:Cube basics ; Painted cube two faces ; Painted cube three faces ; Painted cube one face ; Painted cube hidden ; Squares in grid ; Squares in 4 grid ; Triangle count | links
photo_from: logic-iq-training/spatial-pattern-reasonin-1
sources: Rubik's Cube, Wikipedia => https://en.wikipedia.org/wiki/Rubik%27s_Cube ;; Cube, Wikipedia => https://en.wikipedia.org/wiki/Cube ;; Square pyramidal number, Wikipedia => https://en.wikipedia.org/wiki/Square_pyramidal_number ;; Euler characteristic, Wikipedia => https://en.wikipedia.org/wiki/Euler_characteristic
---

## Why it matters

In this lesson: the parts of a cube, the painted cube (three, two, one and no painted faces), squares in a grid and counting triangles.

Spatial counting questions appear on aptitude tests, and they reward one habit above all: counting by category instead of trying to see everything at once. The same habit helps with packing, design and organizing any large count.

## The basic idea

A **cube** has 6 square faces, 12 edges and 8 vertices (corners). You can check the edges: 6 faces with 4 edges each makes 24, but each edge is shared by 2 faces, so 12. Leonhard Euler found that for any such solid, vertices minus edges plus faces equals 2: 8 − 12 + 6 = 2.

In the classic **painted cube** puzzle, a 3 × 3 × 3 cube is painted on the outside and cut into 27 small cubes. Sort them by position. **Corner cubes** have three painted faces, and a cube has 8 corners. **Edge cubes** have two painted faces: one in the middle of each of the 12 edges, so 12. **Face-centre cubes** have one painted face: one per face, so 6. The **hidden centre** has none: just 1. Check: 8 + 12 + 6 + 1 = 27.

**Squares in a grid**: count each size separately. A 3 × 3 grid has 9 squares of size 1, 4 of size 2 and 1 of size 3, total 14. A 4 × 4 grid has 16 + 9 + 4 + 1 = 30. The pattern is a sum of square numbers.

**Triangles**: draw two lines from the top corner of a triangle to its base. The base now has 4 points, and any 2 of them form a triangle with the top corner. Choosing 2 from 4 gives 6.

## How it works

Example: Hungarian architecture professor Ernő Rubik built the first prototype of his cube in 1974, and it became a worldwide craze after its international launch in 1980. A standard Rubik's Cube is exactly the painted 3 × 3 × 3 cube in plastic. It has 8 corner pieces with three coloured stickers each, 12 edge pieces with two, and 6 centre pieces with one. That's 26 visible pieces. The 27th position, the hidden centre, isn't a cube at all but the internal mechanism the other pieces turn around. Solvers learn exactly this classification, because corners can only go to corner spots and edges to edge spots.

## Watch out for

Don't count only the obvious shapes. People counting squares in a grid usually stop at the small ones, and people counting painted cubes often forget the hidden centre. Always list every size or category, then add.

## Questions

Type: short
Q: How many edges does a cube have?
A: 12
Choices: 8 ; 6 ; 24
Why: 6 faces × 4 edges = 24, but each edge is shared by 2 faces.

Type: short
Q: A painted 3 × 3 × 3 cube is cut into 27 small cubes. How many have exactly two painted faces?
A: 12
Choices: 8 ; 6 ; 24
Why: They sit in the middle of each of the cube's 12 edges.

Type: short
Q: In the painted 3 × 3 × 3 cube, how many small cubes have three painted faces?
A: 8
Choices: 12 ; 6 ; 4
Why: Only the corner cubes have three faces showing, and a cube has 8 corners.

Type: short
Q: In the painted 3 × 3 × 3 cube, how many small cubes have no painted face?
A: 1
Choices: 0 ; 3 ; 8
Why: Only the single centre cube is fully hidden.

Type: short
Q: How many squares of any size are in a 4 × 4 grid?
A: 30
Choices: 16 ; 25 ; 20
Why: 16 + 9 + 4 + 1 = 30.

Type: short
Q: How many edge pieces does a standard Rubik's Cube have?
A: 12
Choices: 8 ; 6 ; 20
Why: Like the painted cube's two-face pieces, there's one per edge of the big cube.

Type: explain
Q: How can you count the small cubes with exactly one painted face in a 4 × 4 × 4 painted cube?
Model: On each face of a 4 × 4 × 4 cube, the one-face cubes are the ones not on any edge: an inner 2 × 2 square of 4 cubes. A cube has 6 faces, so there are 6 × 4 = 24. The same method of finding the pattern on one face and multiplying by the number of faces works for any size.
Why: Counting by category and position extends the 3 × 3 × 3 method to bigger cubes.
