---
id: extra-depth-ii-4
title: QR codes, NFC, algorithms and how AI models learn
unit: extra-depth-ii
visuals: photo:QR code | links
builds_on: extra-depth-ii-3
photo_from: how-modern-tech-works/extra-depth-ii-4
sources: QR code, Wikipedia => https://en.wikipedia.org/wiki/QR_code ;; Near-field communication, Wikipedia => https://en.wikipedia.org/wiki/Near-field_communication ;; Binary search, Wikipedia => https://en.wikipedia.org/wiki/Binary_search ;; Artificial neural network, Wikipedia => https://en.wikipedia.org/wiki/Neural_network_(machine_learning)
---

## Why it matters

In this lesson: QR codes, NFC, algorithms, machine learning, neural networks, LLMs and training.

You tap to pay and scan codes at restaurants without thinking about it. Behind both sit clever engineering choices, and behind the AI tools you use sits one big idea: algorithms that write their own rules from data. This lesson connects the two.

## The basic idea

A **QR code** stores data in a grid of black and white squares that a camera reads. It was invented in 1994 by Masahiro Hara at Denso Wave, a Toyota supplier, to track car parts. The three big corner squares tell the camera where the code is and which way up it sits. QR codes use Reed–Solomon error correction, so even with part of the code damaged or covered, at the highest level up to about 30%, the data can still be recovered. That's why logos can sit in the middle of some codes.

**NFC** (near-field communication) is radio at 13.56 MHz that works only over a few centimetres. Tap-to-pay uses it; the tiny range is a security feature, because a thief can't easily read your card from across a room.

## How it works

An **algorithm** is a precise step-by-step procedure, and how its work grows with the size of the problem matters enormously. **Machine learning** is a different kind of algorithm: instead of a person writing the steps, the system learns patterns from data. A **neural network** is a model made of layers of connected units, each multiplying its inputs by weights, adding them up and passing the result on. **Training** adjusts those weights using data to reduce error, through backpropagation and gradient descent. Stack enough layers and you have deep learning. A **large language model** is a very large neural network, usually a transformer, trained on huge amounts of text to predict and generate language.

Example: Suppose you need to find one name in a sorted list of 1 million. Checking one by one could take up to 1,000,000 steps. Binary search opens the list in the middle, sees which half the name must be in, throws away the other half, and repeats. Each step halves the list, and 2 to the power of 20 is 1,048,576, so binary search never needs more than 20 steps. Double the list to 2 million and it needs just one more step. Choosing a better algorithm can beat buying a faster computer by a factor of thousands.

## Watch out for

A neural network is not a copy of a brain. Its "neurons" are simple arithmetic, it learns through backpropagation, which brains almost certainly don't use, and it needs far more examples than a child does. The brain inspired the idea; the resemblance mostly stops there.

## Questions

Type: short
Q: What were QR codes originally invented to do in 1994?
A: Track car parts
Choices: Process payments ; Share website links ; Store boarding passes
Why: Masahiro Hara at Denso Wave designed them for Toyota's supply chain.

Type: short
Q: Why can a QR code still be read with part of it covered?
A: It uses error correction
Also: Reed–Solomon error correction ; Reed-Solomon
Choices: The camera guesses the missing squares randomly ; The code repeats itself in every corner ; Phones download the missing part online
Why: At the highest level, up to about 30% of the code can be damaged and still read.

Type: short
Q: Why is NFC's very short range useful for payments?
A: It makes it hard to read a card from a distance
Choices: It makes payments faster ; It lets it work without electricity ; It increases battery life
Why: A range of a few centimetres means you have to deliberately tap.

Type: short
Q: What is the most steps binary search needs to find an item in a sorted list of 1 million?
A: 20
Also: twenty
Choices: 10 ; 1,000 ; 500,000
Why: Each step halves the list, and 2 to the power of 20 is just over 1 million.

Type: short
Q: If the sorted list doubles to 2 million items, how many more steps does binary search need?
A: One
Also: 1
Choices: Twenty ; A million ; Two
Why: One extra halving handles twice as many items.

Type: short
Q: In machine learning, what does training do?
A: Adjusts the model's weights using data to reduce error
Choices: Writes the rules by hand ; Deletes incorrect data ; Makes the model run on more computers
Why: Backpropagation and gradient descent nudge weights toward better answers.

Type: explain
Q: Why can a better algorithm matter more than a faster computer?
Model: A faster computer speeds up every step by a fixed amount, say twice as fast. A better algorithm can cut the number of steps by a huge and growing factor, like binary search needing 20 steps instead of up to 1,000,000. As problems get bigger, that gap keeps widening.
Why: How work grows with problem size usually decides what's practical.
