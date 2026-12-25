---
id: architectures-1
title: CNNs, RNNs, LSTMs and the start of attention
unit: architectures
visuals: photo:Convolution | links
photo_from: neural-networks-deep-learning/architectures-1
sources: Convolutional neural network, Wikipedia => https://en.wikipedia.org/wiki/Convolutional_neural_network ;; Long short-term memory, Wikipedia => https://en.wikipedia.org/wiki/Long_short-term_memory ;; Recurrent neural network, Wikipedia => https://en.wikipedia.org/wiki/Recurrent_neural_network ;; Attention (machine learning), Wikipedia => https://en.wikipedia.org/wiki/Attention_(machine_learning)
---

## Why it matters

In this lesson: convolutional neural networks, convolution and filters, pooling, recurrent neural networks, LSTMs and the attention mechanism.

Plain fully connected networks ignore the shape of their data. The big leaps in AI came from designs built around structure: grids for images and sequences for language. Knowing them explains why your phone recognises faces and why chatbots switched to transformers.

## The basic idea

A **convolutional neural network (CNN)** slides small learned **filters** across an image. A filter is a tiny grid of weights, often 3 × 3. At each position it takes the dot product with the patch of pixels underneath, producing a feature map that shows where its pattern appears. Because the same filter is reused everywhere, a CNN detects a pattern wherever it shows up, with far fewer weights. Early layers find edges, middle layers textures and shapes, and deep layers whole objects.

**Pooling** shrinks a feature map by summarising small regions, for example keeping the largest value in each 2 × 2 block. It cuts computation and makes the network less sensitive to small shifts, at the cost of losing exact positions.

## How it works

For sequences like text or audio, a **recurrent neural network (RNN)** reads one item at a time and carries a hidden state, a memory of what came before, applying the same weights at every step. RNNs are slow because steps can't run in parallel, and vanishing gradients make them forget long-range context.

**LSTMs** (long short-term memory networks), introduced by Sepp Hochreiter and Jürgen Schmidhuber in 1997, add a cell state that carries memory forward and three gates (input, forget and output) that decide what to store, drop and reveal. They powered speech recognition and translation through the 2010s.

**Attention**, added to translation models in 2014, lets each position look directly at every other position and weigh how relevant it is. Queries are compared with keys to get weights that mix the values: softmax(QKᵀ/√d)·V. Its cost grows with the square of the sequence length.

Example: Feed a 28 × 28 handwritten digit into a CNN layer with a 3 × 3 filter, stride 1 and no padding. The filter fits in 28 − 3 + 1 = 26 positions across and down, so the feature map is 26 × 26. A 2 × 2 max pool then halves each side to 13 × 13; a block holding 1, 3, 2 and 5 becomes just 5. The filter itself has only 3 × 3 = 9 weights plus 1 bias, 10 parameters, whether the image is 28 pixels wide or 2,800. A fully connected layer would need a separate weight for every pixel and every neuron.

## Watch out for

CNNs aren't automatically best for images anymore. Vision transformers, which split an image into patches and use attention, now match or beat CNNs when trained on very large data sets. CNNs still shine with less data and on small devices, because their built-in assumptions do some of the learning for them.

## Questions

Type: short
Q: Why are CNNs good at recognising images?
A: They slide shared filters to find local patterns anywhere in the image
Choices: They read pixels one at a time in order ; They connect every pixel to every neuron ; They store every training image
Why: Reusing filters everywhere means a pattern is recognised wherever it appears.

Type: short
Q: What does a 2 × 2 max pool output for a block holding 1, 3, 2 and 5?
A: 5
Choices: 11 ; 2.75 ; 1
Why: Max pooling keeps the largest value in each block.

Type: short
Q: A 28 × 28 image goes through a 3 × 3 filter with stride 1 and no padding. What size is the feature map?
A: 26 × 26
Also: 26 by 26 ; 26x26
Choices: 28 × 28 ; 25 × 25 ; 9 × 9
Why: The filter fits in 28 − 3 + 1 = 26 positions in each direction.

Type: short
Q: Why are RNNs slow to train?
A: Their steps run one after another and can't be done in parallel
Choices: They have no weights ; They only work on images ; They need a new network for every word
Why: Each step depends on the hidden state from the step before.

Type: short
Q: Which three gates does an LSTM use?
A: Input, forget and output
Choices: Start, stop and pause ; Read, write and delete ; Query, key and value
Why: The gates control what the cell state stores, drops and reveals.

Type: short
Q: How does the cost of attention grow with sequence length?
A: With the square of the length
Also: quadratically
Choices: It stays the same ; Linearly ; It shrinks
Why: Every position compares itself with every other, so doubling length quadruples the work.

Type: explain
Q: Why did LSTMs remember long-range context better than plain RNNs?
Model: A plain RNN overwrites its hidden state at every step, and gradients shrink as they pass back through many steps, so early information fades. An LSTM's cell state carries information forward with only small, gated changes, and the forget gate can keep it nearly untouched, so both memory and gradients survive over longer stretches.
Why: Giving memory its own protected path solved the forgetting problem.
