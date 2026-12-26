---
id: extra-depth-ii-1
title: Cloud models, regions, availability zones and serverless
unit: extra-depth-ii
visuals: photo:Region | links
photo_from: software-cloud-cybersecurity/extra-depth-ii-1
sources: Cloud computing, Wikipedia => https://en.wikipedia.org/wiki/Cloud_computing ;; AWS DynamoDB outage postmortem, InfoQ => https://www.infoq.com/news/2025/11/aws-dynamodb-outage-postmortem ;; Kubernetes, Wikipedia => https://en.wikipedia.org/wiki/Kubernetes ;; Serverless computing, Wikipedia => https://en.wikipedia.org/wiki/Serverless_computing
---

## Why it matters

In this lesson: cloud service models, elasticity, regions, availability zones, containers, Kubernetes, serverless and CDNs.

When one cloud data centre region has a bad day, thousands of apps can stop working at once. Knowing how the cloud is laid out explains both why it is so useful and why so much of the internet can share a single point of failure.

## The basic idea

The **cloud** is renting someone else's computers by the hour or the second instead of buying your own. The big three providers are Amazon Web Services, Microsoft Azure and Google Cloud. They sell three main **service models**. **IaaS** (infrastructure as a service) gives you virtual machines and storage to manage yourself. **PaaS** (platform as a service) runs your code while the provider handles the servers. **SaaS** (software as a service) is a finished app, like Microsoft 365.

**Elasticity** is the cloud's main trick: add servers automatically when traffic spikes and release them when it drops, paying only for what you use. A ticket site might run 10 servers on a quiet Tuesday and 500 the morning concert tickets go on sale.

Providers group data centres by geography. A **region** is a broad area, such as Montreal or Northern Virginia. Inside each region are several **availability zones**: separate data centres with their own power, cooling and networking, kilometres apart but linked by fast connections. Running copies of your app in two or three zones means one building's power failure doesn't take you down.

**Containers** package an app so it runs the same anywhere, and **Kubernetes**, open-sourced by Google in 2014, schedules and restarts them across many machines. **Serverless** goes further: you upload a function, such as AWS Lambda code, and the provider runs it only when called, charging per request. **CDNs** keep copies of content close to users.

## How it works

Example: Late on October 19, 2025, Pacific time, AWS's US-East-1 region in Northern Virginia began failing. A hidden race condition in the automation that manages DNS for DynamoDB, AWS's database service, left the region's DynamoDB address with an empty DNS record, so programs couldn't find it. Other AWS services that rely on DynamoDB, including launching new EC2 virtual machines and running Lambda functions, failed in turn. AWS's report focused on a few two- to three-hour stretches, but some customers saw problems for up to about 15 hours. Multiple availability zones didn't help, because the fault was in a service the whole region shared.

## Watch out for

Availability zones protect you from a building failing, not a region failing. If an app must stay up through a regional outage like October 2025's, it needs copies in a second region, which costs more and is harder to keep in sync.

## Questions

Type: short
Q: What does elasticity mean in cloud computing?
A: Adding and removing resources automatically as demand changes
Also: scaling up and down with demand ; auto-scaling
Choices: Encrypting all data ; Keeping servers running forever ; Storing data in one place only
Why: You pay for 500 servers only during the rush.

Type: short
Q: Which cloud model gives you raw virtual machines to manage yourself?
A: IaaS
Also: infrastructure as a service
Choices: SaaS ; PaaS ; CDN
Why: With IaaS, you handle the operating system and everything above it.

Type: short
Q: What is an availability zone?
A: A separate data centre within a region, with its own power and networking
Also: an isolated data centre in a region
Choices: A country where the cloud is banned ; A backup copy on a laptop ; A type of container
Why: Spreading across zones survives the loss of one building.

Type: short
Q: Which company created Kubernetes and released it as open source in 2014?
A: Google
Also: Google Cloud
Choices: Amazon ; Microsoft ; Docker
Why: It grew out of Google's experience running its own containers at scale.

Type: short
Q: In serverless computing, when does your code run?
A: Only when a request or event calls it
Also: on demand ; when triggered
Choices: All the time on a server you rent ; Only at midnight ; Only on your own laptop
Why: You are charged per call, not for an idle server.

Type: short
Q: Which AWS service's DNS failure set off the October 2025 US-East-1 outage?
A: DynamoDB
Also: Amazon DynamoDB
Choices: Amazon S3 ; AWS Lambda ; Amazon CloudFront
Why: An empty DNS record left programs unable to find DynamoDB, and services built on it failed too.

Type: explain
Q: Why didn't running in several availability zones protect apps during the October 2025 US-East-1 outage?
Model: Availability zones guard against one data centre losing power or networking. The October 2025 fault was in DynamoDB's DNS, a service shared across the whole region, so every zone in US-East-1 was affected at once.
Why: Protection only covers the failures it was designed for.
