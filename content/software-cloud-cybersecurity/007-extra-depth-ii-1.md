---
id: extra-depth-ii-1
title: Inside the cloud: regions, containers and serverless
unit: extra-depth-ii
visuals: photo:Region | links
sources: AWS DynamoDB outage postmortem, InfoQ => https://www.infoq.com/news/2025/11/aws-dynamodb-outage-postmortem ;; AWS infrastructure in Canada, AWS Public Sector Blog => https://aws.amazon.com/blogs/publicsector/discover-the-aws-global-cloud-infrastructure-located-in-canada/ ;; The NIST Definition of Cloud Computing => https://csrc.nist.gov/pubs/sp/800/145/final ;; Kubernetes, Wikipedia => https://en.wikipedia.org/wiki/Kubernetes
---

## Why it matters

In this lesson: Cloud model, Elasticity, Region, Availability zone, Container, Kubernetes, Serverless and CDN.

"The cloud" is a set of buildings, and where your software sits in them decides how fast it is, what it costs, and whether it survives a bad day. These are the words engineers use to make that decision.

## The basic idea

Cloud computing means renting computing power on demand from a shared pool. How much the provider manages for you defines the model: raw machines (**IaaS**), a place to run your code (**PaaS**), or a finished application (**SaaS**).

The big advantage is **elasticity**. Capacity grows when demand grows and shrinks afterward, so you pay for what you use instead of buying for your busiest day.

## How it works

A **region** is a geographic area, such as Montréal or Calgary for Amazon Web Services (AWS). Each region contains several **availability zones**: separate data centre sites with their own power and networking, close enough to stay in sync. Run copies in two zones and a fire in one won't take you down.

On top of that sit the ways to run code:

- **Containers** package an app with its dependencies and share the host's operating system, so they're much lighter than full virtual machines.
- **Kubernetes**, announced by Google in 2014, manages containers in bulk: it places them, restarts failures and adds more under load.
- **Serverless** means you upload a function and the provider runs it when something triggers it. There are still servers. You just don't look after them.
- A **CDN** caches content near users.

Example: Suppose one zone is available 99.9 percent of the time. It's down 0.1 percent of the year: 8,760 hours × 0.001 = 8.76 hours. Put copies in two zones that fail independently, and both are down together only 0.1% × 0.1% = 0.0001 percent of the time, or about 32 seconds a year. But the word *independently* carries a lot of weight. On October 19-20, 2025, a fault in the automation that manages DNS records for one AWS database service broke things across the whole Northern Virginia region, and some customers had trouble for up to 15 hours. Extra zones didn't help, because the zones shared the part that failed. Only a plan spanning more than one region could.

## Watch out for

Elastic doesn't mean cheap. A runaway program scales up as happily as a popular one, so set budgets and alerts. "Serverless" isn't always the best value either: for steady heavy traffic, an always-on machine may cost less. And don't confuse a zone with a region. Zones protect you from a local failure, while a second region protects you from a regional one.

## Questions

Type: short
Q: What is elasticity in cloud computing?
A: Capacity that grows and shrinks with demand
Also: scaling up and down
Choices: Data that can't be deleted ; Cables that bend safely ; Software that runs offline
Why: You avoid paying all year for your busiest hour.

Type: short
Q: How does an availability zone relate to a region?
A: A region contains several separate zones
Also: zones are inside a region
Choices: A zone contains several regions ; They are two names for the same thing ; Each country has exactly one zone
Why: Zones have separate power and networking but are close together.

Type: short
Q: A service is available 99.9 percent of the time. About how long is it down in a year?
A: About 9 hours
Also: 8.76 hours ; 8.8 hours
Choices: About 9 minutes ; About 4 days ; About 1 month
Why: 8,760 hours × 0.001 is 8.76 hours.

Type: short
Q: What does Kubernetes do?
A: Manages many containers across machines
Also: orchestrates containers
Choices: Encrypts email ; Designs web pages ; Stores passwords
Why: It handles placement, restarts and scaling automatically.

Type: short
Q: What does "serverless" really mean?
A: The provider manages the servers for you
Also: you don't manage servers
Choices: There are no servers involved ; The app runs only on phones ; The code never fails
Why: Servers still run the code, but they aren't your job.

Type: short
Q: Why did using several zones not protect some customers in the October 2025 AWS outage?
A: The zones depended on the same failed regional service
Also: the whole region was affected ; shared dependency
Choices: The zones were in different countries ; Customers had switched off their backups ; A storm hit every building
Why: Redundancy fails when the copies share a hidden weak point.

Type: explain
Q: A small clinic asks whether to run its booking app in one zone, two zones or two regions. What trade-off should you explain?
Model: Two zones protect against a single site failing, at modest extra cost. Two regions also protect against a region-wide outage, but cost more and make it harder to keep data in step. The clinic should compare the cost with how much harm a few hours of downtime would do.
Why: More redundancy buys more uptime, but each step costs money and complexity.
