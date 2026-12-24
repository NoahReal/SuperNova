---
id: concepts-consequences-3
title: Languages, recommendations, deepfakes and where computing happens
unit: concepts-consequences
visuals: cmap:Python and JavaScript ; Recommendation algorithms ; Deepfakes ; Open vs closed AI models ; Cloud vs on-premise ; Edge computing (deep dive) | links
builds_on: concepts-consequences-2
sources: DeepSeek, Wikipedia => https://en.wikipedia.org/wiki/DeepSeek ;; Llama (language model), Wikipedia => https://en.wikipedia.org/wiki/Llama_(language_model) ;; Recommender system, Wikipedia => https://en.wikipedia.org/wiki/Recommender_system ;; Edge computing, Wikipedia => https://en.wikipedia.org/wiki/Edge_computing
---

## Why it matters

In this lesson: Python and JavaScript, recommendation algorithms, deepfakes, open versus closed AI models, cloud versus on-premise computing, and edge computing.

These choices shape what you see online, whether a video can be trusted, and how companies build and pay for their technology. They also show that most tech decisions are trade-offs, not right-or-wrong answers.

## The basic idea

Two languages dominate everyday coding. **Python** is popular for back-end servers, data analysis and AI because it's readable and has huge libraries. **JavaScript** is the language web browsers run, so it powers interactive front ends, and with Node.js it runs on servers too. The best choice depends on the job, not on which is trendier.

**Recommendation algorithms** predict what you'll like from your history and from people with similar tastes, a method called collaborative filtering. They keep you watching, but they can also narrow what you see into a "filter bubble".

**Deepfakes** are AI-generated or altered images, audio and video that imitate real people. Generative models now make realistic faces and voices, and fakes are hard to detect and easy to misuse.

## How it works

AI models come in two flavours. **Closed models**, like OpenAI's GPT models, are used only through the company's app or API. **Open-weight models**, like Meta's Llama family, publish the trained weights, so anyone can download, run and modify them. Openness helps research and customisation, but once weights are out, misuse is much harder to control.

Companies also choose where to compute. **Cloud** computing rents servers that scale up fast and are paid for as you go, turning big up-front costs into monthly bills, though data transfer fees and outages can bite. **On-premise** means owning your servers: more control, but you pay up front and must run them. **Edge computing** processes data near where it's created, like on a phone or in a factory, cutting delay and bandwidth, at the cost of managing many scattered devices.

Example: In January 2025, the Chinese company DeepSeek released R1, an open-weight reasoning model that matched leading closed models on many tests and was reportedly trained far more cheaply. Anyone could download it. Investors worried that AI might need fewer expensive chips, and on January 27, 2025, Nvidia's shares fell about 17%, wiping out roughly US$590 billion in market value, at the time the largest one-day loss for any company in US stock market history. Working backwards, 590 ÷ 0.17 means Nvidia had been worth about US$3.5 trillion that morning.

## Watch out for

"Open" AI models are usually open-weight, not fully open source. You can download and run the weights, but the training data and full recipe are often kept secret, and licences may still limit how the model can be used.

## Questions

Type: short
Q: Which language runs inside web browsers to make pages interactive?
A: JavaScript
Choices: Python ; SQL ; COBOL
Why: Browsers run JavaScript; Python is more common for back ends, data and AI.

Type: short
Q: What is collaborative filtering?
A: Recommending things that people with similar tastes liked
Choices: Blocking harmful websites ; Sharing passwords among a team ; Filtering spam by keyword
Why: If people who watch what you watch also loved a show, you'll probably be shown it.

Type: short
Q: What can a filter bubble do to you?
A: Narrow what you see to things like what you already watch
Choices: Speed up your internet ; Delete your viewing history ; Block deepfakes automatically
Why: Algorithms that chase engagement can keep showing you more of the same.

Type: short
Q: What makes a model "open-weight"?
A: Its trained weights are published for anyone to download and run
Choices: It is free to use through an API ; It was trained only on public domain books ; Its company is a nonprofit
Why: Meta's Llama and DeepSeek's R1 published weights; closed models keep them private.

Type: short
Q: On January 27, 2025, after DeepSeek's R1 release, about how much market value did Nvidia lose?
A: About US$590 billion
Also: $590 billion ; 590 billion
Choices: About US$59 billion ; About US$5.9 billion ; About US$1.5 trillion
Why: Its shares fell about 17%, at the time the largest one-day loss in US market history.

Type: short
Q: What is a main advantage of cloud computing over owning servers?
A: It scales quickly and you pay only for what you use
Choices: It never has outages ; It gives you complete physical control ; It has no ongoing costs
Why: The cloud turns large up-front purchases into flexible monthly bills.

Type: explain
Q: Why would a factory process camera data with edge computing instead of sending it all to the cloud?
Model: Sending constant high-resolution video to a distant data centre uses a lot of bandwidth and adds delay. Processing it on machines in the factory lets the system react instantly, such as stopping a production line when a defect appears, and only summaries need to go to the cloud.
Why: Edge computing trades central simplicity for speed and lower data costs.
