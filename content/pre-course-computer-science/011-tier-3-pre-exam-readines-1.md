---
id: tier-3-pre-exam-readines-1
title: Small mistakes that add up: rounding, boundaries and picking a sort
unit: tier-3-pre-exam-readines
visuals: photo:Floating-point arithmetic | links
sources: Vancouver Stock Exchange, Wikipedia => https://en.wikipedia.org/wiki/Vancouver_Stock_Exchange ;; Binary search, Wikipedia => https://en.wikipedia.org/wiki/Binary_search ;; Quicksort, Wikipedia => https://en.wikipedia.org/wiki/Quicksort ;; Merge sort, Wikipedia => https://en.wikipedia.org/wiki/Merge_sort
---

## Why it matters

In this lesson: binary search, sorting trade-offs, floating point and off-by-one errors.

Exams love these four because they separate people who memorized a definition from people who can use it. Real systems punish them as well. A Canadian stock exchange once published a wrong index for almost two years because of what happened after the third decimal place.

## The basic idea

**Binary search** halves a sorted list with every look, for O(log n) steps. The hard part is the edges. An **off-by-one error** runs one step too many or too few, usually because it is unclear whether the end of a range is included. Pick one rule and keep it. In Python, `range(0, 5)` includes 0 and excludes 5, so it has 5 − 0 = 5 items.

**Sorting** involves trade-offs. **Merge sort** always takes O(n log n) time, but normally needs extra memory about the size of the list. It is also **stable**, meaning equal items keep their original order. **Quicksort** averages O(n log n) and can fall to O(n²) when it keeps choosing bad dividing values. In practice it is often quicker, because it works inside the original array and makes good use of the CPU's cache, the small, fast memory beside the processor.

**Floating point** is how computers store most decimals. It has a fixed number of binary digits, so values such as 0.1 are rounded to the nearest one available. That is why `0.1 + 0.2` gives `0.30000000000000004`.

## How it works

Example: In January 1982 the Vancouver Stock Exchange started a new index at 1000. It was recalculated about 3,000 times a day, and each time the result was cut off after three decimal places instead of being rounded. Cutting off always goes down. The loss averages about half of 0.001 each time, so you can estimate the damage: 0.0005 × 3,000 × about 20 trading days is 30 points a month. The actual figure was around 25. In November 1983 the index stood at 524.811. When it was recalculated properly over the weekend of November 25 to 28, it jumped to 1098.892.

Rounding to the nearest value would have pushed the index up about as often as down, and the errors would mostly have cancelled out. The bug was not a single big mistake. It was a tiny one, always in the same direction, repeated more than a million times.

Binary search has its own quiet trap. In languages with fixed-size integers, such as Java or C, `(low + high) / 2` can overflow on a very large array. Jon Bentley's version in the 1986 book *Programming Pearls* had this flaw for more than twenty years. The fix is `low + (high - low) / 2`.

## Watch out for

Never test two floating-point numbers with `==`. Ask whether they are close enough, for example with Python's `math.isclose(a, b)`. For money, count whole cents or use a decimal type. And don't judge a sort by its worst case alone, or by its average alone: ask how large the data is, whether it is nearly sorted already, and whether memory is tight.

## Questions

Type: short
Q: What went wrong with the Vancouver Stock Exchange index?
A: Each update was cut off at three decimals instead of rounded
Also: truncation ; it was truncated
Choices: It counted some shares twice ; It added a zero to every price ; It was updated only once a month
Why: Cutting off always lowers the value, so the errors piled up in one direction.

Type: short
Q: Why would rounding to the nearest value have avoided most of the error?
A: Errors up and down would mostly cancel out
Also: rounding errors cancel
Choices: Rounding stores more decimals ; Rounding happens less often ; Rounding makes the numbers whole
Why: An error is most dangerous when it always points the same way.

Type: short
Q: How many items does Python's range(3, 10) include?
A: 7
Also: seven
Choices: 6 ; 8 ; 10
Why: The end is excluded, so the count is 10 minus 3.

Type: short
Q: Which sort guarantees O(n log n) even in its worst case?
A: Merge sort
Also: mergesort
Choices: Quicksort ; Bubble sort ; Insertion sort
Why: Merge sort always splits the list in half, whatever the data looks like.

Type: short
Q: What does it mean for a sort to be stable?
A: Equal items keep their original order
Also: ties stay in order
Choices: It never crashes ; It always takes the same time ; It uses no extra memory
Why: Stability lets you sort by name, then by grade, and keep names in order within each grade.

Type: short
Q: In Java or C, why write low + (high - low) / 2 for the midpoint?
A: Adding low and high directly can overflow on a huge array
Also: to avoid integer overflow
Choices: It gives a more exact decimal ; It keeps the list sorted ; It makes the search O(1)
Why: The sum can exceed the largest value the integer type can hold.

Type: short
Q: How should you compare two floating-point results?
A: Check that they are close enough
Also: use a tolerance ; math.isclose
Choices: Use == ; Turn both into strings ; Compare only the first digit
Why: Tiny rounding differences make exact equality unreliable.

Type: explain
Q: Quicksort has a worse worst case than merge sort, so why do many libraries build on it?
Model: Its bad case is rare when the dividing values are chosen well, and on average both take O(n log n) steps. Quicksort works within the original array, so it needs little extra memory and uses the CPU cache well, which often makes it faster in real time.
Why: Big-O hides constant factors and memory use, and both matter in practice.
