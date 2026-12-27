---
id: cloud-apis
title: APIs and the cloud
unit: networks
visuals: photo:API | cmap:APIs ; JSON ; Cloud computing ; Servers and data centres ; Scaling
photo_from: computer-science-fundamentals/systems-databases-networ-4
builds_on: web
sources: API, Wikipedia => https://en.wikipedia.org/wiki/API ;; Cloud computing, Wikipedia => https://en.wikipedia.org/wiki/Cloud_computing ;; Summary of the Amazon S3 Service Disruption, Amazon Web Services => https://aws.amazon.com/message/41926/ ;; JSON, Wikipedia => https://en.wikipedia.org/wiki/JSON
---

## Why it matters

In this lesson: APIs and JSON, cloud computing, scaling, API keys, data centres and serverless code.

Modern apps are assembled from services talking to each other: payments from one company, maps from another and hosting from a third. APIs and the cloud make that possible, and they explain how a small team in Halifax can serve millions of users without owning a single server.

## The basic idea

An **API**, or application programming interface, is a defined way for programs to ask each other for data or actions. A weather app calls a weather service's API; an online store calls a payment company's API to charge a card. Web APIs usually exchange **JSON**, text that looks like a JavaScript object, such as `{"city": "Halifax", "temp": 4}`.

**Cloud computing** means renting computing power, storage and services over the internet instead of owning servers. The biggest providers are Amazon Web Services, Microsoft Azure and Google Cloud. The cloud lets apps **scale**: when traffic spikes, more servers can be started in minutes and shut down afterwards, and you pay only for what you use. Providers also offer ready-made databases, file storage, logins and AI models.

**API keys** identify and authorize a program calling an API. They work like passwords. Never put them in public code or in front-end JavaScript where anyone can read them; keep them in environment variables on the server.

**Serverless** computing does not mean there are no servers. It means the provider manages them and runs your code only when a request arrives.

## How it works

The cloud is physical: warehouses of servers in data centres that use large amounts of electricity and water for cooling. Some are built in places like Quebec and the Nordic countries for cheap, clean hydropower and cold air.

Example: On February 28, 2017, an Amazon engineer fixing a billing problem in AWS's Northern Virginia region typed a command meant to remove a small number of servers. One input was entered wrong, and a much larger set was removed, including systems that Amazon's S3 storage service depended on. S3 in that region was disrupted for about four hours. Thousands of websites and apps that stored images and files there broke at once, and Amazon's own status page could not show the problem because it also relied on S3. Amazon then changed its tools to remove capacity more slowly and to block removals below a safe minimum.

## Watch out for

Using the cloud does not remove the need for backups and plans. If your whole app depends on one provider in one region, one mistake there can take you down. Larger services spread their systems across several regions.

## Questions

Type: short
Q: What is an API?
A: A defined way for programs to request data or actions from each other
Also: application programming interface ; a way for programs to talk to each other
Choices: A type of computer virus ; A programming language ; A kind of database
Why: Apps call APIs for weather, payments, maps and more.

Type: short
Q: Which text format do most web APIs use to exchange data?
A: JSON
Choices: HTML ; CSV ; PDF
Why: JSON looks like a JavaScript object and is easy for programs to read.

Type: short
Q: Where should you store an API key?
A: In environment variables on the server
Also: on the server ; environment variables ; server-side
Choices: In front-end JavaScript ; In a public GitHub repo ; In the page's HTML
Why: Anything sent to the browser can be read by anyone.

Type: short
Q: What does "scaling" in the cloud mean?
A: Adding or removing servers as demand changes
Also: adding servers when traffic rises ; adjusting capacity
Choices: Compressing files ; Encrypting traffic ; Translating an app
Why: You pay for extra capacity only while you need it.

Type: short
Q: What caused the big Amazon S3 outage in February 2017?
A: A mistyped command that removed too many servers
Also: a typo ; human error in a command
Choices: A cyberattack ; A power cut ; A hurricane
Why: An input error during maintenance removed far more capacity than intended.

Type: short
Q: What does "serverless" computing really mean?
A: The provider manages the servers and runs your code on demand
Also: the provider manages the servers
Choices: The code runs with no servers at all ; The code runs only on your laptop ; The app has no back end
Why: Servers still exist; you just don't manage them.

Type: explain
Q: Why might a company spread its app across several cloud regions?
Model: If everything runs in one region, a single outage, mistake or disaster there takes the whole app down, as happened to many sites in the 2017 S3 outage. Running copies in several regions lets traffic move to a healthy region when one fails. It costs more, but it keeps the service available.
Why: Redundancy protects against single points of failure.
