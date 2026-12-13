---
id: architectures-1
title: Convolutional neural network (CNN), Convolution and filters and Pooling
unit: architectures
visuals: cmap:Convolutional neural network (CNN) ; Convolution and filters ; Pooling ; Recurrent neural network (RNN) ; LSTM ; Attention mechanism | links
photo_from: neural-networks-deep-learning/architectures-1
---

## Why it matters

In this lesson: Convolutional neural network (CNN), Convolution and filters, Pooling, Recurrent neural network (RNN), LSTM and Attention mechanism.

How neural networks actually work: neurons, layers and activations, how they learn with gradient descent and backpropagation, the main architectures (CNNs, RNNs, transformers, diffusion), how large language models are built, how to evaluate models, and the milestones from the 1943 neuron to ChatGPT.

## The basic idea

Why are CNNs good at images? They slide small learned filters across the image, detecting local patterns wherever they appear.

What does a convolutional filter do? A small grid of weights is slid over the input, producing a map of where its pattern appears.

What is pooling in a CNN? Shrinking a feature map by summarising small regions, for example taking the max of each 2×2 block.

How does an RNN handle sequences? It processes items one at a time, carrying a hidden state that acts as memory of what came before.

What problem did LSTMs solve? Long Short-Term Memory networks use gates to keep information over long sequences.

What is attention? A way for each position to look at every other position and weigh how relevant it is.

## How it works

Convolutional neural network (CNN): Early layers find edges, middle layers find textures and shapes, and deep layers find objects. Weights are shared across positions.

Convolution and filters: Each position gets the dot product of the filter with the patch underneath it.

Pooling: It cuts computation and makes the network less sensitive to small shifts.

Recurrent neural network (RNN): The same weights are applied at every step, updating the state with each new input.

LSTM: Input, forget and output gates decide what to store, drop and reveal from a cell state that carries memory forward.

Attention mechanism: Queries are compared with keys to get weights, which then mix the values: softmax(QKᵀ/√d)·V.

## Watch out for

Convolutional neural network (CNN): They're built around local patterns; vision transformers now rival them when there's a lot of data.

Convolution and filters: Filter size, stride and padding all change the output size and what the layer can see.

Pooling: It throws away exact positions, which can hurt tasks that need precise locations.

Recurrent neural network (RNN): It's slow, because steps can't run in parallel, and it forgets long-range context due to vanishing gradients.

LSTM: They are heavier and still sequential; transformers have largely replaced them for language.

Attention mechanism: Cost grows with the square of sequence length, which makes very long contexts expensive.

## Questions

Type: recall
Q: Why are CNNs good at images?
A: They slide small learned filters across the image, detecting local patterns wherever they appear.
Choices: A small grid of weights is slid over the input, producing a map of where its pattern appears. ; Shrinking a feature map by summarising small regions, for example taking the max of each 2×2 block.
Why: Early layers find edges, middle layers find textures and shapes, and deep layers find objects. Weights are shared across positions. They're built around local patterns, vision transformers now rival them when there's a lot of data.

Type: recall
Q: What does a convolutional filter do?
A: A small grid of weights is slid over the input, producing a map of where its pattern appears.
Choices: To compress input into a small code and then rebuild the input from it. ; Adding a layer's input straight to its output, so the layer only learns the change.
Why: Each position gets the dot product of the filter with the patch underneath it. Filter size, stride and padding all change the output size and what the layer can see.

Type: recall
Q: What is pooling in a CNN?
A: Shrinking a feature map by summarising small regions, for example taking the max of each 2×2 block.
Choices: A small grid of weights is slid over the input, producing a map of where its pattern appears. ; Long Short-Term Memory networks use gates to keep information over long sequences.
Why: It cuts computation and makes the network less sensitive to small shifts. It throws away exact positions, which can hurt tasks that need precise locations.

Type: recall
Q: How does an RNN handle sequences?
A: It processes items one at a time, carrying a hidden state that acts as memory of what came before.
Choices: Shrinking a feature map by summarising small regions, for example taking the max of each 2×2 block. ; A way for each position to look at every other position and weigh how relevant it is.
Why: The same weights are applied at every step, updating the state with each new input. It's slow, because steps can't run in parallel, and it forgets long-range context due to vanishing gradients.

Type: recall
Q: What problem did LSTMs solve?
A: Long Short-Term Memory networks use gates to keep information over long sequences.
Choices: A way for each position to look at every other position and weigh how relevant it is. ; A small grid of weights is slid over the input, producing a map of where its pattern appears.
Why: Input, forget and output gates decide what to store, drop and reveal from a cell state that carries memory forward. They are heavier and still sequential, transformers have largely replaced them for language.

Type: recall
Q: What is attention?
A: A way for each position to look at every other position and weigh how relevant it is.
Choices: To compress input into a small code and then rebuild the input from it. ; A learned vector of numbers that represents something, such as a word, image or user.
Why: Queries are compared with keys to get weights, which then mix the values: softmax(QKᵀ/√d)·V. Cost grows with the square of sequence length, which makes very long contexts expensive.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Convolutional neural network (CNN), Convolution and filters, Pooling, Recurrent neural network (RNN)).
Model: Why are CNNs good at images? They slide small learned filters across the image, detecting local patterns wherever they appear. What does a convolutional filter do? A small grid of weights is slid over the input, producing a map of where its pattern appears. What is pooling in a CNN? Shrinking a feature map by summarising small regions, for example taking the max of each 2×2 block.

Type: explain
Q: Compare Convolutional neural network (CNN) and Convolution and filters. What is each one, and what is the key difference between them?
Model: Why are CNNs good at images? They slide small learned filters across the image, detecting local patterns wherever they appear. What does a convolutional filter do? A small grid of weights is slid over the input, producing a map of where its pattern appears.

Type: explain
Q: Compare Pooling and Recurrent neural network (RNN). What is each one, and what is the key difference between them?
Model: What is pooling in a CNN? Shrinking a feature map by summarising small regions, for example taking the max of each 2×2 block. How does an RNN handle sequences? It processes items one at a time, carrying a hidden state that acts as memory of what came before.
