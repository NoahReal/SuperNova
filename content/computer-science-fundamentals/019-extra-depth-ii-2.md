---
id: extra-depth-ii-2
title: Agile, DevOps and how teams ship software
unit: extra-depth-ii
visuals: photo:DevOps | links
builds_on: extra-depth-ii-1
photo_from: software-cloud-cybersecurity/extra-depth-ii-2
sources: Agile software development, Wikipedia => https://en.wikipedia.org/wiki/Agile_software_development ;; Scrum (software development), Wikipedia => https://en.wikipedia.org/wiki/Scrum_(software_development) ;; DORA's software delivery metrics, DORA => https://dora.dev/guides/dora-metrics-four-keys/ ;; DevOps, Wikipedia => https://en.wikipedia.org/wiki/DevOps
---

## Why it matters

In this lesson: APIs and microservices, version control, CI/CD, Agile and Scrum, DevOps, and how teams measure delivery.

Writing code is only part of building software. The harder part is getting a team of people to change a live product every week without breaking it. The methods in this lesson are how most software companies, banks and governments organize that work today.

## The basic idea

The old approach, often called **waterfall**, ran in long stages: gather every requirement, design everything, build it, test it, then release it, sometimes years later. If the requirements were wrong, you found out at the end.

**Agile** flips this. The 2001 Manifesto for Agile Software Development valued working software, customer collaboration and responding to change over heavy plans and paperwork. Teams build a small piece, show it to real users, and adjust. **Scrum**, the most common Agile framework, presented by Ken Schwaber and Jeff Sutherland in 1995, works in **sprints** of one month or less. Each sprint starts with planning, has a short daily meeting, and ends with a review of what was built and a retrospective on how the team worked.

**DevOps** removes the wall between developers, who want to ship changes, and operations staff, who want stability. The same team builds, deploys and runs its service. It leans on **version control** for every change, **CI/CD** pipelines that test and deploy automatically, and small services that talk through **APIs**, so pieces can be released on their own.

## How it works

How do you know whether a team delivers well? Google's DORA research program, which has surveyed tens of thousands of professionals since 2014, uses a small set of measures in two groups. **Throughput** covers **deployment frequency** (how often you release), **change lead time** (how long from a code change to running in production) and **failed deployment recovery time** (how fast you fix a release that broke something). **Instability** covers **change fail rate** (the share of releases that cause a problem) and **deployment rework rate** (how many releases were unplanned fixes). Its key finding is that speed and stability go together; the best teams are fast *and* safe.

Example: A team ships 40 releases in March. Four of them cause an outage or need a rollback. Its change fail rate is 4 ÷ 40 = 10%. The median change takes 2 days from commit to production, and the four failures took 30, 45, 60 and 90 minutes to fix, so the average recovery time is (30 + 45 + 60 + 90) ÷ 4 = 56.25 minutes. Next quarter the team can see whether smaller, more frequent releases bring those numbers down.

## Watch out for

Agile is not "no planning". Scrum has fixed meetings, a clear goal for each sprint and an ordered list of work. Teams that drop the discipline and keep only the label tend to get the chaos without the benefits.

## Questions

Type: short
Q: What is the main weakness of the waterfall approach?
A: Wrong requirements are often found only at the end
Also: late feedback ; problems found late
Choices: It releases too often ; It has no testing stage ; It needs no planning
Why: Each stage waits for the last, so feedback comes years late.

Type: short
Q: In what year was the Manifesto for Agile Software Development written?
A: 2001
Also: in 2001
Choices: 1971 ; 1995 ; 2010
Why: Seventeen developers met in Utah to write it.

Type: short
Q: In Scrum, what is the maximum length of a sprint?
A: One month
Also: a month ; four weeks
Choices: One day ; Six months ; One year
Why: Many teams choose two weeks, but the Scrum Guide caps sprints at one month.

Type: short
Q: What problem does DevOps set out to fix?
A: The divide between the people who build software and those who run it
Also: developers vs operations ; silos between dev and ops
Choices: Slow internet connections ; The cost of laptops ; A shortage of programming languages
Why: One team owning build, deploy and run shortens feedback.

Type: short
Q: A team makes 40 releases and 4 cause problems. What is its change fail rate?
A: 10%
Also: 10 percent ; 0.1
Choices: 4% ; 25% ; 40%
Why: 4 divided by 40 is one in ten.

Type: short
Q: Which DORA measure tracks how long a code change takes to reach production?
A: Change lead time
Also: lead time ; lead time for changes
Choices: Deployment frequency ; Change fail rate ; Uptime
Why: It measures the delay from a commit to running code.

Type: explain
Q: Why does DORA's research suggest that releasing more often can make software more stable, not less?
Model: Frequent releases are small, so each one changes less and is easier to test, understand and roll back. Teams that ship often also practise deploying constantly, which makes failures rarer and faster to fix.
Why: Big, rare releases bundle many risks into one moment.
