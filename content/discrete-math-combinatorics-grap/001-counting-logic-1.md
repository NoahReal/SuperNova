---
id: counting-logic-1
title: The multiplication principle, permutations and combinations
unit: counting-logic
visuals: photo:Rule of product | links
sources: Lotto 6/49, Wikipedia => https://en.wikipedia.org/wiki/Lotto_6/49 ;; Pigeonhole principle, Wikipedia => https://en.wikipedia.org/wiki/Pigeonhole_principle ;; Lottery mathematics, Wikipedia => https://en.wikipedia.org/wiki/Lottery_mathematics
---

## Why it matters

In this lesson: the multiplication principle, permutations, combinations, the pigeonhole principle, inclusion-exclusion and the binomial theorem.

Counting is the base of probability, passwords, scheduling and computer science. If you can count the possible outcomes correctly, you can work out your real odds in a lottery, how strong a PIN is, or how long a brute-force search would take.

## The basic idea

Most counting problems reduce to one question: does order matter, or not?

The **multiplication principle** says that if one choice can be made in m ways and a second in n ways, the pair can be made in m × n ways. Three shirts and four pairs of pants give 3 × 4 = 12 outfits. A **permutation** is an ordered arrangement. Lining up n different items gives n! ("n factorial") orders: 4 books can be shelved in 4 × 3 × 2 × 1 = 24 ways, because each position has one fewer choice. A **combination** is a selection where order does not matter. Choosing r items from n gives n! ÷ (r!(n − r)!), written C(n, r) or "n choose r." Choosing 2 people from 5 gives C(5, 2) = 10.

Three more tools round out the kit. The **pigeonhole principle** says that if you put more items than boxes, some box holds at least two. **Inclusion-exclusion** counts a union by adding the sets and subtracting the overlap: |A ∪ B| = |A| + |B| − |A ∩ B|. The **binomial theorem** says the coefficients of (a + b)ⁿ are exactly C(n, 0), C(n, 1) and so on, the numbers in Pascal's triangle.

## How it works

A combination is a permutation with the repeated orderings divided out. If you pick 6 numbers in order from 49, there are 49 × 48 × 47 × 46 × 45 × 44 ways. But a ticket does not care about order, and each set of 6 numbers can be ordered 6! = 720 ways, so you divide by 720.

Example: Canada's Lotto 6/49, launched on June 12, 1982, asks you to choose 6 numbers from 1 to 49. The number of possible tickets is C(49, 6) = 49! ÷ (6! × 43!) = 10,068,347,520 ÷ 720 = 13,983,816. So one ticket has about a 1 in 14 million chance of matching all six in the Classic Draw. If you bought one ticket a week, you would expect to wait about 13,983,816 ÷ 52, or roughly 269,000 years, to match all six.

## Watch out for

The most common mistake is using permutations when order does not matter, which overcounts. Ask yourself: if I swap two of the chosen items, is it a different outcome? For a race podium (gold, silver, bronze), yes, so use permutations. For a committee or a lottery ticket, no, so use combinations.

## Questions

Type: short
Q: A café offers 4 sandwiches and 3 drinks. How many sandwich-and-drink combos are possible?
A: 12
Choices: 7 ; 24 ; 64
Why: By the multiplication principle, 4 × 3 = 12.

Type: short
Q: In how many orders can 5 different books stand on a shelf?
A: 120
Choices: 25 ; 60 ; 720
Why: 5! = 5 × 4 × 3 × 2 × 1 = 120.

Type: short
Q: How many ways can you choose 2 people from 5 to form a team, when order does not matter?
A: 10
Choices: 20 ; 25 ; 5
Why: C(5, 2) = 5! ÷ (2! × 3!) = 10.

Type: short
Q: How many possible tickets are there in Lotto 6/49?
A: 13,983,816
Also: about 14 million ; 13983816
Choices: 10,068,347,520 ; 1,906,884 ; 49 million
Why: C(49, 6) divides the ordered count by 6! = 720, because order does not matter.

Type: short
Q: A drawer holds socks in 3 colours. How many socks must you pull out to be sure of a matching pair?
A: 4
Choices: 2 ; 3 ; 6
Why: With 3 colours as boxes, the fourth sock must repeat a colour: the pigeonhole principle.

Type: short
Q: In a class, 18 students play hockey, 12 play soccer and 5 play both. How many play at least one?
A: 25
Choices: 30 ; 35 ; 23
Why: Inclusion-exclusion: 18 + 12 − 5 = 25.

Type: short
Q: Which choice needs permutations rather than combinations?
A: Awarding gold, silver and bronze among 8 runners
Choices: Picking 3 toppings for a pizza ; Choosing a 4-person committee ; Filling out a lottery ticket
Why: Swapping gold and silver gives a different result, so order matters.
