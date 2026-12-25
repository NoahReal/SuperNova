---
id: training-how-networks-le-2
title: Overfitting, regularisation and keeping training stable
unit: training-how-networks-le
visuals: photo:Overfitting | links
builds_on: training-how-networks-le-1
photo_from: neural-networks-deep-learning/training-how-networks-le-2
sources: Overfitting, Wikipedia => https://en.wikipedia.org/wiki/Overfitting ;; Vanishing gradient problem, Wikipedia => https://en.wikipedia.org/wiki/Vanishing_gradient_problem ;; Dilution (neural networks), Wikipedia => https://en.wikipedia.org/wiki/Dilution_(neural_networks) ;; Batch normalization, Wikipedia => https://en.wikipedia.org/wiki/Batch_normalization
---

## Why it matters

In this lesson: overfitting, underfitting, L2 regularisation, dropout, vanishing and exploding gradients, batch normalisation and early stopping.

A model that scores perfectly on its training data can still be useless in the real world. Most of the craft of deep learning is not making networks bigger but making them generalise to new data and train without falling apart.

## The basic idea

**Overfitting** is memorising: the model learns the training data, noise and quirks included, and does worse on new data. You spot it when training loss keeps falling while validation loss, measured on held-out examples, starts rising. **Underfitting** is the opposite: the model is too simple or trained too briefly, so it does badly even on training data. The fixes point in opposite directions: overfitting needs restraint, underfitting needs a bigger model or longer training.

## How it works

Several tools fight overfitting. **L2 regularisation**, also called weight decay, adds a penalty for large weights: loss = error + λ × (sum of squared weights). Big weights must earn their place, which pushes the model toward smoother, simpler functions. Set λ too high and you cause underfitting. **Dropout** randomly switches off a share of neurons, often half, on each training step, so the network can't lean on any single neuron and learns redundant, sturdier features. It's turned off when the model is used. **Early stopping** halts training when validation loss stops improving and keeps the best weights; a "patience" setting decides how long to wait.

Deep networks also have a stability problem. During backpropagation, gradients are multiplied through every layer. Multiply by numbers below 1 again and again and they **vanish**, so early layers stop learning; multiply by numbers above 1 and they **explode**. Fixes include ReLU activations, careful starting weights, residual connections and gradient clipping. **Batch normalisation**, introduced in 2015, rescales each layer's inputs to a steady mean and spread, keeping numbers healthy and allowing faster training; transformers use a cousin called layer normalisation.

Example: The sigmoid activation's slope is at most 0.25. Backpropagate through 10 sigmoid layers and the gradient can shrink by 0.25 multiplied by itself 10 times: 0.25¹⁰ ≈ 0.00000095, less than one millionth. The first layers barely change, however long you train. Now the other way: if each layer multiplies the gradient by 1.1, after 50 layers it grows by 1.1⁵⁰ ≈ 117 times, enough to make weights jump wildly. ReLU's slope is exactly 1 for positive inputs, which is a big reason it replaced sigmoid in hidden layers.

## Watch out for

More training isn't always better. Past a certain point, extra epochs only improve the training score while the model gets worse on new data. Always judge a model on data it hasn't trained on, and keep a final test set you never use for decisions.

## Questions

Type: short
Q: Training loss keeps falling while validation loss starts rising. What is happening?
A: Overfitting
Choices: Underfitting ; Vanishing gradients ; Early stopping
Why: The model is memorising training examples instead of learning general patterns.

Type: short
Q: A model scores badly on both training and validation data. What is the likely problem?
A: Underfitting
Choices: Overfitting ; Too much dropout at test time ; Data leakage
Why: It's too simple or undertrained to capture the pattern at all.

Type: short
Q: What does L2 regularisation add to the loss?
A: A penalty based on the sum of squared weights
Choices: A bonus for using more layers ; Random noise in the labels ; The number of training examples
Why: Penalising big weights pushes the model toward simpler, smoother functions.

Type: short
Q: When is dropout turned off?
A: When the model is used after training
Also: at test time ; during inference
Choices: During the first epoch ; Only on the output layer ; Whenever the loss rises
Why: All neurons work together at inference; dropout is only a training aid.

Type: short
Q: If a gradient shrinks by 0.25 at each of 10 layers, roughly what fraction is left?
A: Less than one millionth
Also: about 0.00000095
Choices: About one quarter ; About one tenth ; About one thousandth
Why: 0.25¹⁰ ≈ 0.00000095.

Type: short
Q: What does early stopping keep?
A: The weights from the best validation point
Choices: The weights from the final epoch ; The weights from the first epoch ; Only the biases
Why: It saves the model before it starts memorising the training data.

Type: explain
Q: Why does dropout make a network generalise better?
Model: Because random neurons vanish on each training step, no single neuron can be relied on, so the network spreads what it learns across many units and builds redundant features. This stops neurons from co-adapting to quirks of the training data, acting a bit like training many smaller networks and averaging them.
Why: Forcing redundancy produces features that hold up on new data.
