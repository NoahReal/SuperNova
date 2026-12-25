---
id: milestones-timeline-2
title: Modern AI milestones, 2016 to 2024
unit: milestones-timeline
visuals: cmap:2016 · AlphaGo ; 2017 · Transformer ; 2020 · GPT-3 ; 2022 · ChatGPT ; 2024 · Nobel Prizes for neural networks | links
builds_on: milestones-timeline-1
photo_from: neural-networks-deep-learning/milestones-timeline-2
sources: AlphaGo versus Lee Sedol, Wikipedia => https://en.wikipedia.org/wiki/AlphaGo_versus_Lee_Sedol ;; GPT-3, Wikipedia => https://en.wikipedia.org/wiki/GPT-3 ;; Nobel Prize in Chemistry 2024, NobelPrize.org => https://www.nobelprize.org/prizes/chemistry/2024/summary/ ;; Nobel Prize in Physics 2024, NobelPrize.org => https://www.nobelprize.org/prizes/physics/2024/summary/
---

## Why it matters

In this lesson: AlphaGo in 2016, the transformer in 2017, GPT-3 in 2020, ChatGPT in 2022 and the 2024 Nobel Prizes for neural networks.

In eight years, AI went from beating one champion at one board game to being used by hundreds of millions of people and honoured with Nobel Prizes. Each milestone added one ingredient: search and self-play, a scalable architecture, sheer size, usability and scientific recognition.

## The basic idea

In March 2016 DeepMind's **AlphaGo** beat Lee Sedol, one of the world's best Go players, 4 games to 1 in Seoul. Go has far too many positions to search by brute force, so AlphaGo combined a policy network that suggested promising moves, a value network that judged positions, and tree search, and improved through self-play. It was narrow, though: superhuman at Go and useless at anything else.

In 2017 Google researchers published "Attention Is All You Need", introducing the **transformer**, built entirely on attention. Processing all tokens in parallel let models train on far more data, leading to BERT, GPT and today's LLMs, although attention's cost grows quickly with sequence length.

## How it works

In 2020 OpenAI's **GPT-3**, with 175 billion parameters, showed that scale alone unlocked few-shot, in-context learning: it could do new tasks just from examples in the prompt. Training cost millions of dollars, and it still hallucinated.

On November 30, 2022, OpenAI launched **ChatGPT**. Instruction tuning and human feedback (RLHF) made a GPT model helpful in conversation, and a simple chat window brought LLMs to the mass public. It also raised questions about accuracy, cheating, jobs and safety that are still being worked through.

In October 2024 the **Nobel Prizes** recognised neural networks as a foundation of modern science. John Hopfield and Geoffrey Hinton won the Physics prize for foundational discoveries enabling machine learning with artificial neural networks. In Chemistry, Demis Hassabis and John Jumper shared half for AlphaFold's protein-structure predictions, and David Baker won the other half for computational protein design. Hinton and Hassabis have both warned about risks from advanced AI.

Example: In game 2 against Lee Sedol, AlphaGo played its now-famous Move 37, a shoulder hit on the fifth line that commentators first took for a mistake. AlphaGo's own policy network had estimated that a human would play it only about 1 time in 10,000, yet it proved decisive. Scale shows up in GPT-3 too: its predecessor GPT-2, released in 2019, had 1.5 billion parameters, so GPT-3 was 175 ÷ 1.5 ≈ 117 times larger, only a year later.

## Watch out for

ChatGPT didn't come from a new invention in 2022. It ran on a fine-tuned member of the GPT-3.5 family, built on the 2017 transformer. What changed was instruction tuning, RLHF and a free, easy interface. Many milestones are about making existing technology usable, not just more powerful.

## Questions

Type: order
Q: Put these milestones in order, earliest first.
Items: AlphaGo beats Lee Sedol ; Transformer paper ; GPT-3 ; ChatGPT launch ; AI Nobel Prizes
Why: 2016, 2017, 2020, 2022 and 2024.

Type: short
Q: Which two networks guided AlphaGo's search?
A: A policy network and a value network
Also: policy and value networks
Choices: A generator and a discriminator ; An encoder and a decoder ; A CNN and an LSTM
Why: One suggested promising moves; the other judged who was winning.

Type: short
Q: According to AlphaGo's policy network, about how often would a human play Move 37?
A: About 1 in 10,000
Also: 1 in 10,000
Choices: About 1 in 10 ; About 1 in 100 ; About 1 in a billion
Why: Its rarity is why commentators first thought it was a mistake.

Type: short
Q: GPT-3 had 175 billion parameters and GPT-2 had 1.5 billion. About how many times larger was GPT-3?
A: About 117 times
Also: 117
Choices: About 12 times ; About 1,170 times ; About 17 times
Why: 175 ÷ 1.5 ≈ 117.

Type: short
Q: What did GPT-3 show that scale could unlock?
A: Few-shot, in-context learning
Also: in-context learning ; few-shot learning
Choices: Perfect factual accuracy ; Image generation from noise ; Playing Go at superhuman level
Why: It could do new tasks from a few examples in the prompt, without retraining.

Type: short
Q: Who won the other half of the 2024 Nobel Prize in Chemistry, alongside Hassabis and Jumper?
A: David Baker
Also: Baker
Choices: John Hopfield ; Geoffrey Hinton ; Yann LeCun
Why: Baker was honoured for computational protein design; Hopfield and Hinton won Physics.

Type: explain
Q: Why did ChatGPT reach the public so much faster than GPT-3, even though both were based on similar models?
Model: GPT-3 was mainly offered to developers through an API and needed careful prompting to be useful. ChatGPT added instruction tuning and RLHF so it followed plain requests in conversation, and it was free in a simple chat window, so anyone could try it without technical skill.
Why: Usability can matter as much as raw capability for a technology to spread.
