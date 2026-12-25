---
id: architectures-2
title: Transformers, residual connections and generative models
unit: architectures
visuals: photo:Residual neural network | links
builds_on: architectures-1
photo_from: neural-networks-deep-learning/architectures-2
sources: Residual neural network, Wikipedia => https://en.wikipedia.org/wiki/Residual_neural_network ;; Transformer (deep learning architecture), Wikipedia => https://en.wikipedia.org/wiki/Transformer_(deep_learning_architecture) ;; Generative adversarial network, Wikipedia => https://en.wikipedia.org/wiki/Generative_adversarial_network ;; Diffusion model, Wikipedia => https://en.wikipedia.org/wiki/Diffusion_model
---

## Why it matters

In this lesson: the transformer, residual connections, autoencoders, GANs, diffusion models and embeddings.

These designs are behind nearly every AI headline of the last decade: chatbots, image generators and deepfakes. Each solved a specific problem, and knowing which problem tells you what each one is good at.

## The basic idea

The **transformer**, introduced in the 2017 paper "Attention Is All You Need", drops recurrence and relies on self-attention. All tokens are processed in parallel, which suits GPUs and lets models scale to enormous data sets. Attention alone has no sense of word order, so transformers add positional encodings. They need a lot of data and compute.

A **residual connection** (or skip connection) adds a layer's input straight to its output, so the layer only has to learn the change. Gradients can flow back through the shortcut untouched, which made networks with 100 or more layers trainable. It has so little downside that it's now standard in almost every deep design, transformers included.

An **embedding** is a learned list of numbers representing a word, image or user. Similar things land close together, so maths on vectors captures meaning, though embeddings also absorb the biases of their training data.

## How it works

Three designs generate new data. An **autoencoder** squeezes its input through a narrow "bottleneck" code and then rebuilds it, so the code keeps the essentials. Its rebuilt outputs tend to be blurry, but it's useful for compression, removing noise and spotting anomalies.

A **generative adversarial network (GAN)**, introduced by Ian Goodfellow and colleagues in 2014, pits a generator that makes fakes against a discriminator that tries to spot them; each improves by competing. GANs produce sharp images but are unstable to train and can "mode collapse" into producing only a few kinds of output.

A **diffusion model** is trained to predict the noise added to images at each step of a gradual noising process. To generate, it starts from pure noise and runs the steps backwards, usually guided by a text prompt. It's more stable than a GAN but slower, because it needs many steps, though newer samplers cut the count. Diffusion now powers most image generators.

Example: Residual connections won the 2015 ImageNet contest. A Microsoft Research team led by Kaiming He entered ResNet, a network 152 layers deep, which reached a top-5 error of 3.57%. Compare AlexNet in 2012: 8 layers and 15.3% error. ResNet was 152 ÷ 8 = 19 times deeper and cut the error by about 15.3 ÷ 3.57 ≈ 4.3 times. Before skip connections, simply adding layers often made networks worse, because gradients faded before reaching the early layers.

## Watch out for

The transformer is an architecture, not a product. ChatGPT, Claude, Gemini, translation systems and many image models all use transformers, but they differ hugely in training data, size and fine-tuning. Saying a model "uses a transformer" tells you its skeleton, not what it can do.

## Questions

Type: short
Q: What does a transformer use instead of recurrence?
A: Self-attention
Also: attention
Choices: Convolution only ; Pooling ; Gates like an LSTM
Why: Self-attention processes all tokens at once, which suits GPUs.

Type: short
Q: Why do transformers need positional encodings?
A: Attention on its own has no sense of word order
Choices: To save memory ; To compress the input ; To stop overfitting
Why: Without them, "dog bites man" and "man bites dog" would look the same.

Type: short
Q: What does a residual connection add to a layer's output?
A: The layer's own input
Choices: Random noise ; The final prediction ; A copy of the loss
Why: The layer then only learns the change, and gradients flow through the shortcut.

Type: short
Q: In a GAN, what does the discriminator do?
A: Tries to tell real data from the generator's fakes
Choices: Generates new images ; Compresses the input ; Adds noise to images
Why: The generator improves by learning to fool it.

Type: short
Q: How does a diffusion model generate an image?
A: It starts from noise and removes it step by step
Choices: It copies parts of training images ; It runs a GAN backwards ; It draws edges and then fills colours
Why: It learned to predict the noise at each step, so it can reverse the process.

Type: short
Q: ResNet had 152 layers and AlexNet had 8. How many times deeper was ResNet?
A: 19 times
Also: 19
Choices: 8 times ; 144 times ; 4.3 times
Why: 152 ÷ 8 = 19.

Type: explain
Q: Why did residual connections make very deep networks trainable?
Model: In a deep plain network, gradients are multiplied through every layer on the way back and can shrink to almost nothing before reaching the early layers. A skip connection gives the gradient a direct path around each layer, so it reaches early layers intact, and each layer only needs to learn a small change to its input rather than a whole new transformation.
Why: A shortcut for gradients removed the main barrier to depth.
