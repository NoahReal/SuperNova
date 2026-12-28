---
id: extra-depth-ii-1
title: Sets, complements, power sets and the rules of sum and product
unit: extra-depth-ii
visuals: photo:Intersection | links
sources: How Many Canadian Provinces/Territories Are Landlocked?, WorldAtlas => https://worldatlas.com/articles/how-many-canadian-provinces-territories-are-landlocked.html ;; Power set, Wikipedia => https://en.wikipedia.org/wiki/Power_set ;; Power set, MathWorld => https://mathworld.wolfram.com/PowerSet.html
---

## Why it matters

In this lesson: sets, intersection, complement, cardinality, power sets, inclusion-exclusion, the rule of product and the rule of sum.

Set language is how databases filter records, how search engines combine keywords, and how probability defines events. A query such as "customers in Ontario who bought in 2025 but not in 2026" is a set expression, and counting its result relies on the rules in this lesson.

## The basic idea

A set is a collection of distinct objects, and every operation builds a new set from old ones.

The **union** A ∪ B holds everything in A or B; the **intersection** A ∩ B holds what is in both. The **complement** of A holds everything in the chosen universe U that is not in A, so it only makes sense once U is fixed. **Cardinality** |A| is the number of elements, with duplicates counted once. The **power set** of A is the set of all its subsets, including the empty set and A itself. A set with n elements has 2ⁿ subsets, because each element is independently either in or out.

Two counting rules sit underneath. The **rule of product**: if a task is a sequence of steps with m and n options, there are m × n outcomes. The **rule of sum**: if a task is done in one of two non-overlapping ways, with m and n options, there are m + n outcomes. When the ways do overlap, use **inclusion-exclusion**: |A ∪ B| = |A| + |B| − |A ∩ B|.

## How it works

Example: Let the universe U be Canada's 13 provinces and territories. Let A be those with a land border with the United States: British Columbia, Alberta, Saskatchewan, Manitoba, Ontario, Quebec, New Brunswick and Yukon, which borders Alaska, so |A| = 8. Let B be those with an ocean coastline, counting Hudson Bay: every one except the landlocked Alberta and Saskatchewan, so |B| = 11. The intersection A ∩ B is British Columbia, Manitoba, Ontario, Quebec, New Brunswick and Yukon, so |A ∩ B| = 6. Inclusion-exclusion gives |A ∪ B| = 8 + 11 − 6 = 13. The union is all of U, so the complement of A ∪ B is empty: every province and territory touches either the United States or the sea. The power set of U has 2¹³ = 8,192 subsets.

## Watch out for

The power set has 2ⁿ elements, not n². For n = 3 the difference is small (8 against 9), but for n = 10 it is 1,024 against 100. And remember the rule of sum needs disjoint options; adding overlapping sets without subtracting double counts.

## Questions

Type: short
Q: If A = {a, b, c} and B = {b, c, d}, what is A ∩ B?
A: {b, c}
Choices: {a, b, c, d} ; {a, d} ; {a}
Why: The intersection keeps elements found in both sets.

Type: short
Q: The universe is {1, 2, 3, 4, 5} and A = {1, 3, 5}. What is the complement of A?
A: {2, 4}
Choices: {1, 3, 5} ; the empty set ; {1, 2, 3, 4, 5}
Why: The complement holds everything in the universe not in A.

Type: short
Q: What is the cardinality of {red, blue, red, green}?
A: 3
Choices: 4 ; 2 ; 8
Why: A set counts each distinct element once.

Type: short
Q: How many subsets does a set of 10 elements have?
A: 1,024
Also: 1024 ; 2^10
Choices: 100 ; 20 ; 512
Why: Each element is in or out, giving 2¹⁰ = 1,024.

Type: short
Q: Of Canada's 13 provinces and territories, 8 border the US, 11 have ocean coast and 6 do both. How many do at least one?
A: 13
Choices: 19 ; 25 ; 11
Why: Inclusion-exclusion: 8 + 11 − 6 = 13, all of them.

Type: short
Q: A menu has 3 soups and 5 salads, and you order exactly one item. How many choices?
A: 8
Choices: 15 ; 2 ; 35
Why: The rule of sum adds disjoint options: 3 + 5.

Type: short
Q: A PIN uses 4 digits, each 0 to 9. How many PINs are possible?
A: 10,000
Also: 10000
Choices: 40 ; 5,040 ; 1,000
Why: The rule of product: 10 × 10 × 10 × 10.

Type: explain
Q: Why does a set with n elements have exactly 2ⁿ subsets?
Model: Building a subset means making one yes-or-no decision for each element: include it or leave it out. There are n independent decisions with 2 options each, so the rule of product gives 2 × 2 × ... × 2 = 2ⁿ. The all-no choice is the empty set and the all-yes choice is the set itself.
Why: The power set count is the rule of product in disguise.
