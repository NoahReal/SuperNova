"""Maths Foundations: 34 lessons, from place value to Pythagoras. Each lesson has generated practice problems."""
import os, sys, glob
sys.path.insert(0, os.path.dirname(__file__))
from maths_lib import M, OUT
for f in glob.glob(os.path.join(OUT, '*.md')): os.remove(f)

# ---------------- Unit 1: whole numbers (Basic) ----------------
M('place', 'Place value and rounding', 'whole', ['numline:0,10,3,7'], [('Rounding', 'rounding')],
  "Every number you read, from a price to a population, uses place value. Rounding lets you estimate quickly and check whether an exact answer is sensible.",
  "In our number system, a digit's value depends on its place. In 4,725 the 4 means four thousands, the 7 seven hundreds, the 2 two tens and the 5 five ones. Each place is worth ten times the place to its right. To round, you keep a chosen place and decide whether to go up or stay, using the digit just to its right.",
  "Worked example: round 4,725 to the nearest hundred. The hundreds digit is 7. Look one place to the right: the tens digit is 2. Because 2 is less than 5, keep 7 and replace everything after it with zeros: 4,700. If you round to the nearest ten instead, the tens digit is 2 and the digit to its right is 5, so you round up: 4,730.",
  "Rounding is really asking which of two neighbours a number is closer to. On a number line, 4,725 sits between 4,700 and 4,800, nearer to 4,700. The rule \"5 or more rounds up\" decides the exact halfway case. Estimating with rounded numbers first, such as 4,700 + 3,300 = 8,000, tells you roughly what an exact answer should be.",
  "Looking at the wrong digit: always look one place to the right of the place you are rounding to. Another slip is changing digits to the left of the rounding place; only the rounding place can change, and only by one.",
  [dict(q='In 58,316, what is the value of the digit 8?', a='8,000', also=['8000', 'eight thousand'], ch=['800', '80,000'], why='The 8 is in the thousands place, so it is worth 8 thousands, or 8,000.'),
   dict(q='Which digit do you look at to round to the nearest hundred?', a='The tens digit', also=['tens', 'the tens digit', 'tens digit'], ch=['The hundreds digit', 'The ones digit'], why='You always look one place to the right of the place you are rounding to.')])

M('addsub', 'Adding and subtracting', 'whole', ['numline:0,12,4,9'], [('Adding', 'add-whole'), ('Subtracting', 'sub-whole')],
  "Adding and subtracting are the base of every budget, bill and bank balance. Doing them reliably by hand also builds the number sense you need for everything later.",
  "To add or subtract large numbers, line up the digits by place value and work one column at a time from the right. When a column adds to 10 or more, carry the extra ten to the next column. When a top digit is too small to subtract from, borrow one from the next column, which is worth ten in this one.",
  "Worked example: 3,486 + 2,757. Ones: 6 + 7 = 13, write 3, carry 1. Tens: 8 + 5 + 1 = 14, write 4, carry 1. Hundreds: 4 + 7 + 1 = 12, write 2, carry 1. Thousands: 3 + 2 + 1 = 6. Answer: 6,243. For 5,203 − 1,876: you cannot take 6 from 3, and the tens and hundreds are 0 and 2, so borrow across them. The answer is 3,327, and you can check by adding 3,327 + 1,876 = 5,203.",
  "Subtraction is the inverse of addition: whatever a − b is, adding b back must give a. That makes every subtraction easy to check. On a number line, adding moves right and subtracting moves left, which is the picture that later explains negative numbers.",
  "Misaligned columns, especially when the numbers have different lengths. Forgetting the carried 1. When borrowing, subtracting the smaller digit from the larger one regardless of which is on top.",
  [dict(q='How can you check the answer to a subtraction?', a='Add the answer to the number you subtracted; you should get the starting number', t='recall', also=['add it back', 'addition'], ch=['Subtract again', 'Multiply the two numbers'], why='Subtraction undoes addition, so adding back must return the original number.')],
  pre='place')

M('mult', 'Multiplication', 'whole', ['array:4x6'], [('Times tables', 'times-table'), ('Multiplying larger numbers', 'mult-multi')],
  "Multiplication is repeated addition made fast. It is behind area, prices, scaling a recipe and almost every formula in later maths.",
  "4 × 6 means 4 groups of 6, which is 24. An array of 4 rows and 6 columns shows it, and turning the array on its side shows 6 × 4 is the same. To multiply bigger numbers, split one of them into tens and ones, multiply each part, then add the results.",
  "Worked example: 47 × 36. Split 36 into 30 + 6. 47 × 30 = 1,410 and 47 × 6 = 282. Add them: 1,410 + 282 = 1,692. This is exactly what the column method does; it just writes the parts under each other.",
  "Multiplication is commutative (order does not matter: 4 × 6 = 6 × 4), associative (grouping does not matter) and distributes over addition: 47 × 36 = 47 × 30 + 47 × 6. The distributive law is the reason the splitting method works, and it returns in algebra as a(b + c) = ab + ac.",
  "Forgetting the zero when multiplying by a tens digit (47 × 30 is 1,410, not 141). Mixing up times-table facts: learning a few anchors such as 6 × 8 = 48 and 7 × 8 = 56 fixes most errors.",
  [dict(q='Which law lets you split 47 × 36 into 47 × 30 + 47 × 6?', a='The distributive law', also=['distributive', 'distributive property'], ch=['The commutative law', 'The associative law'], why='Multiplication distributes over addition: a(b + c) = ab + ac.')],
  pre='addsub')

M('div', 'Division and remainders', 'whole', ['array:3x7'], [('Long division', 'long-division')],
  "Division answers how many in each group, or how many groups. It is how you split a bill, work out a rate or find an average.",
  "Division is the inverse of multiplication: 84 ÷ 7 = 12 because 7 × 12 = 84. When a number does not divide exactly, what is left over is the remainder. Long division works digit by digit from the left: divide, multiply, subtract, bring down the next digit, and repeat.",
  "Worked example: 917 ÷ 4. 4 goes into 9 twice (8), leaving 1. Bring down 1 to make 11: 4 goes in twice (8), leaving 3. Bring down 7 to make 37: 4 goes in 9 times (36), leaving 1. Answer: 229 remainder 1. Check: 4 × 229 + 1 = 917.",
  "A remainder can be written three ways: 229 R 1, as a fraction 229 1/4, or as a decimal 229.25. Which one is right depends on the question: if 917 people need buses of 4 seats, you need 230 buses, because the leftover person still needs a seat.",
  "Forgetting to bring down a digit, or writing a remainder bigger than the divisor (that means the division step was too small). Dividing by zero has no answer: no number times 0 gives a non-zero number.",
  [dict(q='Why can you not divide by zero?', a='No number multiplied by zero gives a non-zero number, so there is no answer', t='recall', also=['no answer', 'undefined'], ch=['Because the answer is always zero', 'Because zero is not a number'], why='Division asks what times the divisor gives the number; with a divisor of 0 nothing works.'),
   dict(q='917 ÷ 4 = 229 R 1. How else can the answer be written as a mixed number?', a='229 1/4', also=['229 and 1/4', '229.25'], ch=['229 1/9', '229 4/1'], why='The remainder 1 is out of the divisor 4, so it is 1/4.')],
  pre='mult')

# ---------------- Unit 2: negatives, order and powers (Basic) ----------------
M('negatives', 'Negative numbers', 'signed', ['numline:-6,6,-4,3'], [('Adding and subtracting negatives', 'integers-add')],
  "Temperatures below zero, debts, depths below sea level and losses are all negative numbers. Every later topic in algebra uses them.",
  "Negative numbers sit to the left of zero on the number line. Adding a positive number moves right; adding a negative number moves left. Subtracting a number is the same as adding its opposite, so 5 − (−3) = 5 + 3 = 8.",
  "Worked example: −4 + 7. Start at −4 and move 7 to the right: you land on 3. Worked example: 2 − 9. Start at 2 and move 9 to the left: −7. Worked example: −6 − (−10) = −6 + 10 = 4.",
  "Every number has an opposite the same distance from zero on the other side, and a number plus its opposite is 0. Thinking of subtraction as adding the opposite turns every problem into an addition, which is why 'minus a minus' becomes a plus.",
  "Treating −7 as smaller in size than −2: on the number line −7 is further left, so it is less, even though 7 is bigger than 2. Dropping a negative sign partway through a calculation.",
  [dict(q='Which is greater: −7 or −2?', a='−2', also=['-2'], ch=['−7', 'They are equal'], why='−2 is further right on the number line, so it is greater.'),
   dict(q='What is 5 − (−3)?', a='8', ch=['2', '−8'], why='Subtracting −3 is the same as adding 3: 5 + 3 = 8.')],
  pre='addsub')

M('negmult', 'Multiplying and dividing negatives', 'signed', ['numline:-6,6,-6,6'], [('Signs in multiplication and division', 'integers-mult')],
  "The sign rules appear in every algebra problem. Knowing them by heart prevents the most common errors in equations.",
  "Multiply or divide the sizes as usual, then decide the sign. If the two signs are the same, the answer is positive. If they are different, the answer is negative. So 3 × (−4) = −12, (−3) × (−4) = 12, and −20 ÷ 5 = −4.",
  "Worked example: (−6) × 7. Sizes: 6 × 7 = 42. Signs differ, so the answer is −42. Worked example: (−48) ÷ (−8). Sizes: 48 ÷ 8 = 6. Signs are the same, so the answer is +6.",
  "Why is negative times negative positive? Follow the pattern: (−3) × 2 = −6, (−3) × 1 = −3, (−3) × 0 = 0. Each step adds 3, so (−3) × (−1) = 3 and (−3) × (−2) = 6. The rules are not arbitrary; they keep multiplication consistent.",
  "Using the addition rule ('bigger number decides the sign') for multiplication. With three or more negatives, count them: an even number of negatives gives a positive, an odd number gives a negative.",
  [dict(q='What is the sign of a product of two negative numbers?', a='Positive', also=['positive', '+'], ch=['Negative', 'It depends on their size'], why='Same signs give a positive result.')],
  pre='negatives')

M('orderops', 'The order of operations', 'signed', ['array:2x5'], [('Order of operations', 'order-ops')],
  "Without an agreed order, 2 + 3 × 4 could mean 20 or 14. The order of operations makes every expression mean one thing, which calculators, spreadsheets and code all rely on.",
  "Work in this order: brackets first, then exponents, then multiplication and division from left to right, then addition and subtraction from left to right. It is often remembered as BEDMAS or PEMDAS. So 2 + 3 × 4 = 2 + 12 = 14.",
  "Worked example: 18 ÷ (5 − 2) + 4². Brackets: 5 − 2 = 3. Exponents: 4² = 16. Division: 18 ÷ 3 = 6. Addition: 6 + 16 = 22.",
  "Multiplication and division are equal partners, so you do them left to right, and the same for addition and subtraction: 12 ÷ 3 × 2 = 4 × 2 = 8, not 12 ÷ 6. Brackets let you override the order whenever you need to, which is why formulas are full of them.",
  "Doing all multiplication before any division (or all addition before subtraction) instead of left to right. Typing an expression into a calculator without brackets when the order matters, such as (3 + 5) ÷ 2.",
  [dict(q='What is 2 + 3 × 4?', a='14', ch=['20', '24'], why='Multiplication comes before addition: 3 × 4 = 12, then 2 + 12 = 14.'),
   dict(q='What is 12 ÷ 3 × 2?', a='8', ch=['2', '6'], why='Division and multiplication are done left to right: 12 ÷ 3 = 4, then 4 × 2 = 8.')],
  pre='mult')

M('powers', 'Exponents and square roots', 'signed', ['array:5x5'], [('Exponents', 'exponents'), ('Square roots', 'square-roots')],
  "Exponents describe growth, from compound interest to population and computing power. Square roots undo squaring and appear in geometry and statistics.",
  "An exponent says how many times to multiply a number by itself: 2⁵ = 2 × 2 × 2 × 2 × 2 = 32. A number squared is that number times itself, like the area of a square. The square root asks the reverse question: which number squared gives this? √49 = 7 because 7² = 49.",
  "Worked example: 3⁴ = 3 × 3 × 3 × 3 = 81. Worked example: √144 = 12, since 12 × 12 = 144. Knowing the squares up to 15² = 225 makes most square roots instant.",
  "Exponent rules follow from the meaning: 2³ × 2⁴ = 2⁷ because you are multiplying seven 2s, and any number to the power 0 is 1. Square roots of numbers that are not perfect squares, like √2 ≈ 1.414, go on forever without repeating; they are irrational numbers.",
  "Reading 3⁴ as 3 × 4 = 12. Thinking −3² is 9: by the order of operations it means −(3²) = −9, while (−3)² = 9.",
  [dict(q='What is 2⁵?', a='32', ch=['10', '25'], why='2 multiplied by itself five times: 2 × 2 × 2 × 2 × 2 = 32.'),
   dict(q='What is any non-zero number to the power 0?', a='1', also=['one'], ch=['0', 'The number itself'], why='Dividing equal powers, like 2³ ÷ 2³, gives 2⁰, and anything divided by itself is 1.')],
  pre='orderops')

M('absval', 'Absolute value', 'signed', ['numline:-8,8,-5,5'], [('Absolute value', 'absolute-value')],
  "Absolute value measures size without direction: how far, how much error, how big a change. It is used in distances, tolerances and statistics.",
  "The absolute value of a number is its distance from zero on the number line, written with bars: |−5| = 5 and |5| = 5. A distance cannot be negative, so an absolute value is never negative.",
  "Worked example: |−9| + |4| = 9 + 4 = 13. Worked example: the distance between −3 and 5 on the number line is |5 − (−3)| = |8| = 8.",
  "The distance between any two numbers a and b is |a − b|, which works whichever order you subtract in. That idea scales up to measuring error: the difference between a guess and the true value, ignoring whether it was too high or too low.",
  "Thinking absolute value 'removes all minus signs' inside a calculation: |3 − 8| = |−5| = 5, not 3 + 8. Work out what is inside the bars first.",
  [dict(q='What is |−12|?', a='12', ch=['−12', '0'], why='−12 is 12 units from zero.')],
  pre='negatives')

# ---------------- Unit 3: factors and primes (Basic) ----------------
M('primes', 'Factors, multiples and primes', 'factors', ['array:3x4'], [('Prime or not', 'prime-or-not')],
  "Factors and primes are the building blocks of numbers. They are the key to simplifying fractions and, at a higher level, to the encryption that protects online banking.",
  "A factor of a number divides it exactly: the factors of 12 are 1, 2, 3, 4, 6 and 12. A multiple is what you get by multiplying it: the multiples of 12 are 12, 24, 36 and so on. A prime number has exactly two factors, 1 and itself: 2, 3, 5, 7, 11, 13 and so on. 1 is not prime.",
  "Worked example: is 91 prime? Test the primes up to √91 ≈ 9.5: 2, 3, 5 and 7. 91 ÷ 7 = 13, so 91 = 7 × 13 and it is not prime. Worked example: the prime factorisation of 60 is 2 × 2 × 3 × 5.",
  "Every whole number above 1 breaks into primes in exactly one way, the fundamental theorem of arithmetic. You only need to test divisors up to the square root, because any factor above it pairs with one below it.",
  "Calling 1 prime, or 2 not prime (2 is the only even prime). Assuming a number like 51 is prime because it is odd: 51 = 3 × 17.",
  [dict(q='Is 1 a prime number?', a='No', also=['no'], ch=['Yes'], why='A prime has exactly two factors; 1 has only one.'),
   dict(q='What is the only even prime number?', a='2', also=['two'], ch=['4', '0'], why='Every other even number has 2 as a factor.')],
  pre='div')

M('gcflcm', 'Greatest common factor and least common multiple', 'factors', ['array:4x6'], [('Greatest common factor', 'gcf'), ('Least common multiple', 'lcm')],
  "The GCF simplifies fractions and splits things into equal groups; the LCM finds common denominators and tells you when repeating events line up.",
  "The greatest common factor (GCF) of two numbers is the largest number that divides both: the GCF of 24 and 36 is 12. The least common multiple (LCM) is the smallest number both divide into: the LCM of 4 and 6 is 12.",
  "Worked example: GCF of 18 and 30. Factors of 18: 1, 2, 3, 6, 9, 18. Factors of 30: 1, 2, 3, 5, 6, 10, 15, 30. The largest shared one is 6. Worked example: LCM of 8 and 12. Multiples of 12: 12, 24. 24 is also a multiple of 8, so the LCM is 24.",
  "A shortcut links them: LCM(a, b) = a × b ÷ GCF(a, b). For 8 and 12, 96 ÷ 4 = 24. If buses leave every 8 and 12 minutes, they leave together every 24 minutes, which is the LCM in real life.",
  "Mixing the two up: the GCF is never bigger than the smaller number, and the LCM is never smaller than the larger one. Multiplying the numbers and calling that the LCM: it is a common multiple, but not always the least.",
  [dict(q='What is the least common multiple of 4 and 6?', a='12', ch=['24', '2'], why='12 is the smallest number that both 4 and 6 divide into.')],
  pre='primes')

# ---------------- Unit 4: fractions (Moderate) ----------------
M('fracs', 'What a fraction is', 'fractions', ['fracbar:3/4;6/8'], [('Simplifying fractions', 'frac-simplify')],
  "Fractions are everywhere: recipes, measurements, probabilities and shares of money. Understanding them is the biggest single step from arithmetic to algebra.",
  "A fraction a/b means a parts out of b equal parts. The bottom number, the denominator, says how many equal parts make a whole; the top, the numerator, says how many you have. Equivalent fractions name the same amount: 3/4 = 6/8, because both shade the same length. To simplify, divide the top and bottom by their greatest common factor.",
  "Worked example: simplify 18/24. The GCF of 18 and 24 is 6. 18 ÷ 6 = 3 and 24 ÷ 6 = 4, so 18/24 = 3/4. Multiplying top and bottom by the same number works the other way: 3/4 = 9/12.",
  "A fraction is also a division: 3/4 means 3 ÷ 4 = 0.75. That is why fractions, decimals and percents are three ways of writing the same number. On a number line, 3/4 sits three quarters of the way from 0 to 1.",
  "Adding or subtracting the same number to top and bottom (that changes the value; only multiplying or dividing keeps it). Thinking a bigger denominator means a bigger fraction: 1/8 is smaller than 1/4.",
  [dict(q='Which is larger, 1/8 or 1/4?', a='1/4', ch=['1/8', 'They are equal'], why='Quarters are bigger pieces than eighths.'),
   dict(q='What do you divide by to simplify a fraction fully?', a='The greatest common factor of the top and bottom', t='recall', also=['GCF', 'greatest common factor'], ch=['The denominator', 'The smallest prime'], why='Dividing by the GCF reduces the fraction to lowest terms in one step.')],
  pre='gcflcm')

M('mixed', 'Mixed numbers and improper fractions', 'fractions', ['fracbar:4/4;3/4'], [('Converting mixed numbers', 'mixed-numbers')],
  "Measurements like 2 3/4 cups or 1 1/2 hours use mixed numbers. Converting them to improper fractions is the first step in calculating with them.",
  "An improper fraction has a top bigger than its bottom, like 11/4. A mixed number writes the same amount as a whole number plus a fraction: 11/4 = 2 3/4. To convert a mixed number, multiply the whole number by the denominator, add the numerator, and keep the denominator.",
  "Worked example: 3 2/5 as an improper fraction: 3 × 5 = 15, plus 2 is 17, so 17/5. Worked example: 23/6 as a mixed number: 23 ÷ 6 = 3 remainder 5, so 3 5/6.",
  "Improper fractions are easier for calculating; mixed numbers are easier for picturing. Converting back and forth is just division with a remainder, which you met in long division.",
  "Adding the whole number to the numerator without multiplying first (3 2/5 is not 5/5). Changing the denominator when converting: it stays the same.",
  [dict(q='Write 2 1/3 as an improper fraction.', a='7/3', ch=['3/3', '5/3'], why='2 × 3 = 6, plus 1 is 7, over 3.')],
  pre='fracs')

M('fracadd', 'Adding and subtracting fractions', 'fractions', ['fracbar:1/2;1/3;5/6'], [('Adding and subtracting fractions', 'frac-add')],
  "You cannot add halves and thirds until they are the same size of piece. Common denominators are the idea behind this, and behind adding algebraic fractions later.",
  "Fractions can only be added or subtracted when their denominators match. Find a common denominator, usually the least common multiple, rewrite each fraction, then add or subtract the numerators and keep the denominator. Simplify at the end.",
  "Worked example: 1/2 + 1/3. The LCM of 2 and 3 is 6. 1/2 = 3/6 and 1/3 = 2/6. Add the numerators: 3/6 + 2/6 = 5/6. Worked example: 3/4 − 1/6. Common denominator 12: 9/12 − 2/12 = 7/12.",
  "The fraction bars show why: halves and thirds are different-sized pieces, so you cut both into sixths, which fit both. For mixed numbers, convert to improper fractions first, or add the whole numbers and the fractions separately.",
  "Adding the denominators: 1/2 + 1/3 is not 2/5. Forgetting to rewrite the numerator when changing the denominator.",
  [dict(q='Why is 1/2 + 1/3 not 2/5?', a='You can only add numerators once the pieces are the same size; the common denominator is 6, giving 5/6', t='recall', also=['common denominator', '5/6'], ch=['Because 2/5 is not simplified', 'Because you should multiply instead'], why='Halves and thirds are different-sized pieces; rewriting both as sixths makes them comparable.')],
  pre='mixed')

M('fracmult', 'Multiplying and dividing fractions', 'fractions', ['fracbar:2/3;1/3'], [('Multiplying and dividing fractions', 'frac-mult')],
  "Taking a fraction of an amount, scaling a recipe or working out how many portions fit uses multiplying and dividing fractions.",
  "To multiply fractions, multiply the tops and multiply the bottoms: 2/3 × 3/4 = 6/12 = 1/2. To divide by a fraction, multiply by its reciprocal (flip it upside down): 2/3 ÷ 1/4 = 2/3 × 4/1 = 8/3.",
  "Worked example: 3/5 × 10/21. Multiply across: 30/105, which simplifies to 2/7. Cancelling first is faster: the 5 and 10 share 5, and the 3 and 21 share 3, leaving 1/1 × 2/7 = 2/7. Worked example: 3/4 ÷ 3/8 = 3/4 × 8/3 = 24/12 = 2.",
  "'Of' means multiply: 2/3 of 3/4 is 2/3 × 3/4. Dividing by a fraction less than 1 gives a bigger answer, because you are asking how many small pieces fit: 3/4 ÷ 3/8 = 2 means two three-eighths fit into three quarters.",
  "Finding a common denominator before multiplying (not needed). Flipping the wrong fraction when dividing: only the second one, the divisor, is flipped.",
  [dict(q='What do you do to divide by a fraction?', a='Multiply by its reciprocal', also=['flip it and multiply', 'multiply by the reciprocal', 'reciprocal'], ch=['Divide the tops and bottoms', 'Find a common denominator'], why='Dividing by a/b is the same as multiplying by b/a.')],
  pre='fracadd')

# ---------------- Unit 5: decimals and percents (Moderate) ----------------
M('decimals', 'Decimals', 'percents', ['numline:0,3,1,2'], [('Decimal arithmetic', 'dec-ops')],
  "Money, measurements and almost every calculator answer use decimals. Handling them confidently is essential for daily life and finance.",
  "Decimals extend place value to the right of the point: tenths, hundredths, thousandths. 3.47 means 3 ones, 4 tenths and 7 hundredths. To add or subtract, line up the decimal points. To multiply, multiply as whole numbers, then count the total decimal places in the two numbers and place the point that many places from the right.",
  "Worked example: 12.5 + 3.75: write 12.50 + 3.75 = 16.25. Worked example: 0.6 × 0.07: 6 × 7 = 42, and there are 1 + 2 = 3 decimal places, so 0.042.",
  "Multiplying or dividing by 10, 100 or 1,000 moves the digits that many places: 3.47 × 100 = 347. To divide by a decimal, multiply both numbers by 10 until the divisor is whole: 4.5 ÷ 0.3 = 45 ÷ 3 = 15.",
  "Lining up the last digits instead of the decimal points. Thinking 0.25 is bigger than 0.3 because it has more digits: write 0.3 as 0.30 and compare.",
  [dict(q='Which is larger: 0.3 or 0.25?', a='0.3', ch=['0.25', 'They are equal'], why='0.3 = 0.30, which is more than 0.25.'),
   dict(q='What is 3.47 × 100?', a='347', ch=['34.7', '3.4700'], why='Multiplying by 100 moves each digit two places to the left.')],
  pre='fracs')

M('fdp', 'Fractions, decimals and percents', 'percents', ['fracbar:1/4;25/100'], [('Converting', 'fdp-convert')],
  "Prices, statistics, grades and interest rates switch between fractions, decimals and percents. Moving between them fluently is one of the most useful everyday maths skills.",
  "Percent means 'out of 100'. To turn a fraction into a decimal, divide the top by the bottom. To turn a decimal into a percent, multiply by 100. To turn a percent into a fraction, write it over 100 and simplify. So 3/8 = 0.375 = 37.5%.",
  "Worked example: 7/20 as a percent: 7 ÷ 20 = 0.35, then × 100 = 35%. Worked example: 64% as a fraction: 64/100 = 16/25.",
  "Some pairs are worth memorising: 1/2 = 50%, 1/4 = 25%, 3/4 = 75%, 1/5 = 20%, 1/8 = 12.5%, 1/3 ≈ 33.3%. Fractions with denominators that only contain 2s and 5s give decimals that end; others, like 1/3, repeat forever.",
  "Moving the decimal point the wrong way: 0.6 is 60%, not 6%. Writing 0.5% when you mean 50%.",
  [dict(q='What is 0.6 as a percent?', a='60%', also=['60', '60 percent'], ch=['6%', '0.6%'], why='Multiply by 100: 0.6 × 100 = 60%.'),
   dict(q='What fraction is 25%?', a='1/4', ch=['1/25', '2/5'], why='25/100 simplifies to 1/4.')],
  pre='decimals')

M('pctof', 'Percent of a number', 'percents', ['fracbar:15/100'], [('Percent of a number', 'percent-of')],
  "Sales, taxes, tips and test scores all ask for a percent of an amount.",
  "To find a percent of a number, turn the percent into a decimal and multiply: 15% of 80 = 0.15 × 80 = 12. Mental shortcuts help: 10% is one tenth (move the point one place), 5% is half of 10%, and 1% is one hundredth.",
  "Worked example: a 15% tip on $64. 10% is $6.40 and 5% is $3.20, so 15% is $9.60. Worked example: sales tax of 15% on $240 is 0.15 × 240 = $36, for a total of $276.",
  "To find the whole from a part, divide: if 30 is 20% of a number, the number is 30 ÷ 0.20 = 150. To find what percent one number is of another, divide and multiply by 100: 18 out of 24 is 18 ÷ 24 × 100 = 75%.",
  "Adding a percent to the wrong base, or multiplying by 15 instead of 0.15. Confusing 'what is 20% of 50' (10) with 'what percent of 50 is 20' (40%).",
  [dict(q='What is 10% of 350?', a='35', ch=['3.5', '350'], why='10% is one tenth: 350 ÷ 10 = 35.')],
  pre='fdp')

M('pctchange', 'Percent change', 'percents', ['numline:0,10,4,6'], [('Percent change', 'percent-change')],
  "News, prices and investments are reported as percent changes: inflation, discounts, growth. Knowing how they work protects you from misleading numbers.",
  "Percent change = (new − old) ÷ old × 100. A positive result is an increase, a negative one a decrease. The base is always the original, old value.",
  "Worked example: a price rises from $40 to $46. Change = 6. 6 ÷ 40 = 0.15, so a 15% increase. Worked example: from $80 to $60, change = −20, and −20 ÷ 80 = −0.25, a 25% decrease.",
  "Percent changes do not simply add or cancel. A 50% drop followed by a 50% rise does not get you back: $100 → $50 → $75. That is because each percent is taken of a different base. The same idea drives compound interest.",
  "Dividing by the new value instead of the old one. Thinking that a 20% increase then a 20% decrease returns to the start.",
  [dict(q='A price falls 50% and then rises 50%. Is it back to the original?', a='No, it ends at 75% of the original', t='recall', also=['no', '75%'], ch=['Yes, exactly', 'It ends higher'], why='The 50% rise is taken of the smaller, halved price.')],
  pre='pctof')

M('interest', 'Simple interest', 'percents', ['numline:0,10,1,5,10'], [('Simple interest', 'simple-interest')],
  "Loans, savings and car payments all involve interest. Simple interest is the starting point for understanding how money grows and what borrowing costs.",
  "Simple interest is paid only on the original amount (the principal): I = P × r × t, where P is the principal, r the yearly rate as a decimal and t the number of years. The total at the end is P + I.",
  "Worked example: $2,000 at 4% for 3 years. I = 2,000 × 0.04 × 3 = $240, so the total is $2,240. Worked example: how long does $500 take to earn $100 at 5%? 100 = 500 × 0.05 × t, so t = 4 years.",
  "Compound interest pays interest on the interest too, so it grows faster: $2,000 at 4% compounded yearly for 3 years gives about $2,249.73. Over decades the gap becomes enormous, which is why early saving matters and why credit card debt grows so fast.",
  "Using 4 instead of 0.04 for the rate. Forgetting to convert months into years (6 months is 0.5 years).",
  [dict(q='In the formula I = P × r × t, what does P stand for?', a='The principal', also=['principal', 'the original amount'], ch=['The percent', 'The payment'], why='P is the original amount borrowed or invested.')],
  pre='pctof')

# ---------------- Unit 6: ratios and rates (Moderate) ----------------
M('ratios', 'Ratios', 'ratios', ['fracbar:2/5;3/5'], [('Sharing in a ratio', 'ratio-share')],
  "Ratios describe mixtures, maps, recipes and how things are split. They are the language of scaling things up and down.",
  "A ratio compares quantities: a ratio of 2:3 means for every 2 of one there are 3 of the other. Ratios simplify like fractions: 10:15 = 2:3. To share an amount in a ratio, add the parts to find the total number of parts, find the value of one part, then multiply.",
  "Worked example: share $150 in the ratio 2:3. Total parts: 5. One part: $150 ÷ 5 = $30. Shares: 2 × $30 = $60 and 3 × $30 = $90.",
  "A ratio of 2:3 means the first quantity is 2/5 of the total, not 2/3, because the whole is 5 parts. Map scales are ratios too: 1:50,000 means 1 cm on the map is 50,000 cm, or 500 m, in real life.",
  "Reading 2:3 as fractions 2/3 and 3/3 of the whole. Swapping the order: the ratio of boys to girls is not the ratio of girls to boys.",
  [dict(q='In a ratio of 2:3, what fraction of the total is the first part?', a='2/5', ch=['2/3', '3/5'], why='The whole has 2 + 3 = 5 parts, and the first is 2 of them.')],
  pre='fracs')

M('rates', 'Unit rates and best buys', 'ratios', ['numline:0,8,2,4,6'], [('Unit rates', 'unit-rate')],
  "Unit rates tell you which product is better value, how fast something is moving, or how much you earn per hour.",
  "A rate compares two different kinds of quantity, like dollars per item or kilometres per hour. A unit rate is the amount for one unit: divide the total by the number of units.",
  "Worked example: 6 cans cost $4.50, and 10 cans cost $7.20. Per can: $4.50 ÷ 6 = $0.75 and $7.20 ÷ 10 = $0.72. The 10-pack is the better buy. Worked example: 240 km in 3 hours is 80 km per hour.",
  "Speed, distance and time are linked by distance = speed × time, so knowing any two gives the third. Unit prices are printed on many shelf labels for exactly this comparison.",
  "Dividing the wrong way round (cans per dollar instead of dollars per can). Comparing rates measured in different units, such as per 100 g and per kilogram.",
  [dict(q='A car travels 180 km in 2 hours. What is its average speed?', a='90 km per hour', also=['90', '90 km/h'], ch=['360 km per hour', '45 km per hour'], why='Speed = distance ÷ time = 180 ÷ 2 = 90 km/h.')],
  pre='ratios')

M('proportion', 'Proportions', 'ratios', ['fracbar:3/4;9/12'], [('Solving proportions', 'proportion')],
  "Proportions scale recipes, convert currencies, read maps and solve 'if this, then that' problems.",
  "A proportion says two ratios are equal: 3/4 = x/12. To solve it, cross-multiply: 3 × 12 = 4 × x, so 36 = 4x and x = 9.",
  "Worked example: a recipe uses 2 cups of flour for 12 cookies. How much for 30 cookies? 2/12 = x/30, so 12x = 60 and x = 5 cups. Worked example: if 5 US dollars buy 7 Canadian dollars, 35 Canadian dollars cost 35 × 5/7 = 25 US dollars.",
  "Two quantities are directly proportional when doubling one doubles the other; the ratio stays constant. Not everything is: doubling the workers on a job halves the time, which is inverse proportion.",
  "Setting up the proportion with units mismatched, such as cups/cookies on one side and cookies/cups on the other. Assuming a relationship is proportional when it is not.",
  [dict(q='If y is directly proportional to x and x doubles, what happens to y?', a='It doubles', also=['doubles'], ch=['It halves', 'It stays the same'], why='In direct proportion the ratio y/x stays constant.')],
  pre='rates')

# ---------------- Unit 7: expressions and equations (Advanced) ----------------
M('expressions', 'Expressions and substitution', 'algebra', ['numline:-5,5,2'], [('Evaluating expressions', 'evaluate-expr')],
  "Algebra uses letters for numbers so one formula can describe every case, from a phone plan to physics.",
  "A variable is a letter that stands for a number. An expression combines numbers and variables, like 3x + 5. To evaluate it, substitute the value of the variable and follow the order of operations. 3x means 3 × x, and x² means x × x.",
  "Worked example: evaluate 2x² − 3x + 1 when x = −2. Substitute: 2(−2)² − 3(−2) + 1. Exponent first: (−2)² = 4, so 2 × 4 = 8. Then −3 × −2 = +6. Total: 8 + 6 + 1 = 15.",
  "Like terms have the same variable part and can be combined: 3x + 5x = 8x, but 3x + 5x² cannot be combined. Simplifying expressions this way is the first step in solving equations.",
  "Forgetting brackets when substituting a negative number: −2² is −4, but (−2)² is 4. Treating 3x as 3 + x.",
  [dict(q='What does 3x mean?', a='3 times x', also=['3 × x', 'three times x', '3 multiplied by x'], ch=['3 plus x', '3 to the power x'], why='A number written next to a variable means multiplication.'),
   dict(q='Simplify 4x + 3 + 2x.', a='6x + 3', also=['6x+3', '3 + 6x'], ch=['9x', '6x + 3x'], why='Combine like terms: 4x + 2x = 6x; the 3 stays.')],
  pre='orderops')

M('onestep', 'One-step equations', 'algebra', ['numline:0,12,7'], [('One-step equations', 'eq-one-step')],
  "Solving equations is the central skill of algebra. Every formula you rearrange later uses this one idea.",
  "An equation says two things are equal, like a balanced scale. To find the unknown, do the opposite operation to both sides so the scale stays balanced. Addition undoes subtraction, and multiplication undoes division.",
  "Worked example: x + 9 = 15. Subtract 9 from both sides: x = 6. Worked example: 4x = 28. Divide both sides by 4: x = 7. Worked example: x/5 = 3. Multiply both sides by 5: x = 15.",
  "Checking is built in: substitute your answer back. 6 + 9 = 15, so x = 6 is right. The balance idea, doing the same to both sides, is all that changes as equations get harder.",
  "Doing an operation to only one side. Using the same operation instead of the opposite one (adding 9 when you should subtract).",
  [dict(q='What should you do to both sides to solve x − 7 = 12?', a='Add 7', also=['add 7', '+7'], ch=['Subtract 7', 'Divide by 7'], why='Adding 7 undoes subtracting 7, leaving x = 19.')],
  pre='expressions')

M('twostep', 'Two-step equations', 'algebra', ['numline:-6,6,4'], [('Two-step equations', 'eq-two-step')],
  "Most real problems, like a taxi fare with a flat fee plus a rate per kilometre, lead to two-step equations.",
  "Undo the operations in reverse order: first undo addition or subtraction, then multiplication or division. To solve 3x + 5 = 20, subtract 5 to get 3x = 15, then divide by 3 to get x = 5.",
  "Worked example: a taxi charges $4 plus $2 per km. A ride costs $22. How far? 2x + 4 = 22, so 2x = 18 and x = 9 km. Worked example: 5x − 8 = −23. Add 8: 5x = −15. Divide by 5: x = −3.",
  "Undoing in reverse order mirrors how the expression was built: x was multiplied by 3, then 5 was added, so you subtract 5 first, then divide by 3, like taking off shoes before socks.",
  "Dividing before removing the added number, which gives fractions and errors: (3x + 5) ÷ 3 is not x + 5. Sign errors with negatives.",
  [dict(q='To solve 3x + 5 = 20, what is the first step?', a='Subtract 5 from both sides', also=['subtract 5', '−5'], ch=['Divide both sides by 3', 'Add 5 to both sides'], why='Undo the addition first, then the multiplication.')],
  pre='onestep')

M('multistep', 'Multi-step equations', 'algebra', ['numline:-5,5,-2'], [('Distributing', 'eq-distribute'), ('Variables on both sides', 'eq-both-sides')],
  "Longer equations appear in finance, science and coding. The same balance idea solves them all, in a few extra steps.",
  "Clear brackets with the distributive law, combine like terms, move all the variable terms to one side and the numbers to the other, then divide. 2(x + 3) = 4x − 2 becomes 2x + 6 = 4x − 2, then 8 = 2x, so x = 4.",
  "Worked example: 3(x − 2) + 4 = 13. Distribute: 3x − 6 + 4 = 13. Combine: 3x − 2 = 13. Add 2: 3x = 15. Divide: x = 5. Check: 3(3) + 4 = 13.",
  "Some equations have no solution (x + 1 = x + 2) and some are true for every x (2(x + 1) = 2x + 2). Spotting these is part of understanding what an equation says.",
  "Distributing to only the first term in the bracket: 3(x − 2) is 3x − 6, not 3x − 2. Losing a negative when moving terms across.",
  [dict(q='Expand 4(x − 3).', a='4x − 12', also=['4x-12', '4x − 12'], ch=['4x − 3', 'x − 12'], why='Multiply each term in the bracket by 4.')],
  pre='twostep')

M('inequalities', 'Inequalities', 'algebra', ['numline:-6,6,2'], [('Solving inequalities', 'inequality')],
  "Many real limits are inequalities: a budget you must stay under, a speed limit, a minimum mark to pass.",
  "An inequality uses <, >, ≤ or ≥ instead of =. You solve it like an equation, with one extra rule: if you multiply or divide both sides by a negative number, flip the inequality sign. The answer is a range of values, shown on a number line.",
  "Worked example: 2x − 3 > 7. Add 3: 2x > 10. Divide by 2: x > 5. Worked example: −3x ≤ 12. Divide by −3 and flip: x ≥ −4.",
  "Why flip? 2 < 5, but multiply both by −1 and −2 > −5. Negatives reverse order on the number line. On a number line, an open circle means the endpoint is not included (< or >); a closed circle means it is (≤ or ≥).",
  "Forgetting to flip the sign when dividing by a negative. Writing the answer as a single number instead of a range.",
  [dict(q='When must you flip an inequality sign?', a='When you multiply or divide both sides by a negative number', t='recall', also=['negative', 'dividing by a negative'], ch=['When you add a negative number', 'Whenever x is negative'], why='Multiplying by a negative reverses the order of numbers on the number line.')],
  pre='twostep')

# ---------------- Unit 8: shapes, measurement and data (Advanced) ----------------
M('angles', 'Angles', 'geometry', ['shape:tri'], [('Angle facts', 'angles')],
  "Angles are used in building, navigation, design and sport. A few angle facts unlock most geometry problems.",
  "Angles are measured in degrees. A right angle is 90°, a straight line is 180° and a full turn is 360°. Complementary angles add to 90°, supplementary angles add to 180°, and the three angles of any triangle add to 180°.",
  "Worked example: two angles of a triangle are 50° and 65°. The third is 180 − 50 − 65 = 65°. Worked example: the supplement of 128° is 52°.",
  "Why do a triangle's angles add to 180°? Tear off the three corners and line them up: they form a straight line. Vertically opposite angles, where two lines cross, are always equal.",
  "Mixing up complementary (90°) and supplementary (180°). Assuming an angle is a right angle because it looks like one.",
  [dict(q='What do the angles of a triangle add up to?', a='180°', also=['180', '180 degrees'], ch=['360°', '90°'], why='The three corners of any triangle fit together on a straight line.')],
  pre='onestep')

M('area', 'Perimeter and area', 'geometry', ['shape:tri'], [('Perimeter', 'perimeter'), ('Area', 'area-rect-tri')],
  "Flooring, paint, fencing and land all need perimeter or area. Getting them confused is one of the most expensive maths mistakes in real life.",
  "Perimeter is the distance around a shape, measured in units like m. Area is the space inside, measured in square units like m². For a rectangle, area = base × height. A triangle is half of a rectangle with the same base and height, so its area is ½ × base × height. A trapezoid's area is ½ × (sum of the parallel sides) × height.",
  "Worked example: a room 5 m by 4 m needs 5 × 4 = 20 m² of flooring, and 2 × (5 + 4) = 18 m of baseboard. Worked example: a triangle with base 10 cm and height 7 cm has area ½ × 10 × 7 = 35 cm².",
  "The height is always measured at right angles to the base, not along a slanted side. Shapes made of rectangles and triangles can be split up, measured piece by piece and added back together.",
  "Using a slanted side as the height of a triangle or parallelogram. Giving area in m instead of m², or mixing cm and m in one calculation.",
  [dict(q='What units is area measured in?', a='Square units', also=['square units', 'm²', 'cm²', 'squared units'], ch=['Units', 'Cubic units'], why='Area counts how many unit squares fit inside.')],
  pre='angles')

M('circles', 'Circles', 'geometry', ['shape:circle'], [('Circumference and area', 'circle')],
  "Wheels, pipes, pizzas and orbits are circles. The number π links a circle's size to its distance around.",
  "The radius r is the distance from the centre to the edge; the diameter is twice the radius. The distance around is the circumference, C = 2πr. The area is A = πr². π ≈ 3.14159 is the same for every circle: circumference divided by diameter.",
  "Worked example: a circle of radius 6 cm has circumference 2 × π × 6 ≈ 37.70 cm and area π × 36 ≈ 113.10 cm². Worked example: a wheel of diameter 70 cm travels about 2.2 m per turn, since π × 0.7 ≈ 2.20 m.",
  "Doubling the radius doubles the circumference but multiplies the area by four, because area grows with the square. That is why a 16-inch pizza has four times the area of an 8-inch one.",
  "Using the diameter in a formula that needs the radius. Mixing up the two formulas: area has the square.",
  [dict(q='If you double the radius of a circle, what happens to its area?', a='It multiplies by four', also=['quadruples', 'four times', 'x4'], ch=['It doubles', 'It stays the same'], why='Area = πr², so doubling r multiplies the area by 2² = 4.')],
  pre='area')

M('volume', 'Volume', 'geometry', ['shape:box'], [('Volume', 'volume')],
  "Volume tells you how much a container holds: a tank, a room, a shipping box or a swimming pool.",
  "Volume is the space inside a solid, in cubic units like cm³. For a box (rectangular prism), V = length × width × height. For any prism or cylinder, V = area of the base × height; for a cylinder that is πr² × h. 1,000 cm³ is 1 litre.",
  "Worked example: a box 30 cm × 20 cm × 10 cm holds 6,000 cm³, which is 6 litres. Worked example: a can with radius 4 cm and height 12 cm holds π × 16 × 12 ≈ 603.19 cm³.",
  "Doubling every length of a solid multiplies its volume by 8 (2³). That scaling rule explains why large animals need thick legs and why small things cool faster.",
  "Adding the dimensions instead of multiplying. Answering in cm² instead of cm³.",
  [dict(q='How many cm³ are in a litre?', a='1,000', also=['1000', '1000 cm³'], ch=['100', '10'], why='A litre is a 10 cm × 10 cm × 10 cm cube, which is 1,000 cm³.')],
  pre='area')

M('pythag', 'Pythagoras’ theorem', 'geometry', ['shape:right'], [('Pythagoras', 'pythagoras')],
  "Pythagoras' theorem finds distances you cannot measure directly: the diagonal of a screen, a ladder against a wall, or a straight-line distance on a map.",
  "In a right triangle, the longest side (the hypotenuse, c) is opposite the right angle. The theorem says a² + b² = c². To find the hypotenuse, add the squares of the other two sides and take the square root. To find a shorter side, subtract instead.",
  "Worked example: legs 6 and 8. 36 + 64 = 100, so c = √100 = 10. Worked example: a 13 m ladder reaches 12 m up a wall. How far is its foot from the wall? 13² − 12² = 169 − 144 = 25, so 5 m.",
  "Whole-number solutions like 3, 4, 5 and 5, 12, 13 are called Pythagorean triples; builders have used 3-4-5 to make right angles for thousands of years. The theorem only works for right triangles.",
  "Adding when you should subtract (finding a leg). Forgetting the final square root. Using it on a triangle without a right angle.",
  [dict(q='Which side is the hypotenuse?', a='The longest side, opposite the right angle', t='recall', also=['longest side', 'opposite the right angle'], ch=['The shortest side', 'Any side next to the right angle'], why='The hypotenuse is opposite the right angle and is always the longest side.')],
  pre='powers')

M('units', 'Measurement and unit conversion', 'geometry', ['numline:0,10,1,10'], [('Unit conversion', 'unit-convert')],
  "Recipes, travel, medicine and science all need the right units. Many famous engineering failures came from unit mistakes.",
  "The metric system uses powers of ten: kilo means 1,000, centi means one hundredth and milli means one thousandth. To convert to a smaller unit, multiply (there are more of them); to convert to a larger unit, divide. 3.5 km = 3,500 m, and 450 g = 0.45 kg.",
  "Worked example: 2.4 L to mL: 2.4 × 1,000 = 2,400 mL. Worked example: 90 minutes to hours: 90 ÷ 60 = 1.5 hours.",
  "Area and volume units convert with squares and cubes: 1 m² = 100 × 100 = 10,000 cm², and 1 m³ = 1,000,000 cm³. Writing units through a calculation and cancelling them catches mistakes early.",
  "Multiplying when you should divide. Converting area units as if they were lengths (1 m² is not 100 cm²).",
  [dict(q='How many metres are in 3.5 km?', a='3,500', also=['3500', '3500 m'], ch=['350', '35'], why='Kilo means 1,000: 3.5 × 1,000 = 3,500 m.')],
  pre='decimals')

M('data', 'Averages: mean, median and range', 'geometry', ['numline:0,10,2,3,3,7,10'], [('Mean, median and range', 'mean-median')],
  "Averages summarise data: test scores, incomes, prices, sports statistics. Choosing the right average can change the story the numbers tell.",
  "The mean is the sum of the values divided by how many there are. The median is the middle value when the data are sorted (or the average of the two middle values). The range is the largest value minus the smallest, a simple measure of spread.",
  "Worked example: 2, 3, 3, 7, 10. Mean: 25 ÷ 5 = 5. Median: the middle value, 3. Range: 10 − 2 = 8. Notice the mean is pulled up by the 10.",
  "The median resists extreme values; the mean does not. That is why incomes and house prices are usually reported as medians: a few very large values would make the mean misleading. Statistics builds on these ideas with standard deviation and distributions.",
  "Finding the median without sorting the data first. Forgetting to count every value when dividing for the mean.",
  [dict(q='Why are house prices usually reported as a median rather than a mean?', a='A few very expensive houses would pull the mean up, while the median is not affected by extreme values', t='recall', also=['outliers', 'extreme values'], ch=['The median is easier to calculate', 'The mean is always lower'], why='The median is resistant to outliers.')],
  pre='addsub')
print('lessons written')
