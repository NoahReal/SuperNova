---
id: milestones-timeline-2
title: Milestones, 2016 to 2024: AlphaGo, transformers, GPT-3, ChatGPT and the Nobel Prizes
unit: milestones-timeline
visuals: cmap:2016 · AlphaGo ; 2017 · Transformer ; 2020 · GPT-3 ; 2022 · ChatGPT ; 2024 · Nobel Prizes for neural networks | links
builds_on: milestones-timeline-1
sources: AlphaGo versus Lee Sedol, Wikipedia => https://en.wikipedia.org/wiki/AlphaGo_versus_Lee_Sedol ;; GPT-3, Wikipedia => https://en.wikipedia.org/wiki/GPT-3 ;; ChatGPT, Wikipedia => https://en.wikipedia.org/wiki/ChatGPT ;; Nobel Prize in Physics 2024, NobelPrize.org => https://www.nobelprize.org/prizes/physics/2024/summary/
---

## Why it matters

In this lesson: AlphaGo in 2016, the transformer in 2017, GPT-3 in 2020, ChatGPT in 2022 and the 2024 Nobel Prizes for neural networks.

In less than a decade, neural networks went from beating a Go champion to holding everyday conversations and winning Nobel Prizes. These milestones explain how today's AI landscape was built.

## The basic idea

In March **2016**, DeepMind's **AlphaGo** beat Lee Sedol, one of the world's top Go players, 4 games to 1 in Seoul. Policy and value networks, trained partly by self-play, guided a tree search toward promising moves. Go had long been seen as too complex for computers to master soon.

In **2017**, the paper **"Attention Is All You Need"** introduced the **transformer**, built entirely on attention. Because it processes tokens in parallel, it could train on far more data, leading to BERT, GPT and today's large language models.

In **2020**, **GPT-3**, with 175 billion parameters, showed that scale brings few-shot, in-context learning: doing new tasks just from examples in the prompt.

On November 30, **2022**, OpenAI released **ChatGPT**, a chat interface on a model tuned with instructions and human feedback. It brought language models to the mass public almost overnight.

In **2024**, John Hopfield and Geoffrey Hinton won the **Nobel Prize in Physics** for foundational work on neural networks. The **Chemistry** prize went half to David Baker for protein design and half to Demis Hassabis and John Jumper for AlphaFold's protein-structure predictions.

## How it works

Example: GPT-3's 175 billion parameters were more than 100 times the 1.5 billion of its predecessor, GPT-2, from 2019: 175 / 1.5 is about 117. That jump in scale, rather than a new architecture, is what produced its surprising ability to translate, summarize or answer questions from a few examples in the prompt. ChatGPT then added instruction tuning and RLHF on top of this kind of model, turning raw text prediction into a helpful conversational assistant.

## Watch out for

AlphaGo was narrow: superhuman at Go, useless at anything else. Success in one milestone does not mean general intelligence. GPT-3 also still invented facts, and ChatGPT raised questions about accuracy, cheating, jobs and safety that are still being worked through. Several of the 2024 laureates, including Hinton, have themselves warned about risks from advanced AI.

## Questions

Type: order
Q: Put these milestones in order, earliest first.
Items: AlphaGo beats Lee Sedol ; Transformer paper ; GPT-3 ; ChatGPT launch ; Nobel Prizes for neural networks
Why: 2016, 2017, 2020, 2022 and 2024.

Type: short
Q: What was the result of AlphaGo's 2016 match against Lee Sedol?
A: AlphaGo won 4 games to 1
Also: 4-1 ; 4 to 1
Choices: Lee Sedol won 4 to 1 ; It was a 3-3 draw ; AlphaGo won 5 to 0
Why: Lee Sedol won only the fourth game.

Type: short
Q: How many parameters did GPT-3 have?
A: 175 billion
Also: 175B
Choices: 1.5 billion ; 17.5 billion ; 1.75 trillion
Why: About 117 times GPT-2's 1.5 billion.

Type: short
Q: When was ChatGPT released?
A: November 2022
Also: November 30, 2022 ; 2022
Choices: March 2016 ; June 2017 ; January 2024
Why: It brought language models to the mass public.

Type: short
Q: Who won the 2024 Nobel Prize in Physics for neural network research?
A: John Hopfield and Geoffrey Hinton
Also: Hopfield and Hinton
Choices: Demis Hassabis and John Jumper ; Yann LeCun and Yoshua Bengio ; Ian Goodfellow and Ilya Sutskever
Why: Hassabis and Jumper shared the Chemistry prize with David Baker.

Type: short
Q: What did AlphaFold predict?
A: Protein structures
Also: the 3D shape of proteins
Choices: Weather patterns ; Stock prices ; Go moves
Why: It earned Hassabis and Jumper part of the 2024 Chemistry prize.

Type: explain
Q: Why was the transformer so important for the rise of large language models?
Model: Earlier recurrent networks had to process text one token at a time, which made training on huge datasets slow. The transformer's attention processes all tokens in parallel, which fits GPUs well and let researchers train much bigger models on far more text. That scalability made models like GPT-3 and the systems behind ChatGPT possible.
Why: Parallel training unlocked scale.
