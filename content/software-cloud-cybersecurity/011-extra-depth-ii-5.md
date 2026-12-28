---
id: extra-depth-ii-5
title: Staying ready: patches, backups and response
unit: extra-depth-ii
visuals: photo:Virtual private network | links
builds_on: extra-depth-ii-4
sources: 2017 Equifax data breach, Wikipedia => https://en.wikipedia.org/wiki/2017_Equifax_data_breach ;; Tips for backing up your information, Canadian Centre for Cyber Security => https://www.cyber.gc.ca/en/guidance/tips-backing-your-information-itsap40002 ;; Scattered Spider, Wikipedia => https://en.wikipedia.org/wiki/Scattered_Spider ;; Incident Response project, NIST => https://csrc.nist.gov/projects/incident-response
---

## Why it matters

In this lesson: VPN, Zero trust, Patching, Backups, Social engineering and Incident response.

Good security is mostly upkeep. The famous disasters tend to involve a chore that didn't get done, and the calm recoveries belong to people who practised. All of this scales down to your own laptop.

## The basic idea

Assume something will go wrong. Then your job has three parts: shrink the ways in, limit how far an intruder can go, and be able to recover without their cooperation.

## How it works

- **Patching** closes known holes. When a fix is published, attackers study it too, so the clock starts that day.
- **VPN**: an encrypted tunnel to a network or provider. It hides your traffic from the local Wi-Fi. It doesn't check what you do at the other end.
- **Zero trust** goes further. It verifies each request to each app, so getting onto the network isn't enough.
- **Backups**: follow **3-2-1**. Keep three copies, on two kinds of storage, with one off site. Keep one offline too, because ransomware encrypts any drive it can reach.
- **Social engineering** targets people. In 2023, attackers phoned the MGM Resorts help desk, posed as an employee and talked their way to a login. Casino systems were disrupted for days.
- **Incident response**: prepare, detect, contain, remove the cause, recover, and review what you learned.

Example: On March 7, 2017, a patch came out for a flaw in Apache Struts, a tool used by many websites. Equifax, the credit bureau, didn't apply it to one of its sites. Attackers got in on May 12, 66 days after the fix was available. They weren't noticed until July 29, another 78 days by the calendar. About 148 million Americans, 15 million people in Britain and 19,000 Canadians had data exposed. Other gaps made it worse, including poor separation between internal systems. A 2019 settlement included $300 million for victims. The whole chain began with one missed update.

## Watch out for

A VPN doesn't make you anonymous or block phishing, whatever the ads say. It moves your trust from the café to the VPN company. Syncing isn't a backup, since a deleted or encrypted file syncs as well. And an untested backup is only a hope: restore a file from it twice a year. If you ever do get hit, disconnect the device from the network, but don't wipe it, because the evidence shows how they got in.

## Questions

Type: short
Q: What does the 3-2-1 backup rule say?
A: Three copies, two kinds of storage, one off site
Also: 3 copies, 2 media, 1 offsite
Choices: Three drives, two passwords, one user ; Back up three times, two days, one week ; Three clouds, two phones, one laptop
Why: A fire, a failed drive or a theft can't destroy every copy.

Type: short
Q: Why keep one backup offline?
A: Ransomware can't reach a disconnected drive
Also: attackers can't encrypt it
Choices: It makes files smaller ; It saves on internet bills ; It keeps files in date order
Why: Malware encrypts whatever the infected computer can access.

Type: short
Q: How many days passed between the Struts patch and the start of the Equifax breach?
A: 66
Also: 66 days
Choices: 3 ; 14 ; 365
Why: The patch came out on March 7 and the attackers entered on May 12, 2017.

Type: short
Q: How did attackers get a foothold at MGM Resorts in 2023?
A: They phoned the help desk pretending to be an employee
Also: social engineering ; impersonating an employee
Choices: They broke into a server room ; They guessed a four-digit PIN ; They hacked a slot machine
Why: Tricking a person can bypass strong technology.

Type: short
Q: What does a VPN do for you on café Wi-Fi?
A: Encrypts your traffic between you and the VPN
Also: hides traffic from the local network
Choices: Blocks phishing messages ; Makes you fully anonymous ; Updates your software
Why: The VPN operator can still see where your traffic goes.

Type: order
Q: Put the incident response stages in order.
Items: Prepare ; Detect ; Contain ; Remove the cause ; Recover ; Review
Why: Containing first stops the damage from spreading while you fix the cause.

Type: explain
Q: A friend keeps her only copies of photos in a folder that syncs to the cloud and says they're backed up. What would you tell her?
Model: Sync copies changes, so if she deletes a photo or ransomware encrypts the folder, the damage can sync too. A backup is a separate copy from an earlier time. She should add an external drive that stays unplugged, and test restoring from it.
Why: A real backup survives the same accident that hits the original.
