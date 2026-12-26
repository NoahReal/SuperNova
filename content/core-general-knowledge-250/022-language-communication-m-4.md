---
id: language-communication-m-4
title: Phishing, metadata, ownership, backups and networks
unit: language-communication-m
visuals: cmap:Phishing red flags ; Metadata awareness ; Intellectual property basics ; Open source vs. proprietary ; Data backups (3-2-1 mindset) ; Bandwidth vs. latency ; Encryption basics | links
builds_on: language-communication-m-3
sources: John McAfee, Wikipedia => https://en.wikipedia.org/wiki/John_McAfee ;; Exif, Wikipedia => https://en.wikipedia.org/wiki/Exif ;; Phishing, Wikipedia => https://en.wikipedia.org/wiki/Phishing ;; Latency (engineering), Wikipedia => https://en.wikipedia.org/wiki/Latency_(engineering)
---

## Why it matters

In this lesson: phishing red flags, hidden metadata, copyright, trademarks and patents, open-source software, backups, bandwidth versus latency, and encryption.

Your phone, email and files are full of value to scammers and full of details you never see. These basics protect your money, your privacy and your work.

## The basic idea

Digital things carry more than they show, and most attacks rely on you acting before you think.

**Phishing** messages pretend to be a bank, the Canada Revenue Agency, a courier or your boss. Red flags: urgency ("act within 24 hours"), odd sender addresses, unexpected links or attachments, and requests for passwords, gift cards or money. Don't click; contact the organization through a number or site you already trust.

**Metadata** is data about data. A photo can carry the time, camera model and exact GPS location where it was taken; a document can carry its author and edit history.

**Intellectual property** comes in three main kinds. **Copyright** protects original creative work, like writing, music and code, automatically when it's made. A **trademark** protects brand names and logos. A **patent** protects an invention for a limited time, usually 20 years from filing. **Open-source** software publishes its code under a licence that lets others use and change it; **proprietary** software keeps the code closed.

## How it works

Example: In December 2012, the software entrepreneur John McAfee was avoiding authorities in Belize. Journalists from *Vice* travelled with him and posted a photo online. The image still held GPS metadata from the phone that took it, which placed him in Guatemala. Within days he was arrested there. One photo's hidden data did what his careful hiding could not.

**Backups** follow the 3-2-1 rule: three copies of your data, on two kinds of storage, with one offsite or in the cloud. Then one stolen laptop or house fire can't erase everything.

Network speed has two parts. **Bandwidth** is how much data flows per second, like the width of a pipe. **Latency** is how long a signal takes to get there and back. Light in fibre travels about 200,000 km/s, so a round trip from Halifax to Vancouver, about 4,400 km each way, takes at least 8,800 ÷ 200,000 = 0.044 s, or 44 milliseconds, no matter how big your plan.

**Encryption** scrambles data so only someone with the right key can read it. The padlock and "https" in your browser mean the connection is encrypted.

## Watch out for

Trusting the name shown on an email. The display name can say anything, like "RBC Security." Check the actual address, and remember that a real bank will never ask for your password by email or text.

## Questions

Type: short
Q: Which is a classic phishing red flag?
A: An urgent demand to log in through a link
Choices: A newsletter you subscribed to ; An email from a known colleague about a meeting ; A receipt for a purchase you made
Why: Pressure plus a link is designed to make you act before you check.

Type: short
Q: How did metadata help locate John McAfee in 2012?
A: A posted photo contained GPS coordinates
Choices: His email headers showed his IP address ; A news article named his hotel ; His phone bill was leaked
Why: The image's hidden location data placed him in Guatemala.

Type: short
Q: What protects a company's logo?
A: A trademark
Choices: A patent ; Copyright ; A licence agreement
Why: Trademarks cover brand identifiers like names, logos and slogans.

Type: short
Q: When does copyright protection begin for an original song?
A: Automatically, when it is created
Choices: Only after registration ; After it is published ; After 20 years
Why: Copyright arises as soon as the original work is fixed, such as recorded or written down.

Type: short
Q: What does the 3-2-1 backup rule call for?
A: Three copies, on two kinds of storage, one offsite
Choices: Three passwords, two devices, one cloud ; Three backups a day, two a week, one a month ; Three drives, two computers, one printer
Why: Spreading copies across media and places protects against any single disaster.

Type: short
Q: What does latency measure?
A: How long a signal takes to travel
Choices: How much data flows per second ; How large a file is ; How many devices share a network
Why: Bandwidth is capacity; latency is delay.

Type: short
Q: What does the padlock and "https" in a browser show?
A: The connection to the site is encrypted
Choices: The site is honest ; The site has no ads ; The site is run by a government
Why: Encryption protects data in transit, but a scam site can have a padlock too.

Type: explain
Q: Why can't a faster internet plan get a Halifax gamer below about 44 ms of round-trip delay to a Vancouver server?
Model: A faster plan raises bandwidth, the amount of data per second, but latency depends on distance and the speed of the signal. Light in fibre covers about 200,000 km/s, so 8,800 km there and back takes at least 44 milliseconds. Routing and equipment only add to that floor.
Why: Bandwidth and latency are separate limits, and physics sets latency's minimum.
