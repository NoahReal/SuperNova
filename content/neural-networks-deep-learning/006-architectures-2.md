---
id: architectures-2
title: Transformers, skip connections, autoencoders, GANs, diffusion and embeddings
unit: architectures
visuals: photo:Residual neural network | links
builds_on: architectures-1
sources: Transformer (deep learning architecture), Wikipedia => https://en.wikipedia.org/wiki/Transformer_(deep_learning_architecture) ;; Residual neural network, Wikipedia => https://en.wikipedia.org/wiki/Residual_neural_network ;; Generative adversarial network, Wikipedia => https://en.wikipedia.org/wiki/Generative_adversarial_network ;; Word2vec, Wikipedia => https://en.wikipedia.org/wiki/Word2vec
---

## Why it matters

In this lesson: the transformer, residual connections, autoencoders, generative adversarial networks, diffusion models and embeddings.

These are the building blocks of today's AI: transformers power chatbots, diffusion models make images from text, and embeddings let search engines find meaning rather than exact words.

## The basic idea

The **transformer**, introduced in the 2017 paper "Attention Is All You Need", replaces recurrence with self-attention. All tokens are processed in parallel, which suits GPUs and lets models scale to enormous datasets. Because it has no built-in sense of order, it adds positional encodings.

A **residual** or **skip connection** adds a layer's input straight to its output, so the layer only has to learn the change. Gradients flow through the shortcut, which made networks with 100+ layers trainable; ResNet won the 2015 ImageNet competition with 152 layers.

An **autoencoder** squeezes its input into a small code, the bottleneck, and then rebuilds the input from it. It is used for compression, denoising and spotting anomalies.

A **GAN**, introduced by Ian Goodfellow and colleagues in 2014, pits a generator that makes fakes against a discriminator that tries to spot them; each improves by competing.

A **diffusion model** learns to reverse a gradual noising process, starting from pure noise and removing it step by step, often guided by a text prompt.

An **embedding** is a learned vector of numbers representing a word, image or user. Similar things end up close together.

## How it works

Closeness of embeddings is often measured with cosine similarity: the dot product divided by the product of the lengths, ranging from -1 to 1.

Example: Suppose toy embeddings are cat = (0.9, 0.8), dog = (0.8, 0.9) and car = (0.1, -0.7). For cat and dog, the dot product is 0.72 + 0.72 = 1.44, and each length squared is 1.45, so the similarity is 1.44 / 1.45, about 0.99. For cat and car, the dot product is 0.09 - 0.56 = -0.47, and the similarity is about -0.55. In 2013, Google's word2vec showed real embeddings capture relations: king - man + woman lands near queen.

## Watch out for

Embeddings absorb the patterns of their training text, including stereotypes. Early word embeddings placed some job titles closer to "man" or "woman" in ways that reflected bias in the source text. Systems built on them can repeat that bias unless it is measured and reduced.

## Questions

Type: short
Q: Which 2017 paper introduced the transformer?
A: Attention Is All You Need
Also: "Attention Is All You Need"
Choices: ImageNet Classification with Deep CNNs ; Generative Adversarial Nets ; Learning Representations by Back-propagating Errors
Why: It replaced recurrence with self-attention.

Type: short
Q: What does a residual connection add to a layer's output?
A: The layer's own input
Also: its input ; the input
Choices: Random noise ; The previous layer's gradient ; The loss
Why: The layer only learns the change, and gradients flow through the shortcut.

Type: short
Q: What two networks compete in a GAN?
A: A generator and a discriminator
Also: generator and discriminator
Choices: An encoder and a decoder ; A teacher and a student ; A query and a key
Why: The generator makes fakes; the discriminator tries to catch them.

Type: short
Q: How does a diffusion model generate an image?
A: It starts from noise and removes it step by step
Also: reverses a noising process
Choices: It copies a stored photo ; It draws pixels left to right ; It combines two real images
Why: It is trained to predict the noise added at each step.

Type: short
Q: What is the cosine similarity of (1, 0) and (0, 1)?
A: 0
Also: zero
Choices: 1 ; -1 ; 0.5
Why: The dot product is 0, so the vectors are unrelated (perpendicular).

Type: short
Q: Why do transformers need positional encodings?
A: Attention alone has no sense of word order
Also: they have no built-in order
Choices: To store the vocabulary ; To speed up GPUs ; To reduce the number of layers
Why: Processing tokens in parallel loses their order unless it is added.

Type: explain
Q: Why did residual connections make very deep networks trainable?
Model: In a deep network, gradients must pass back through every layer and can shrink to almost nothing. A skip connection gives them a direct path around each layer, so the signal reaches early layers intact. Each layer also only needs to learn a small adjustment to its input, which is easier than learning a whole new transformation.
Why: Shortcuts keep gradients flowing.
