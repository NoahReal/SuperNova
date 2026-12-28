---
id: spatial-pattern-reasonin-1
title: Counting in space: painted cubes, grids and triangles
unit: spatial-pattern-reasonin
visuals: cmap:Cube basics ; Painted cube two faces ; Painted cube three faces ; Painted cube one face ; Painted cube hidden ; Squares in grid ; Squares in 4 grid ; Triangle count | links
sources: Cube, Wikipedia => https://en.wikipedia.org/wiki/Cube ;; Euler characteristic, Wikipedia => https://en.wikipedia.org/wiki/Euler_characteristic ;; Spatial ability, Wikipedia => https://en.wikipedia.org/wiki/Spatial_ability
---

## Why it matters

In this lesson: cube basics, the painted cube (three, two, one and no painted faces), squares in a grid and counting triangles.

Spatial counting puzzles test whether you can picture a shape and count its parts in an organized way. The skill matters well beyond tests: architects, surgeons, engineers and anyone packing a moving truck use it. These puzzles reward a system, because counting by eye almost always misses something.

## The basic idea

Count by position, not by staring. Sort the pieces into groups that behave the same way, count one group, then multiply.

A cube has 6 square faces, 12 edges and 8 corners, called vertices. You can check the numbers with Euler's formula for solid shapes: vertices minus edges plus faces equals 2, and 8 - 12 + 6 = 2.

Now paint the outside of a 3 x 3 x 3 cube and cut it into 27 small cubes. Every small cube's paint depends only on where it sat. Corner cubes touch three outside faces, so all 8 corners have three painted faces. Edge-middle cubes touch two faces; there is one on each of the 12 edges, so 12 have two painted faces. Face-centre cubes touch one face; there is one on each of 6 faces, so 6 have one painted face. The single centre cube touches nothing. Check: 8 + 12 + 6 + 1 = 27.

## How it works

The same idea scales up. For an n x n x n cube, the corners are always 8. Each edge has n - 2 middle cubes, so there are 12(n - 2) with two faces painted. Each face has (n - 2) squared centre cubes, so 6(n - 2) squared have one face. The hidden core is (n - 2) cubed.

Grids work the same way: count by size. In a 3 x 3 grid of small squares there are 9 squares of size 1, 4 of size 2 and 1 of size 3, for 14 in all.

Example: Count every square in a 4 x 4 grid, like a quarter of a chessboard. Size 1: 16. Size 2: a 2 x 2 square can start in 3 positions across and 3 down, so 9. Size 3: 2 x 2 = 4. Size 4: 1. Total 16 + 9 + 4 + 1 = 30. The pattern is the sum of square numbers, so a full 8 x 8 chessboard holds 204 squares.

For triangles, count by choosing corners. Draw two lines from the top of a triangle down to its base. The base now has 4 points, and any 2 of them form a triangle with the top. There are 6 ways to choose 2 points from 4, so there are 6 triangles.

## Watch out for

Counting only the small pieces you can see. The big triangle and the large squares are easy to forget because they contain the small ones. In painted cube puzzles, the classic slip is forgetting the centre cube, which you never see.

## Questions

Type: short
Q: How many faces, edges and vertices does a cube have?
A: 6 faces, 12 edges, 8 vertices
Also: 6, 12, 8
Choices: 6 faces, 8 edges, 12 vertices ; 8 faces, 12 edges, 6 vertices ; 6 faces, 12 edges, 6 vertices
Why: Six square faces share 12 edges, which meet at 8 corners.

Type: short
Q: A 3 x 3 x 3 cube is painted and cut into 27 small cubes. How many have exactly two painted faces?
A: 12
Choices: 8 ; 6 ; 24
Why: One sits in the middle of each of the cube's 12 edges.

Type: short
Q: In the painted 3 x 3 x 3 cube, how many small cubes have three painted faces?
A: 8
Choices: 12 ; 6 ; 4
Why: Only the corner cubes touch three outside faces, and a cube has 8 corners.

Type: short
Q: In the painted 3 x 3 x 3 cube, how many small cubes have exactly one painted face?
A: 6
Choices: 9 ; 54 ; 12
Why: There is one centre cube on each of the 6 faces.

Type: short
Q: In the painted 3 x 3 x 3 cube, how many small cubes have no paint at all?
A: 1
Choices: 0 ; 3 ; 8
Why: Only the single cube in the very middle touches no outside face.

Type: short
Q: How many squares of any size are in a 3 x 3 grid?
A: 14
Choices: 9 ; 13 ; 10
Why: There are 9 small, 4 medium and 1 large square.

Type: short
Q: How many squares of any size are in a 4 x 4 grid?
A: 30
Choices: 16 ; 25 ; 20
Why: 16 + 9 + 4 + 1 = 30.

Type: explain
Q: In a painted 4 x 4 x 4 cube cut into 64 small cubes, why are there 24 cubes with exactly two painted faces?
Model: Cubes with two painted faces sit along the edges but not at the corners. Each edge of a 4 x 4 x 4 cube holds 4 small cubes, and removing the 2 corners leaves 2. With 12 edges, that is 12 x 2 = 24.
Why: The rule 12(n - 2) comes straight from the cube's 12 edges.
