---
id: ai-basics-4
title: Embeddings, RAG, agents and where AI is used
unit: ai-basics
visuals: cmap:Embeddings ; RAG (retrieval-augmented generation) ; AI agents ; Computer vision ; Natural language processing (NLP) ; Recommendation systems ; Scaling laws ; AGI | links
builds_on: ai-basics-3
sources: Word embedding, Wikipedia => https://en.wikipedia.org/wiki/Word_embedding ;; Retrieval-augmented generation, Wikipedia => https://en.wikipedia.org/wiki/Retrieval-augmented_generation ;; Netflix Prize, Wikipedia => https://en.wikipedia.org/wiki/Netflix_Prize ;; Neural scaling law, Wikipedia => https://en.wikipedia.org/wiki/Neural_scaling_law
---

## Why it matters

In this lesson: embeddings, RAG, AI agents, computer vision, natural language processing, recommendation systems, scaling laws and AGI.

These are the ideas behind the AI you meet daily: your phone unlocking at a glance, a playlist that knows your taste, a help-desk bot that quotes the company manual. They also explain the big debates about where AI is heading.

## The basic idea

Computers only handle numbers, so AI turns words, pictures and products into lists of numbers called **embeddings**. The trick is that things with similar meanings get similar numbers, so they sit close together in a kind of map. "Puppy" lands near "dog"; a hiking boot lands near a trail jacket.

Embeddings power **RAG (retrieval-augmented generation)**. Before answering, the system searches a set of documents for passages whose embeddings are close to your question, pastes them into the prompt, and the model answers from them. That lets a chatbot quote your school's policies or a company's latest manual, and it cuts down on made-up answers.

**AI agents** go a step further: instead of just replying, they take actions with tools, such as browsing websites, running code or filling in forms, over several steps toward a goal.

## How it works

AI is usually grouped by what it works on. **Computer vision** handles images and video: face unlock, reading licence plates, spotting tumours on scans. **Natural language processing (NLP)** handles human language: translation, summaries, chatbots. **Recommendation systems** predict what you'll like next on Netflix, YouTube, TikTok or Amazon, mostly by comparing your history with people who behave like you.

Researchers have also found **scaling laws**: models get better in a fairly predictable way as you add more data, more computing power and more parameters. That finding is why companies spend billions on bigger training runs. **AGI** (artificial general intelligence) means AI that matches people across most thinking tasks, not just one. Experts disagree sharply about whether and when it will arrive.

Example: In 2006 Netflix offered US$1 million to anyone who could make its movie-rating predictions 10% more accurate. Thousands of teams competed, and in 2009 a team called BellKor's Pragmatic Chaos won by blending many models. Scaling laws have their own famous numbers: DeepMind's 2022 Chinchilla study found a good rule of thumb was about 20 training tokens per parameter. Its 70-billion-parameter model was trained on 70 billion × 20 = 1.4 trillion tokens.

## Watch out for

RAG reduces hallucination but doesn't end it. If the search step pulls the wrong passage, or the right one is missing, the model can still give a confident, wrong answer. Check the source it quotes.

## Questions

Type: short
Q: What is an embedding?
A: A list of numbers representing a word or item, placed so similar things sit close together
Choices: A picture stored inside a web page ; A password saved in your browser ; A short video clip used for training
Why: Embeddings turn meaning into position, so "puppy" ends up near "dog".

Type: short
Q: What does a RAG system do before the model answers?
A: It retrieves relevant documents and adds them to the prompt
Choices: It retrains the whole model ; It deletes old conversations ; It translates the question into code
Why: Answering from retrieved text helps the model stay accurate and up to date.

Type: short
Q: An AI books a flight by searching sites, comparing prices and filling in the form. What is this called?
A: An AI agent
Also: agent ; agentic AI
Choices: A diffusion model ; An embedding ; A firewall
Why: Agents take multi-step actions with tools rather than only producing text.

Type: short
Q: Face unlock on a phone is an example of which field of AI?
A: Computer vision
Choices: Natural language processing ; Recommendation systems ; Reinforcement learning
Why: Computer vision is the branch that interprets images and video.

Type: short
Q: How much did Netflix offer for a 10% better recommendation system in 2006?
A: US$1 million
Also: $1 million ; one million dollars
Choices: US$10,000 ; US$100,000 ; US$10 million
Why: The Netflix Prize ran until 2009, when BellKor's Pragmatic Chaos won it.

Type: short
Q: Using Chinchilla's rule of about 20 tokens per parameter, how many tokens suit a 70-billion-parameter model?
A: About 1.4 trillion
Also: 1.4 trillion
Choices: About 70 billion ; About 140 billion ; About 14 trillion
Why: 70 billion × 20 = 1,400 billion, which is 1.4 trillion tokens.

Type: short
Q: What does AGI stand for?
A: Artificial general intelligence
Choices: Automated graphics interface ; Advanced GPU integration ; Artificial generative imaging
Why: AGI means AI that can match humans across most tasks, and its timing is hotly debated.
