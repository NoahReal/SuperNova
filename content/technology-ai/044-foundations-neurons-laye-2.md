---
id: foundations-neurons-laye-2
title: Layers, the forward pass and tensors
unit: foundations-neurons-laye
visuals: photo:Forward pass | links
builds_on: foundations-neurons-laye-1
photo_from: neural-networks-deep-learning/foundations-neurons-laye-2
sources: Multilayer perceptron, Wikipedia => https://en.wikipedia.org/wiki/Multilayer_perceptron ;; Universal approximation theorem, Wikipedia => https://en.wikipedia.org/wiki/Universal_approximation_theorem ;; MNIST database, Wikipedia => https://en.wikipedia.org/wiki/MNIST_database ;; Tensor (machine learning), Wikipedia => https://en.wikipedia.org/wiki/Tensor_(machine_learning)
---

## Why it matters

In this lesson: input, hidden and output layers, the multilayer perceptron, the forward pass, the universal approximation theorem, neural networks versus the brain, and tensors.

Once you know what one neuron does, the next question is how thousands of them are arranged and how data moves through them. This structure decides how many parameters a model has, how much memory it needs, and what kinds of problems it can handle.

## The basic idea

A basic network has three kinds of **layers**. The **input layer** holds the raw data, such as the pixel values of an image. One or more **hidden layers** transform it, each building features out of the layer before, from simple patterns like edges to more abstract ones like shapes. The **output layer** gives the prediction, such as a probability for each digit 0 to 9.

A **multilayer perceptron (MLP)** is the classic version: every neuron in a layer connects to every neuron in the next, and data flows one way, from input to output. Running data through it is the **forward pass**: each layer multiplies by its weights, adds its biases, applies its activation and hands the result on.

## How it works

Why does this work at all? The **universal approximation theorem**, proved by George Cybenko in 1989 and extended by Kurt Hornik and others, shows that a network with even one hidden layer, if it's wide enough, can approximate any continuous function as closely as you like. Enough non-linear neurons combined can bend into almost any shape.

Inside a computer, all this data lives in **tensors**: multi-dimensional arrays of numbers. A single number is a 0-dimensional tensor, a list is 1-D, a grid (matrix) is 2-D, and a batch of colour images is 4-D. GPUs are built to do tensor maths in parallel.

Artificial networks were loosely inspired by brains, which share the idea of many simple units whose connection strengths change with experience. But real neurons fire electrical spikes, rewire themselves and use chemistry, and the human brain has about 86 billion of them.

Example: Count the parameters in an MLP that reads handwritten digits from the MNIST data set. Each image is 28 × 28 = 784 pixels, so the input layer has 784 values. Use one hidden layer of 128 neurons: that needs 784 × 128 = 100,352 weights plus 128 biases, or 100,480. The output layer has 10 neurons: 128 × 10 = 1,280 weights plus 10 biases, or 1,290. Total: 101,770 parameters for a small network. A batch of 32 such images fed in together forms a tensor of shape 32 × 784.

## Watch out for

The universal approximation theorem says a suitable network exists, not that training will find it, how big it must be, or that it will work on new data. And MLPs ignore structure, such as which pixels are neighbours or the order of words, which is why CNNs and transformers do much better on images and text.

## Questions

Type: short
Q: Which layer of a network produces the prediction?
A: The output layer
Also: output
Choices: The input layer ; The first hidden layer ; The bias layer
Why: Input layers hold data, hidden layers transform it, output layers give the answer.

Type: short
Q: What happens during a forward pass?
A: Data flows through the layers to produce a prediction
Choices: The weights are updated from the error ; The data set is shuffled ; The network deletes unused neurons
Why: Updating weights needs a backward pass; the forward pass only computes outputs.

Type: short
Q: What does the universal approximation theorem guarantee?
A: A wide enough network can approximate any continuous function
Choices: Training always finds the best weights ; Deeper networks never overfit ; Any network will work on new data
Why: It proves such a network exists, not that training will find it.

Type: short
Q: How many weights connect a 784-pixel input layer to a hidden layer of 128 neurons?
A: 100,352
Also: 100352
Choices: 912 ; 10,035 ; 1,003,520
Why: Every input connects to every hidden neuron: 784 × 128 = 100,352.

Type: short
Q: A batch of colour images is stored as which kind of tensor?
A: A 4-dimensional tensor
Also: 4-D ; four-dimensional
Choices: A single number ; A 1-dimensional list ; A 2-dimensional matrix
Why: The dimensions are batch, height, width and colour channels.

Type: short
Q: About how many neurons does the human brain have?
A: About 86 billion
Also: 86 billion
Choices: About 86 million ; About 8.6 trillion ; About 100,000
Why: Artificial networks borrow the idea of many simple units, but brains are far more complex.

Type: explain
Q: Why do MLPs struggle with images compared with convolutional networks?
Model: An MLP connects every pixel to every neuron and treats the image as a flat list, so it doesn't know which pixels are neighbours and must relearn a pattern separately at every position. It also needs huge numbers of weights. A CNN slides small shared filters across the image, so it uses local structure and recognises a pattern wherever it appears.
Why: Building the data's structure into the design makes learning easier and cheaper.
