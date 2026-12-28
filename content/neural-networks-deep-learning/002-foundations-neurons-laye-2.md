---
id: foundations-neurons-laye-2
title: Layers, multilayer perceptrons, the forward pass and tensors
unit: foundations-neurons-laye
visuals: photo:Forward pass | links
builds_on: foundations-neurons-laye-1
sources: Multilayer perceptron, Wikipedia => https://en.wikipedia.org/wiki/Multilayer_perceptron ;; Universal approximation theorem, Wikipedia => https://en.wikipedia.org/wiki/Universal_approximation_theorem ;; MNIST database, Wikipedia => https://en.wikipedia.org/wiki/MNIST_database ;; Tensor (machine learning), Wikipedia => https://en.wikipedia.org/wiki/Tensor_(machine_learning)
---

## Why it matters

In this lesson: input, hidden and output layers, the multilayer perceptron, the forward pass, the universal approximation theorem, neural networks versus the brain, and tensors.

Single neurons are limited; layers of them are powerful. This lesson shows how neurons are organized, how data flows through a network to produce a prediction, and why counting parameters tells you how big a model really is.

## The basic idea

A basic network has three kinds of layer. The **input layer** takes in the data, **hidden layers** transform it, and the **output layer** gives the prediction. Each hidden layer builds features from the one before, from simple patterns toward more abstract ones.

A **multilayer perceptron** (MLP) is a fully connected, feed-forward network: every neuron in one layer connects to every neuron in the next, and data flows one way.

In a **forward pass**, data moves through the layers: each multiplies by its weights, adds biases, applies its activation and passes the result on. A forward pass makes a prediction but learns nothing; learning needs the backward pass.

The **universal approximation theorem**, proved by George Cybenko in 1989 and extended by others, says a network with one wide enough hidden layer can approximate any continuous function as closely as you like.

Artificial networks are only loosely inspired by brains. Real neurons spike, rewire and use chemistry; artificial ones do simple arithmetic.

A **tensor** is a multi-dimensional array of numbers: a scalar, vector, matrix or higher. Data, weights and activations are all stored as tensors, and GPUs process them in parallel.

## How it works

Example: The MNIST dataset holds 28 x 28 pixel images of handwritten digits, so each image is 784 numbers. A small MLP for it might have 784 inputs, one hidden layer of 128 neurons and 10 outputs, one per digit. The first layer has 784 x 128 weights plus 128 biases, which is 100,480 parameters. The output layer has 128 x 10 + 10 = 1,290. The total is 101,770 learnable numbers. A batch of 32 colour images of 224 x 224 pixels is a tensor of shape (32, 3, 224, 224), holding 4,816,896 numbers.

## Watch out for

The universal approximation theorem proves a suitable network exists; it does not say training will find it, how big it must be, or that it will work well on new data. And MLPs ignore structure, such as which pixels are neighbours or which word comes first, which is why convolutional networks and transformers do better on images and text.

## Questions

Type: short
Q: Which layer gives the network's prediction?
A: The output layer
Also: output layer
Choices: The input layer ; The first hidden layer ; The bias layer
Why: Input takes data in, hidden layers transform it, output predicts.

Type: short
Q: What makes a multilayer perceptron "fully connected"?
A: Every neuron connects to every neuron in the next layer
Also: each neuron links to all neurons in the next layer
Choices: It is connected to the internet ; All layers share one weight ; Data flows in a loop
Why: Each layer passes its full output to every unit in the next.

Type: short
Q: How many weights connect a 784-input layer to a 128-neuron hidden layer?
A: 100,352
Also: 100352 ; 784 x 128
Choices: 912 ; 100,480 ; 128
Why: 784 x 128 = 100,352 weights; adding 128 biases gives 100,480 parameters.

Type: short
Q: Does a forward pass make the network learn?
A: No
Choices: Yes, every time ; Only on the first pass ; Only with ReLU
Why: Learning needs the backward pass to update the weights.

Type: short
Q: What does the universal approximation theorem guarantee?
A: A wide enough network can approximate any continuous function
Also: it can approximate any continuous function
Choices: Training will always find the best network ; Bigger networks never overfit ; Networks think like brains
Why: It proves existence, not that training will succeed.

Type: short
Q: What is a tensor in deep learning?
A: A multi-dimensional array of numbers
Also: multidimensional array
Choices: A type of neuron ; A training algorithm ; A loss function
Why: Scalars, vectors and matrices are all tensors.

Type: short
Q: How many numbers are in a tensor of shape (2, 3, 4)?
A: 24
Choices: 9 ; 234 ; 12
Why: Multiply the dimensions: 2 x 3 x 4 = 24.
