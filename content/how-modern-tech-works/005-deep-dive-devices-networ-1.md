---
id: deep-dive-devices-networ-1
title: Wi-Fi, Bluetooth, the operating system, memory, storage, cores and cache
unit: deep-dive-devices-networ
visuals: photo:Bluetooth | links
sources: Bluetooth, Wikipedia => https://en.wikipedia.org/wiki/Bluetooth ;; Origin of the Bluetooth Name, Bluetooth SIG => https://www.bluetooth.com/about-us/bluetooth-origin/ ;; Latency Numbers Every Programmer Should Know, GitHub (Jonas Bonér) => https://gist.github.com/jboner/2841832?s=09
---

## Why it matters

In this lesson: Wi-Fi vs cellular, Bluetooth, the operating system's role, RAM vs storage, SSD vs hard drive, CPU cores and cache.

When a laptop feels slow, the cause is usually one of a handful of parts: too little memory, a slow drive or a weak connection. Knowing what each part does helps you buy the right device, fix a sluggish one, and make sense of spec sheets.

## The basic idea

**Wi-Fi and cellular** are both radio, but they work at different scales. Wi-Fi is a local network: your own router, unlicensed frequencies, a range of tens of metres. Cellular uses towers run by carriers on frequencies they license from the government, covering kilometres. **Bluetooth** is smaller still: a low-power link of roughly 10 metres between your phone and earbuds, watch or car. It is named after Harald Bluetooth, a 10th-century Danish king who united rival tribes, just as the standard was meant to unite devices.

The **operating system** (Windows, macOS, Android, iOS, Linux) manages the hardware and hands out time, memory and access to every app, so programs never have to talk to the chips directly.

**RAM** is the fast working memory where open apps and files live; it forgets everything when the power goes off. **Storage** keeps data permanently. A **hard drive** stores it on spinning magnetic platters read by a moving arm; a **solid-state drive (SSD)** uses flash chips with no moving parts, so it finds data far faster.

## How it works

A **multi-core** CPU has several processors on one chip, so it can run several tasks at once. But each core spends much of its time waiting for data. **Cache** is a small, very fast memory built right beside the cores that keeps recently used data close at hand.

Example: Engineer Jonas Bonér's widely shared list of typical latencies (from about 2012) puts a read from the L1 cache at 0.5 nanoseconds, a read from main memory (RAM) at 100 nanoseconds, a random read from an SSD at 150,000 nanoseconds and a hard-drive seek at 10,000,000 nanoseconds. Stretch it to human time so the cache read takes 1 second: a RAM read then takes 200 seconds, about 3 minutes; the SSD read about 3.5 days; and the hard-drive seek about 231 days. That gap is why a slow drive or too little RAM makes a computer crawl.

## Watch out for

People often mix up RAM and storage because both are measured in gigabytes. A phone with 8 GB of RAM and 256 GB of storage has 8 GB of working memory for running apps and 256 GB of space for keeping files. Adding storage will not make apps switch faster; more RAM might.

## Questions

Type: short
Q: Which wireless link usually reaches the farthest?
A: Cellular
Also: mobile data ; cell network
Choices: Wi-Fi ; Bluetooth ; NFC
Why: Carrier towers cover kilometres, while Wi-Fi covers tens of metres and Bluetooth about ten.

Type: short
Q: Who is Bluetooth named after?
A: Harald Bluetooth, a Danish king
Also: Harald Bluetooth ; King Harald
Choices: A Swedish engineer ; A Finnish phone company founder ; A Norse god of the sea
Why: The 10th-century king united Danish tribes, as the standard was meant to unite devices.

Type: short
Q: What happens to the contents of RAM when the power goes off?
A: They are lost
Also: erased ; it forgets everything
Choices: They are saved to the cloud ; They stay for a week ; They move to the CPU
Why: RAM is volatile working memory; storage is what keeps data without power.

Type: short
Q: Why is an SSD faster than a hard drive?
A: It has no moving parts to wait for
Also: flash chips with no moving parts ; no spinning disk
Choices: It spins faster ; It stores less data ; It uses magnetic tape
Why: A hard drive must swing its arm and wait for the platter to turn; flash memory is read electronically.

Type: short
Q: About how long does a main-memory read take, compared with an L1 cache read?
A: About 200 times longer
Also: 200 times ; 100 ns vs 0.5 ns
Choices: About the same ; About 2 times longer ; About 1 million times longer
Why: 100 nanoseconds divided by 0.5 nanoseconds is 200.

Type: short
Q: What is the job of an operating system?
A: To manage the hardware and share it among programs
Also: manages hardware ; runs apps on the hardware
Choices: To browse the web ; To store photos only ; To cool the processor
Why: Apps ask the operating system for memory, files and screen time instead of driving the chips directly.

Type: explain
Q: Why can adding more RAM speed up a computer that keeps freezing when many tabs are open?
Model: When RAM fills up, the operating system moves data out to storage and back again, and storage is thousands of times slower than RAM. More RAM keeps all the open work in fast memory, so the computer stops waiting on the drive.
Why: The slowdown comes from trips to slow storage, not from the CPU itself.
