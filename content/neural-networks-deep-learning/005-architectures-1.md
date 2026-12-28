---
id: architectures-1
title: Seeing and remembering: CNNs, pooling, RNNs, LSTMs and attention
unit: architectures
visuals: photo:Convolution | links
sources: Convolutional neural network, Wikipedia => https://en.wikipedia.org/wiki/Convolutional_neural_network ;; Long short-term memory, Wikipedia => https://en.wikipedia.org/wiki/Long_short-term_memory ;; Recurrent neural network, Wikipedia => https://en.wikipedia.org/wiki/Recurrent_neural_network ;; Attention (machine learning), Wikipedia => https://en.wikipedia.org/wiki/Attention_(machine_learning)
---

## Why it matters

In this lesson: convolutional neural networks, convolution and filters, pooling, recurrent neural networks, LSTMs and the attention mechanism.

Different data has different structure. Images have nearby pixels that belong together; sentences have word order. These architectures build that structure into the network, which is why your phone can recognize faces and translate text.

## The basic idea

A **convolutional neural network** (CNN) slides small learned **filters** across an image. Each filter is a little grid of weights; at each position it takes the dot product with the patch underneath, producing a map of where its pattern appears. Early layers detect edges, middle layers textures and shapes, deeper layers whole objects. The same filter weights are reused at every position, so a CNN finds a cat's ear wherever it is.

**Pooling** shrinks a feature map by summarizing small regions, such as taking the maximum of each 2 x 2 block. It cuts computation and makes the network less sensitive to small shifts.

A **recurrent neural network** (RNN) reads a sequence one item at a time, carrying a hidden state as memory and applying the same weights at every step. Plain RNNs forget long-range context because gradients vanish over many steps. **LSTMs**, introduced by Sepp Hochreiter and Jürgen Schmidhuber in 1997, add input, forget and output gates that control a cell state carrying memory forward.

**Attention** lets each position look at every other position and weigh how relevant it is. Queries are compared with keys to get weights, which mix the values: softmax(QK^T / √d) V.

## How it works

Example: Take a 32 x 32 greyscale image and a 3 x 3 filter moved one pixel at a time with no padding. The filter fits in 32 - 3 + 1 = 30 positions across and 30 down, so the output map is 30 x 30. That filter has only 9 weights, shared everywhere. A fully connected layer mapping the 1,024 pixels to 900 outputs would need 1,024 x 900 = 921,600 weights. Max pooling a block of 1, 3, 2 and 8 keeps just 8.

## Watch out for

Recurrent networks are slow because each step must wait for the previous one, so they cannot run in parallel on GPUs. Attention can, but its cost grows with the square of the sequence length: doubling the input length roughly quadruples the attention work.

## Questions

Type: short
Q: Why are CNNs good at images?
A: They slide shared filters to detect local patterns anywhere
Also: shared local filters ; they detect local patterns wherever they appear
Choices: They read pixels one at a time in order ; They ignore neighbouring pixels ; They store every image in memory
Why: Weight sharing finds the same feature at any position.

Type: short
Q: A 3 x 3 filter slides over a 28 x 28 image with stride 1 and no padding. What size is the output?
A: 26 x 26
Also: 26 by 26
Choices: 28 x 28 ; 25 x 25 ; 9 x 9
Why: 28 - 3 + 1 = 26 positions in each direction.

Type: short
Q: What does 2 x 2 max pooling keep from the block 4, 7, 1, 5?
A: 7
Choices: 4 ; 17 ; 4.25
Why: Max pooling keeps the largest value in each block.

Type: short
Q: What problem do LSTMs address?
A: Forgetting long-range context in sequences
Also: vanishing gradients over long sequences
Choices: Images being too large ; Too little training data ; Overly fast training
Why: Gates let a cell state carry information over many steps.

Type: short
Q: Why are RNNs slow to train on long sequences?
A: Each step depends on the previous one, so steps cannot run in parallel
Also: they are sequential
Choices: They have no weights ; They only work on images ; They use pooling
Why: Transformers replaced them partly because attention runs in parallel.

Type: short
Q: If a sequence doubles in length, roughly how does attention's cost change?
A: It roughly quadruples
Also: 4 times ; four times
Choices: It doubles ; It stays the same ; It halves
Why: Every position attends to every other, so cost grows with the square of length.

Type: explain
Q: Why does a CNN need far fewer weights than a fully connected network on images?
Model: A CNN reuses the same small filter, such as 9 weights for a 3 x 3 grid, at every position in the image. A fully connected layer gives every input pixel its own weight to every output, which runs into hundreds of thousands or millions of weights. Sharing weights also builds in the useful assumption that a pattern means the same thing wherever it appears.
Why: Weight sharing cuts parameters and matches how images work.
