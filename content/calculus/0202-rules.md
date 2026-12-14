---
id: rules
title: Derivative rules
unit: derivatives
visuals: photo:Product rule | cmap:Power rule ; Constant multiple and sum ; Product rule ; Chain rule ; Exponentials
photo_from: pre-course-calculus-linear-algeb/tier-2-core-mechanics-1
builds_on: derivative
---

## Why it matters

A handful of rules let you differentiate almost any function in seconds. They turn calculus from a limit calculation into a fast, reliable tool.

## The basic idea

Power rule: the derivative of xⁿ is n·xⁿ⁻¹. So x³ becomes 3x², x⁵ becomes 5x⁴, and x (which is x¹) becomes 1. A constant has derivative 0, because it does not change.

Constants multiply through and sums split: the derivative of 4x³ + 2x − 7 is 12x² + 2.

## How it works

Product rule: the derivative of f·g is f′g + fg′. Chain rule, for a function inside a function: the derivative of f(g(x)) is f′(g(x))·g′(x). For (3x + 1)⁵, the outside gives 5(3x + 1)⁴ and the inside gives 3, so the derivative is 15(3x + 1)⁴.

The exponential function eˣ is its own derivative, which is why it describes growth whose rate is proportional to its size.

## A closer look

The chain rule is the engine of modern AI. Neural networks are giant chains of functions, and training them uses backpropagation, which applies the chain rule millions of times to work out how each weight affects the error. Every chatbot and image model is calculus at enormous scale.

## Watch out for

The derivative of a product is not the product of the derivatives: (x · x)′ is 2x, not 1 · 1.
## Questions

Type: short
Q: Differentiate 5x³.
A: 15x².
Also: 15x² ; 15x^2
Why: Power rule: 5 × 3x².

Type: short
Q: Differentiate x⁴ − 6x + 9.
A: 4x³ − 6.
Also: 4x³ − 6 ; 4x^3 - 6 ; 4x^3 − 6
Why: Term by term; constant gives 0.

Type: short
Q: Differentiate (2x + 1)³ using the chain rule.
A: 6(2x + 1)².
Also: 6(2x + 1)² ; 6(2x+1)^2
Why: 3(2x + 1)² × 2.

Type: recall
Q: What is special about the derivative of eˣ?
A: It is eˣ itself.
Why: Growth proportional to size.

Type: explain
Q: In two to four sentences of your own, explain derivative rules, with one specific example.
Model: Power rule: the derivative of xⁿ is n·xⁿ⁻¹. So x³ becomes 3x², x⁵ becomes 5x⁴, and x (which is x¹) becomes 1. A constant has derivative 0, because it does not change.
