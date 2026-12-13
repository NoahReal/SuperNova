---
id: foundations-neurons-laye-2
title: Layers: input, hidden, output, Multilayer perceptron (MLP) and Forward pass
unit: foundations-neurons-laye
visuals: cmap:Layers: input, hidden, output ; Multilayer perceptron (MLP) ; Forward pass ; Universal approximation theorem ; Neural network vs the brain ; Tensor | links
builds_on: foundations-neurons-laye-1
photo_from: neural-networks-deep-learning/foundations-neurons-laye-2
---

## Why it matters

In this lesson: Layers: input, hidden, output, Multilayer perceptron (MLP), Forward pass, Universal approximation theorem, Neural network vs the brain and Tensor.

## The basic idea

What are the three kinds of layers in a basic network? The input layer takes in the data, hidden layers transform it, and the output layer gives the prediction.

What is a multilayer perceptron? A fully connected feed-forward network with one or more hidden layers.

What happens in a forward pass? Input data flows through the layers to produce a prediction.

What does the universal approximation theorem say? A network with even one wide enough hidden layer can approximate any continuous function to any accuracy.

How close are artificial neural networks to real brains? Loosely inspired by them, but far simpler: real neurons spike, rewire and use chemistry.

What is a tensor in deep learning? A multi-dimensional array of numbers: a scalar, a vector, a matrix, or more dimensions.

## How it works

Layers: input, hidden, output: Each hidden layer builds features out of the one before it, from simple patterns to more abstract ones.

Multilayer perceptron (MLP): Every neuron in a layer connects to every neuron in the next, and data flows in one direction from input to output.

Forward pass: Each layer multiplies by its weights, adds biases and applies its activation, then hands the result on.

Universal approximation theorem: Enough non-linear neurons, combined, can bend into any shape of function.

Neural network vs the brain: The shared idea is many simple units whose connection strengths change with experience.

Tensor: Images, batches and weights are all stored as tensors, and GPUs process tensor maths in parallel.

## Watch out for

Layers: input, hidden, output: More layers add power but also make training harder and the model harder to interpret.

Multilayer perceptron (MLP): It ignores structure such as the layout of pixels or word order, so CNNs and transformers do better on images and text.

Forward pass: A forward pass alone learns nothing; learning needs the backward pass.

Universal approximation theorem: It proves such a network exists, not that training will find it or that it will generalise.

Neural network vs the brain: Treating ANNs as brain models can mislead; they learn very differently, using backprop and huge amounts of data.

Tensor: Getting the shapes to line up is the most common source of bugs.

## Questions

Type: recall
Q: What are the three kinds of layers in a basic network?
A: The input layer takes in the data, hidden layers transform it, and the output layer gives the prediction.
Choices: Frank Rosenblatt's 1958 single-layer neural network, one of the first machines that learned from examples. ; A weighted sum of its inputs plus a bias, passed through an activation function.
Why: Each hidden layer builds features out of the one before it, from simple patterns to more abstract ones. More layers add power but also make training harder and the model harder to interpret.

Type: recall
Q: What is a multilayer perceptron?
A: A fully connected feed-forward network with one or more hidden layers.
Choices: Rectified Linear Unit: output = max(0, x). ; They add non-linearity, so stacked layers can model curved, complex relationships.
Why: Every neuron in a layer connects to every neuron in the next, and data flows in one direction from input to output. It ignores structure such as the layout of pixels or word order, so CNNs and transformers do better on images and text.

Type: recall
Q: What happens in a forward pass?
A: Input data flows through the layers to produce a prediction.
Choices: Rectified Linear Unit: output = max(0, x). ; A weighted sum of its inputs plus a bias, passed through an activation function.
Why: Each layer multiplies by its weights, adds biases and applies its activation, then hands the result on. A forward pass alone learns nothing, learning needs the backward pass.

Type: recall
Q: What does the universal approximation theorem say?
A: A network with even one wide enough hidden layer can approximate any continuous function to any accuracy.
Choices: The input layer takes in the data, hidden layers transform it, and the output layer gives the prediction. ; They add non-linearity, so stacked layers can model curved, complex relationships.
Why: Enough non-linear neurons, combined, can bend into any shape of function. It proves such a network exists, not that training will find it or that it will generalise.

Type: recall
Q: How close are artificial neural networks to real brains?
A: Loosely inspired by them, but far simpler: real neurons spike, rewire and use chemistry.
Choices: A network with even one wide enough hidden layer can approximate any continuous function to any accuracy. ; Input data flows through the layers to produce a prediction.
Why: The shared idea is many simple units whose connection strengths change with experience. Treating ANNs as brain models can mislead, they learn very differently, using backprop and huge amounts of data.

Type: recall
Q: What is a tensor in deep learning?
A: A multi-dimensional array of numbers: a scalar, a vector, a matrix, or more dimensions.
Choices: The input layer takes in the data, hidden layers transform it, and the output layer gives the prediction. ; Loosely inspired by them, but far simpler: real neurons spike, rewire and use chemistry.
Why: Images, batches and weights are all stored as tensors, and GPUs process tensor maths in parallel. Getting the shapes to line up is the most common source of bugs.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Layers: input, hidden, output, Multilayer perceptron (MLP), Forward pass, Universal approximation theorem).
Model: What are the three kinds of layers in a basic network? The input layer takes in the data, hidden layers transform it, and the output layer gives the prediction. What is a multilayer perceptron? A fully connected feed-forward network with one or more hidden layers. What happens in a forward pass? Input data flows through the layers to produce a prediction.

Type: explain
Q: Compare Layers: input, hidden, output and Multilayer perceptron (MLP). What is each one, and what is the key difference between them?
Model: What are the three kinds of layers in a basic network? The input layer takes in the data, hidden layers transform it, and the output layer gives the prediction. What is a multilayer perceptron? A fully connected feed-forward network with one or more hidden layers.

Type: explain
Q: Compare Forward pass and Universal approximation theorem. What is each one, and what is the key difference between them?
Model: What happens in a forward pass? Input data flows through the layers to produce a prediction. What does the universal approximation theorem say? A network with even one wide enough hidden layer can approximate any continuous function to any accuracy.
