---
id: extra-depth-ii-5
title: VPNs, patching, backups and social engineering
unit: extra-depth-ii
visuals: photo:Virtual private network | links
builds_on: extra-depth-ii-4
photo_from: software-cloud-cybersecurity/extra-depth-ii-5
sources: Virtual private network, Wikipedia => https://en.wikipedia.org/wiki/Virtual_private_network ;; Backup, Wikipedia => https://en.wikipedia.org/wiki/Backup ;; Toy Story 2, Wikipedia => https://en.wikipedia.org/wiki/Toy_Story_2 ;; 2020 Twitter account hijacking, Wikipedia => https://en.wikipedia.org/wiki/2020_Twitter_account_hijacking
---

## Why it matters

In this lesson: VPNs, zero trust, patching, backups, social engineering and incident response.

Most of the security that keeps you safe is unglamorous: updates, copies and a healthy suspicion of phone calls. These habits stop more real-world damage than any clever technology, and they apply just as much to your own laptop as to a big company.

## The basic idea

A **VPN** (virtual private network) creates an encrypted tunnel from your device to a VPN server, and your traffic leaves the internet from there. On public Wi-Fi it stops others on the network from seeing what you do, and companies use VPNs to let staff reach internal systems from home. A VPN does not make you anonymous: the VPN provider can see your traffic instead. Many companies are now replacing broad VPN access with **zero trust**, which checks each request to each app rather than letting anyone on the VPN reach everything.

**Patching** means installing updates that fix security flaws. Attackers study each patch to learn what it fixed and then go after machines that haven't installed it, so delay is dangerous.

**Backups** are your last line of defence against ransomware, hardware failure and plain mistakes. The **3-2-1 rule** says keep **3** copies of your data, on **2** different types of storage, with **1** copy off-site. Many experts add that one copy should be offline or unchangeable, so ransomware can't encrypt it too. A backup you have never tried to restore is a hope, not a backup.

**Social engineering** attacks people instead of machines: a fake IT call, an urgent email from the "CEO", a visitor who follows staff through a locked door. When it happens, **incident response** takes over: contain the damage, remove the attacker, recover and learn.

## How it works

Example: In 1998, during work on *Toy Story 2*, a mistaken command on one of Pixar's computers began deleting the film's files. By the time someone pulled the plug, about 90% of the work was gone. The team then found that the backups had been failing without anyone noticing. The film was saved because Galyn Susman, a technical director who had been working from home after having a baby, had a recent copy of the whole film on her home computer. Staff carefully drove that computer to the studio, wrapped in blankets. In 3-2-1 terms, her home machine was the off-site copy that the official system never really had.

Social engineering can beat strong technology too. In July 2020, attackers phoned Twitter employees pretending to be internal IT staff, got login details, and took over accounts belonging to famous people and companies to run a cryptocurrency scam.

## Watch out for

Backups that are always connected can be destroyed along with everything else. Ransomware looks for attached drives and network shares and encrypts them as well, so keep at least one copy disconnected or locked against changes.

## Questions

Type: short
Q: What does a VPN do for you on public Wi-Fi?
A: Encrypts your traffic in a tunnel to the VPN server
Also: encrypts your connection ; hides traffic from others on the network
Choices: Makes you completely anonymous ; Removes viruses from your laptop ; Speeds up your internet
Why: Others on the Wi-Fi see only scrambled data, though the VPN provider can see it.

Type: short
Q: Why is it risky to wait weeks before installing a security patch?
A: Attackers study patches to target machines that haven't installed them
Also: attackers reverse-engineer patches
Choices: Patches expire after a week ; Updates get bigger over time ; Old patches slow computers down
Why: A published fix tells attackers exactly where the hole was.

Type: short
Q: What does the 3-2-1 backup rule recommend?
A: 3 copies, on 2 types of storage, with 1 off-site
Also: three copies two media one off-site
Choices: 3 passwords, 2 laptops, 1 server ; 3 backups a day, 2 a week, 1 a year ; 3 cloud providers, 2 VPNs, 1 firewall
Why: Different media and places protect against different disasters.

Type: short
Q: About how much of Toy Story 2's work was deleted in 1998 before the command was stopped?
A: About 90%
Also: 90 percent ; 90
Choices: About 5% ; About 25% ; All of it
Why: A copy on an employee's home computer saved the film.

Type: short
Q: What had gone wrong with Pixar's official backups?
A: They had been failing without anyone noticing
Also: they didn't work ; untested backups
Choices: They were deleted by a hacker ; They were stored on the same computer ; They were never made at all
Why: Backups that are never test-restored can fail silently.

Type: short
Q: How did attackers get into Twitter's internal systems in July 2020?
A: By phoning employees and posing as internal IT staff
Also: phone phishing ; social engineering ; vishing
Choices: By breaking Twitter's encryption ; By using a zero-day in Linux ; By guessing the CEO's password
Why: Social engineering went around the technology by fooling people.

Type: explain
Q: Why should at least one backup be kept offline or locked against changes?
Model: Ransomware searches for connected drives and network shares and encrypts them along with the main files. A copy that is disconnected or can't be changed survives the attack, so you can restore your data without paying.
Why: A backup must survive the same disaster as the original.
