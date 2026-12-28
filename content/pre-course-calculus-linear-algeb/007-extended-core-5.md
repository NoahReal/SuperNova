---
id: extended-core-5
title: Reading a graph from its derivatives, and L'Hôpital's rule
unit: extended-core
visuals: photo:Second derivative | links
builds_on: extended-core-4
sources: L'Hôpital's rule, Wikipedia => https://en.wikipedia.org/wiki/L'H%C3%B4pital's_rule ;; Analyse des infiniment petits, Wikipedia => https://en.wikipedia.org/wiki/Analyse_des_Infiniment_Petits_pour_l'Intelligence_des_Lignes_Courbes ;; Johann Bernoulli, Wikipedia => https://en.wikipedia.org/wiki/Johann_Bernoulli
---

## Why it matters

In this lesson: Critical point, First derivative test, Concavity, Inflection point, Mean value theorem, L'Hôpital's rule and Antiderivative.

Once you can compute derivatives, the next skill is reading them. The first derivative tells you which way a graph is heading, the second tells you how it bends, and together they locate the peaks and valleys that optimization problems ask for.

## The basic idea

A smooth graph can only turn around where its slope is zero.

A **critical point** is an input where the derivative is zero or doesn't exist. To see what happens there, use the **first derivative test**. If f′ goes from positive to negative, you've climbed and then descended, so it's a local maximum. Negative to positive is a local minimum. No change of sign means neither.

The second derivative measures bend. Where f″ is positive the graph is **concave up**, like a bowl. Where it's negative the graph is **concave down**, like a dome. An **inflection point** is where the bend switches.

The **mean value theorem** says that if a function is continuous on an interval and differentiable inside it, then at some moment the instantaneous rate equals the average rate. An **antiderivative** of f is a function whose derivative is f. Antiderivatives of 2x include x² and x² + 7.

## How it works

Take f(x) = x³ − 3x. Then f′(x) = 3x² − 3, which is zero at x = −1 and x = 1. The derivative is positive before −1, negative between, and positive after 1. So there's a local maximum at x = −1, where f = 2, and a local minimum at x = 1, where f = −2. The second derivative, 6x, changes sign at 0, so that's the inflection point.

Example: In 1696 the French nobleman Guillaume de l'Hôpital published the first calculus textbook. It contained a rule for limits that look like 0/0: differentiate the top and the bottom separately, then try the limit again. The rule was really the work of Johann Bernoulli, a Swiss mathematician whom l'Hôpital paid 300 livres a year for his discoveries. Try it on (eˣ − 1)/x as x goes to 0. Plugging in gives 0/0. Differentiating top and bottom gives eˣ/1, which goes to 1. Check with x = 0.01: (e^0.01 − 1)/0.01 is about 1.005.

## Watch out for

A zero derivative doesn't guarantee a peak or a valley. For f(x) = x³, f′(0) = 0, but the graph climbs before and after. The same goes for f″ = 0 and inflection points: x⁴ has a zero second derivative at 0, yet it's bowl-shaped on both sides. In each case, check that the sign really changes.

## Questions

Type: short
Q: At x = 5 the derivative changes from positive to negative. What does the graph have there?
A: A local maximum
Also: local max ; maximum
Choices: A local minimum ; An inflection point ; A vertical asymptote
Why: The function rises, levels off, and then falls.

Type: short
Q: Where are the critical points of f(x) = x³ − 3x?
A: x = −1 and x = 1
Also: -1 and 1 ; −1 and 1
Choices: x = 0 only ; x = −3 and x = 3 ; x = 0 and x = 3
Why: Setting 3x² − 3 = 0 gives x² = 1.

Type: short
Q: If f″ is positive on an interval, what shape is the graph there?
A: Concave up, like a bowl
Also: concave up
Choices: Concave down, like a dome ; A straight line ; Rising throughout
Why: A positive second derivative means the slope is increasing. The graph could still be going down.

Type: short
Q: What is the limit of (eˣ − 1)/x as x approaches 0?
A: 1
Also: one
Choices: 0 ; e ; It doesn't exist
Why: It has the form 0/0, and l'Hôpital's rule turns it into eˣ/1, which goes to 1.

Type: short
Q: Who actually discovered the rule named after l'Hôpital?
A: Johann Bernoulli
Also: Bernoulli
Choices: Isaac Newton ; Leonhard Euler ; Pierre de Fermat
Why: L'Hôpital was paying him for his results and published the rule in his 1696 textbook.

Type: short
Q: You drive 200 km in exactly 2 hours. What does the mean value theorem say about your speed?
A: At some moment it was exactly 100 km/h
Also: it was 100 km/h at some point
Choices: It was 100 km/h the whole time ; It never went above 100 km/h ; It was exactly 100 km/h at the halfway point
Why: The instantaneous rate must equal the average rate at least once, but the theorem doesn't say when.

Type: explain
Q: Why isn't x = 0 a maximum or minimum of f(x) = x³, even though the derivative is zero there?
Model: The derivative is 3x², which is zero at 0 but positive on both sides. The graph climbs, flattens for an instant, and keeps climbing. A maximum or minimum needs the derivative to change sign, and here it doesn't.
Why: Critical points are candidates, and the sign test decides.
