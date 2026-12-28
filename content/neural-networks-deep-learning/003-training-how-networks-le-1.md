---
id: training-how-networks-le-1
title: How networks learn: loss, gradient descent, backpropagation and optimizers
unit: training-how-networks-le
visuals: photo:Loss function | links
sources: Gradient descent, Wikipedia => https://en.wikipedia.org/wiki/Gradient_descent ;; Backpropagation, Wikipedia => https://en.wikipedia.org/wiki/Backpropagation ;; Stochastic gradient descent, Wikipedia => https://en.wikipedia.org/wiki/Stochastic_gradient_descent ;; Loss function, Wikipedia => https://en.wikipedia.org/wiki/Loss_function
---

## Why it matters

In this lesson: loss functions, gradient descent, backpropagation, the learning rate, stochastic gradient descent, the Adam optimizer, and epochs, batches and iterations.

Training is where a network goes from random guesses to useful predictions. Every modern AI system, however large, learns with the same basic loop described here.

## The basic idea

A **loss function** gives one number measuring how wrong the network's predictions are. Mean squared error is common for predicting numbers; cross-entropy for choosing categories. Training tries to make the loss smaller.

**Gradient descent** moves each weight a small step in the direction that lowers the loss fastest. The gradient points uphill, so you step the opposite way: w becomes w minus learning rate times gradient.

**Backpropagation**, popularized by David Rumelhart, Geoffrey Hinton and Ronald Williams in 1986, works out each weight's gradient efficiently by passing the error backward through the layers using the chain rule.

The **learning rate** is the step size. Too large and the loss bounces or blows up; too small and training crawls.

**Stochastic gradient descent** (SGD) uses a small random **mini-batch** for each step instead of the whole dataset. It is far faster, and the noise can even help. The **Adam** optimizer, from 2014, adds momentum and a separate adaptive step size for each parameter.

A **batch** is a chunk of examples, an **iteration** is one update on one batch, and an **epoch** is one full pass through the training data.

## How it works

Example: Suppose the loss is L(w) = (w - 3)², which is smallest at w = 3. Start at w = 0 with a learning rate of 0.1. The gradient is 2(w - 3) = -6, so w becomes 0 - 0.1 x (-6) = 0.6. Next, the gradient is 2(0.6 - 3) = -4.8, so w becomes 0.6 + 0.48 = 1.08. Each step moves closer to 3, and the steps shrink as the slope flattens. With 10,000 training examples and batches of 100, one epoch is 10,000 / 100 = 100 iterations.

## Watch out for

The network optimizes exactly what the loss measures, not what you meant. If a medical classifier's loss treats all mistakes equally, it may happily miss rare but serious cases. Choosing the loss is a design decision. Too many epochs can also lead the model to memorize the training data.

## Questions

Type: short
Q: What does a loss function measure?
A: How wrong the network's predictions are
Also: the error
Choices: How fast the network runs ; How many layers it has ; How much memory it uses
Why: Training tries to push this number down.

Type: short
Q: Which direction does gradient descent step?
A: Opposite to the gradient
Also: downhill ; against the gradient
Choices: Along the gradient ; At random ; Always to zero
Why: The gradient points uphill, toward higher loss.

Type: short
Q: What does backpropagation compute?
A: The gradient of the loss for every weight
Also: each weight's gradient ; how much each weight contributed to the error
Choices: The final prediction ; The training data ; The learning rate
Why: It passes the error backward using the chain rule.

Type: short
Q: With loss (w - 3)², w = 0 and a learning rate of 0.1, what is w after one step?
A: 0.6
Choices: 3 ; -0.6 ; 6
Why: Gradient is 2(0 - 3) = -6, so w = 0 - 0.1 x (-6) = 0.6.

Type: short
Q: What happens if the learning rate is far too large?
A: The loss bounces around or blows up
Also: training diverges
Choices: Training becomes perfectly smooth ; The model gets smaller ; Nothing changes
Why: Big steps overshoot the minimum.

Type: short
Q: With 50,000 examples and batches of 250, how many iterations are in one epoch?
A: 200
Choices: 250 ; 50 ; 12,500,000
Why: 50,000 / 250 = 200 updates per pass through the data.

Type: short
Q: What does Adam add over plain SGD?
A: Momentum and an adaptive step size for each parameter
Also: momentum and adaptive learning rates
Choices: More training data ; Extra layers ; A new loss function
Why: It tracks running averages of gradients and their squares.
