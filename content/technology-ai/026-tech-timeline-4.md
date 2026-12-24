---
id: tech-timeline-4
title: The generative AI era, 2017 to today
unit: tech-timeline
visuals: photo:Attention Is All You Need | links
builds_on: tech-timeline-3
sources: Attention Is All You Need, Wikipedia => https://en.wikipedia.org/wiki/Attention_Is_All_You_Need ;; AlphaFold, Wikipedia => https://en.wikipedia.org/wiki/AlphaFold ;; The AI investment surge is getting even bigger, Axios => https://www.axios.com/2026/02/06/amazon-microsoft-meta-ai-investment ;; Nobel Prize in Physics 2024, NobelPrize.org => https://www.nobelprize.org/prizes/physics/2024/summary/
---

## Why it matters

In this lesson: the transformer paper, AlphaFold 2, ChatGPT, GPT-4, Claude and Gemini, the AI Nobel Prizes, and AI agents and the data-centre boom.

In less than ten years, AI went from a research topic to something used by hundreds of millions of people every week, and the biggest companies on Earth are now spending sums once reserved for national projects to build it. These are the steps that got us here.

## The basic idea

It began with a research paper. In 2017 eight Google researchers published "Attention Is All You Need", introducing the **transformer**. Because it processes all the words in a passage at once instead of one at a time, it could be trained on far more text using GPUs. Nearly every modern language model is built on it.

AI then proved itself in science. In 2020, DeepMind's **AlphaFold 2** predicted protein shapes so accurately at the CASP14 competition that organisers called a 50-year-old problem in biology largely solved.

On November 30, 2022, OpenAI released **ChatGPT**, and generative AI went mainstream almost overnight.

## How it works

A race between frontier labs followed. In March 2023 OpenAI released **GPT-4** and Anthropic released its first **Claude** model; Google answered with **Gemini** in December 2023. Each lab has released many newer versions since, and the lead has changed hands often.

In 2024 the **Nobel Prizes** recognised AI directly. John Hopfield and Geoffrey Hinton won the Physics prize for foundational work on neural networks. Half the Chemistry prize went to Demis Hassabis and John Jumper for AlphaFold, and the other half to David Baker for designing new proteins with computers.

Since then, the focus has moved toward **AI agents**, systems that take actions on a computer such as writing and running code, browsing and filling in forms, and toward the **data centres** needed to run them.

Example: The spending is enormous. According to Bloomberg figures reported by Axios, Alphabet, Amazon, Meta and Microsoft together planned about US$650 billion in capital spending for 2026, mostly on AI chips and data centres, up from US$359 billion in 2025. Divide to see the jump: 650 ÷ 359 is about 1.81, an increase of roughly 81% in a single year. For scale, that one year of spending by four companies is larger than the entire yearly economic output of most countries.

## Watch out for

ChatGPT was not the first chatbot or even OpenAI's first big model; GPT-3 came out in 2020. ChatGPT's breakthrough was making a model easy and free to talk to, after extra training to follow instructions. Product design, not just raw technology, is what made 2022 the turning point.

## Questions

Type: order
Q: Put these AI milestones in order, earliest first.
Items: Transformer paper published ; AlphaFold 2 at CASP14 ; ChatGPT released ; GPT-4 released ; AI Nobel Prizes awarded
Why: 2017, 2020, November 2022, March 2023 and October 2024.

Type: short
Q: What was the title of the 2017 paper that introduced the transformer?
A: Attention Is All You Need
Choices: Deep Residual Learning ; Language Models are Few-Shot Learners ; ImageNet Classification with Deep CNNs
Why: Eight Google researchers wrote it; the transformer is the "T" in GPT.

Type: short
Q: What problem did AlphaFold 2 largely solve in 2020?
A: Predicting the 3D shapes of proteins
Also: protein structure prediction ; protein folding
Choices: Beating humans at Go ; Translating between languages ; Recognising faces in photos
Why: Its CASP14 results were accurate enough to rival lab experiments.

Type: short
Q: Which company released Gemini in December 2023?
A: Google
Also: Google DeepMind ; Alphabet
Choices: OpenAI ; Anthropic ; Meta
Why: GPT-4 is OpenAI's and Claude is Anthropic's.

Type: short
Q: Who shared the 2024 Nobel Prize in Physics for work on neural networks?
A: John Hopfield and Geoffrey Hinton
Also: Hopfield and Hinton
Choices: Demis Hassabis and John Jumper ; Yann LeCun and Yoshua Bengio ; Sam Altman and Ilya Sutskever
Why: Hassabis and Jumper shared half of the Chemistry prize instead.

Type: short
Q: Four tech giants planned about US$650 billion of spending in 2026, up from US$359 billion in 2025. Roughly what increase is that?
A: About 81%
Also: 81%
Choices: About 18% ; About 45% ; About 181%
Why: 650 ÷ 359 ≈ 1.81, which is an 81% increase.

Type: explain
Q: Why did the transformer design let language models grow so much larger than earlier designs?
Model: Earlier recurrent networks read text one word at a time, so training couldn't be spread across many processors at once. The transformer uses attention to look at all the words together, so the work can run in parallel on thousands of GPUs, which made training on huge amounts of text practical.
Why: Designs that fit the hardware can scale; designs that fight it stall.
