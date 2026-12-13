---
id: architectures-2
title: Transformer, Residual connection (ResNet) and Autoencoder
unit: architectures
visuals: cmap:Transformer ; Residual connection (ResNet) ; Autoencoder ; Generative adversarial network (GAN) ; Diffusion model ; Embedding | links
builds_on: architectures-1
photo_from: neural-networks-deep-learning/architectures-2
---

## Why it matters

In this lesson: Transformer, Residual connection (ResNet), Autoencoder, Generative adversarial network (GAN), Diffusion model and Embedding.

## The basic idea

What is a transformer, and why did it take over? An architecture built on self-attention instead of recurrence, introduced in 'Attention Is All You Need' (2017).

What is a residual or skip connection? Adding a layer's input straight to its output, so the layer only learns the change.

What does an autoencoder learn? To compress input into a small code and then rebuild the input from it.

How does a GAN work? A generator makes fakes and a discriminator tries to spot them, and each improves by competing.

How do diffusion models generate images? They learn to reverse a gradual noising process, turning pure noise into an image step by step.

What is an embedding? A learned vector of numbers that represents something, such as a word, image or user.

## How it works

Transformer: All tokens are processed in parallel, which suits GPUs and lets models scale to huge datasets.

Residual connection (ResNet): Gradients can flow straight through the shortcut, which made 100+ layer networks trainable (ResNet, 2015).

Autoencoder: The encoder squeezes the input into a 'bottleneck' and the decoder reconstructs it, so the code keeps the essentials.

Generative adversarial network (GAN): The generator learns from the discriminator's feedback until its fakes look real.

Diffusion model: A network is trained to predict the noise added at each step; generation runs the steps backwards, often guided by a text prompt.

Embedding: Similar things end up close together in the vector space, so maths on vectors captures meaning.

## Watch out for

Transformer: It needs a lot of data and compute, and it has no built-in sense of order, so it uses positional encodings.

Residual connection (ResNet): Very little downside; it is now standard in almost every deep architecture.

Autoencoder: Rebuilt outputs can be blurry; it's used for compression, denoising and anomaly detection.

Generative adversarial network (GAN): Training is unstable and can 'mode collapse' into producing only a few kinds of output.

Diffusion model: Many steps make generation slower than a GAN, though newer samplers cut the step count.

Embedding: Embeddings absorb the biases of their training data.

## Questions

Type: recall
Q: What is a transformer, and why did it take over?
A: An architecture built on self-attention instead of recurrence, introduced in 'Attention Is All You Need' (2017).
Choices: A small grid of weights is slid over the input, producing a map of where its pattern appears. ; Shrinking a feature map by summarising small regions, for example taking the max of each 2×2 block.
Why: All tokens are processed in parallel, which suits GPUs and lets models scale to huge datasets. It needs a lot of data and compute, and it has no built-in sense of order, so it uses positional encodings.

Type: recall
Q: What is a residual or skip connection?
A: Adding a layer's input straight to its output, so the layer only learns the change.
Choices: A way for each position to look at every other position and weigh how relevant it is. ; Shrinking a feature map by summarising small regions, for example taking the max of each 2×2 block.
Why: Gradients can flow straight through the shortcut, which made 100+ layer networks trainable (ResNet, 2015). Very little downside, it is now standard in almost every deep architecture.

Type: recall
Q: What does an autoencoder learn?
A: To compress input into a small code and then rebuild the input from it.
Choices: A small grid of weights is slid over the input, producing a map of where its pattern appears. ; An architecture built on self-attention instead of recurrence, introduced in 'Attention Is All You Need' (2017).
Why: The encoder squeezes the input into a 'bottleneck' and the decoder reconstructs it, so the code keeps the essentials. Rebuilt outputs can be blurry, it's used for compression, denoising and anomaly detection.

Type: recall
Q: How does a GAN work?
A: A generator makes fakes and a discriminator tries to spot them, and each improves by competing.
Choices: It processes items one at a time, carrying a hidden state that acts as memory of what came before. ; Adding a layer's input straight to its output, so the layer only learns the change.
Why: The generator learns from the discriminator's feedback until its fakes look real. Training is unstable and can 'mode collapse' into producing only a few kinds of output.

Type: recall
Q: How do diffusion models generate images?
A: They learn to reverse a gradual noising process, turning pure noise into an image step by step.
Choices: A generator makes fakes and a discriminator tries to spot them, and each improves by competing. ; Shrinking a feature map by summarising small regions, for example taking the max of each 2×2 block.
Why: A network is trained to predict the noise added at each step, generation runs the steps backwards, often guided by a text prompt. Many steps make generation slower than a GAN, though newer samplers cut the step count.

Type: recall
Q: What is an embedding?
A: A learned vector of numbers that represents something, such as a word, image or user.
Choices: They learn to reverse a gradual noising process, turning pure noise into an image step by step. ; It processes items one at a time, carrying a hidden state that acts as memory of what came before.
Why: Similar things end up close together in the vector space, so maths on vectors captures meaning. Embeddings absorb the biases of their training data.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Transformer, Residual connection (ResNet), Autoencoder, Generative adversarial network (GAN)).
Model: What is a transformer, and why did it take over? An architecture built on self-attention instead of recurrence, introduced in 'Attention Is All You Need' (2017). What is a residual or skip connection? Adding a layer's input straight to its output, so the layer only learns the change. What does an autoencoder learn? To compress input into a small code and then rebuild the input from it.

Type: explain
Q: Compare Transformer and Residual connection (ResNet). What is each one, and what is the key difference between them?
Model: What is a transformer, and why did it take over? An architecture built on self-attention instead of recurrence, introduced in 'Attention Is All You Need' (2017). What is a residual or skip connection? Adding a layer's input straight to its output, so the layer only learns the change.

Type: explain
Q: Compare Autoencoder and Generative adversarial network (GAN). What is each one, and what is the key difference between them?
Model: What does an autoencoder learn? To compress input into a small code and then rebuild the input from it. How does a GAN work? A generator makes fakes and a discriminator tries to spot them, and each improves by competing.
