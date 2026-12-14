---
id: cloud-apis
title: APIs and the cloud
unit: networks
visuals: photo:API | cmap:APIs ; JSON ; Cloud computing ; Servers and data centres ; Scaling
photo_from: computer-science-fundamentals/systems-databases-networ-4
builds_on: web
---

## Why it matters

Modern apps are assembled from services talking to each other: payments from one company, maps from another, hosting from a third. APIs and the cloud make that possible, and explain how a small team can serve millions of users.

## The basic idea

An API, application programming interface, is a defined way for programs to ask each other for data or actions. A weather app calls a weather service's API; a store calls Stripe's API to take a payment. Web APIs usually exchange JSON, text that looks like a JavaScript object: {"city": "Halifax", "temp": 4}.

Cloud computing means renting computing power, storage and services over the internet instead of owning servers. The big providers are Amazon Web Services, Microsoft Azure and Google Cloud.

## How it works

The cloud lets apps scale: when traffic spikes, more servers can be started in minutes and shut down afterwards, paying only for what is used. Services also handle databases, file storage, authentication and AI models.

API keys identify and authorise a program calling an API. They work like passwords and must be kept secret: never put them in public code or front-end JavaScript where anyone can read them; store them in environment variables on the server.

## A closer look

Behind the cloud are physical data centres, warehouses of servers using huge amounts of electricity and water for cooling. Some are being built in places like Quebec and the Nordic countries for cheap, clean hydropower and cold air, and AI demand is driving a rush to build more.

## Watch out for

Serverless does not mean no servers; it means the provider manages them and runs your code only when needed.
## Questions

Type: recall
Q: What is an API?
A: A defined way for one program to request data or actions from another.
Why: Usually exchanging JSON on the web.

Type: recall
Q: Why must API keys be kept out of public code and front-end JavaScript?
A: Anyone who sees the key can use the service as you, running up costs or accessing data.
Why: Keep them in server environment variables.

Type: recall
Q: What does it mean for a cloud app to scale?
A: It can quickly add servers when demand rises and remove them when it falls, paying only for what is used.
Why: Elastic capacity.

Type: recall
Q: Name the three biggest cloud providers.
A: Amazon Web Services, Microsoft Azure and Google Cloud.
Why: AWS, Azure, GCP.

Type: explain
Q: In two to four sentences of your own, explain aPIs and the cloud, with one specific example.
Model: An API, application programming interface, is a defined way for programs to ask each other for data or actions. A weather app calls a weather service's API; a store calls Stripe's API to take a payment. Web APIs usually exchange JSON, text that looks like a JavaScript object: {"city": "Halifax", "temp": 4}.
