---
id: training-how-networks-le-1
title: Loss, gradient descent and backpropagation
unit: training-how-networks-le
visuals: photo:Loss function | links
photo_from: neural-networks-deep-learning/training-how-networks-le-1
sources: Gradient descent, Wikipedia => https://en.wikipedia.org/wiki/Gradient_descent ;; Backpropagation, Wikipedia => https://en.wikipedia.org/wiki/Backpropagation ;; Stochastic gradient descent, Wikipedia => https://en.wikipedia.org/wiki/Stochastic_gradient_descent ;; Adam: A Method for Stochastic Optimization, arXiv => https://arxiv.org/abs/1412.6980
---

## Why it matters

In this lesson: loss functions, gradient descent, backpropagation, the learning rate, stochastic gradient descent, the Adam optimiser, and epochs, batches and iterations.

A network starts with random weights and knows nothing. Everything it eventually "knows" comes from one repeated loop: measure the error, work out which way to change each weight, take a small step. Understanding that loop explains why training takes so long and why it sometimes fails.

## The basic idea

The **loss function** is a single number measuring how wrong the network's predictions are. Training tries to make it smaller. Mean squared error is common for predicting numbers; cross-entropy is used for categories. The network optimises exactly what the loss measures, so a badly chosen loss teaches the wrong goal.

**Gradient descent** lowers the loss step by step. The gradient tells you, for each weight, which direction makes the loss rise fastest, so you step the opposite way:

w ← w − learning rate × gradient

**Backpropagation** computes those gradients efficiently. It applies the chain rule from calculus, passing the error backwards layer by layer, so every weight gets its gradient in one sweep instead of being tested one at a time.

## How it works

The **learning rate** sets the step size and is usually the most important setting to tune. Too large and the loss bounces around or blows up; too small and training crawls.

Computing the gradient over a whole data set for every step is too slow, so **stochastic gradient descent (SGD)** uses a small random **batch** of examples instead. The batch gradient is a cheap, noisy estimate. One update on one batch is an **iteration**; one full pass through the training data is an **epoch**. With 10,000 examples and batches of 100, one epoch is 10,000 ÷ 100 = 100 iterations.

The **Adam optimiser**, published by Diederik Kingma and Jimmy Ba in 2014, adds momentum (a running average of recent gradients) and gives each weight its own adaptive step size based on how large its gradients have been. It became a default choice.

Example: Train one weight. The model predicts y = w × x. Start with w = 3, an example with x = 2 and the true answer 10. The prediction is 3 × 2 = 6, and squared error is (6 − 10)² = 16. The gradient of the loss with respect to w is 2 × (6 − 10) × 2 = −16. With a learning rate of 0.1, the new weight is 3 − 0.1 × (−16) = 4.6. Check it: 4.6 × 2 = 9.2, and the loss drops to (9.2 − 10)² = 0.64. One step cut the error from 16 to 0.64.

## Watch out for

Gradient descent finds a low point, not necessarily the lowest. It can stall on flat plateaus or settle into poor valleys, and in very deep networks gradients can shrink to nearly nothing or blow up as they travel backwards. Training too many epochs also leads the model to memorise its training data instead of learning general patterns.

## Questions

Type: short
Q: What does the loss function measure?
A: How wrong the network's predictions are
Choices: How fast the network runs ; How many weights the network has ; How much memory training uses
Why: Training is the search for weights that make this number small.

Type: short
Q: In gradient descent, which way does each weight move?
A: Opposite to the gradient
Also: against the gradient ; downhill
Choices: In the same direction as the gradient ; Always upward ; Randomly
Why: The gradient points uphill on the loss, so you step the other way.

Type: short
Q: Which rule from calculus does backpropagation rely on?
A: The chain rule
Choices: The product rule only ; The quadratic formula ; Pythagoras' theorem
Why: The chain rule passes error backwards through each layer to every weight.

Type: short
Q: With w = 3, x = 2, a target of 10 and a learning rate of 0.1, what is the new weight after one step?
A: 4.6
Choices: 1.4 ; 3.16 ; 5.0
Why: The gradient is 2 × (6 − 10) × 2 = −16, so w = 3 − 0.1 × (−16) = 4.6.

Type: short
Q: With 10,000 training examples and batches of 100, how many iterations make one epoch?
A: 100
Choices: 10 ; 1,000 ; 10,000
Why: One epoch is a full pass: 10,000 ÷ 100 = 100 batch updates.

Type: short
Q: What happens if the learning rate is far too large?
A: The loss bounces around or blows up
Choices: Training becomes very slow but steady ; The model uses less memory ; The network adds more layers
Why: Huge steps overshoot the low point instead of settling into it.

Type: explain
Q: What does the Adam optimiser add to plain stochastic gradient descent, and why does that help?
Model: Adam keeps a running average of recent gradients, which acts like momentum and smooths out noisy steps. It also tracks how large each weight's gradients have been and scales that weight's step accordingly, so rarely updated weights move more and jumpy ones move less, making training faster and less sensitive to the learning rate.
Why: Adapting step size per weight copes with the very different scales inside a network.
