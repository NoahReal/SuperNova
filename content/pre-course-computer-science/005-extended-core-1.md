---
id: extended-core-1
title: What happens inside a computer when you open a photo
unit: extended-core
visuals: photo:Random-access memory | links
sources: Central processing unit, Wikipedia => https://en.wikipedia.org/wiki/Central_processing_unit ;; Random-access memory, Wikipedia => https://en.wikipedia.org/wiki/Random-access_memory ;; Computer data storage, Wikipedia => https://en.wikipedia.org/wiki/Computer_data_storage ;; Computer, Wikipedia => https://en.wikipedia.org/wiki/Computer
---

## Why it matters

In this lesson: the computer, the CPU, RAM, storage, the operating system, binary, bits and bytes, and source code.

When a laptop feels slow, people say "it's out of memory" when they mean the drive is full, or buy a bigger drive when they needed more RAM. Knowing which part does what helps you pick the right fix, read a spec sheet, and understand what your own programs are asking the machine to do.

## The basic idea

A **computer** takes input, processes it by following instructions, and produces output. The **CPU** (central processing unit) does the processing. It fetches an instruction, works out what it means, carries it out, and moves to the next, billions of times a second.

Two kinds of memory feed it. **RAM** is fast and holds whatever is running now, but it goes blank when the power is cut. **Storage**, such as a solid-state drive, is slower and keeps its contents with the power off.

The **operating system**, such as Windows, macOS, Linux, Android or iOS, manages the hardware. It decides which program gets the CPU next, hands out RAM, and organizes files.

All of it is **binary**. One 0 or 1 is a **bit**, and eight bits make a **byte**, which can hold 256 different values, 0 to 255. Programs begin as **source code**, text that people can read, and are translated into machine instructions that the CPU can run.

## How it works

Follow a photo from drive to screen. You double-click its icon. The operating system finds the file in storage and starts a viewer app, copying the app's instructions into RAM. The app reads the photo file into RAM too, the CPU decodes it into pixels, and the pixels go to the screen.

Example: A 12-megapixel photo is 4,000 pixels wide and 3,000 high, so it has 12,000,000 pixels. Each pixel usually needs three bytes, one each for red, green and blue. That makes 12,000,000 × 3 = 36,000,000 bytes, or 36 megabytes, once it is open in RAM. The JPEG file on the drive might be only 3 to 5 megabytes, because JPEG squeezes the data for storage and it has to be unpacked before it can be shown. Open 50 such photos at full size and you are using about 1.8 gigabytes of RAM, even though the files take up far less space on the drive. That is why photo editing calls for plenty of RAM.

## Watch out for

"Memory" and "storage" are not the same thing. A phone sold as "8 GB, 256 GB" has 8 GB of RAM and 256 GB of storage. Deleting old videos frees storage but does nothing for RAM. Closing apps frees RAM but does nothing for storage. And unsaved work lives only in RAM, which is why a power cut can wipe it out.

## Questions

Type: short
Q: Which part loses its contents when the power goes off?
A: RAM
Also: memory ; random-access memory
Choices: The solid-state drive ; A USB stick ; The hard drive
Why: RAM needs power to hold data, while storage does not.

Type: short
Q: How many different values can one byte hold?
A: 256
Also: two hundred fifty-six
Choices: 8 ; 16 ; 255
Why: Eight bits give 2 multiplied by itself 8 times, or 256 combinations, numbered 0 to 255.

Type: short
Q: How many bytes does an unpacked 4,000 by 3,000 photo need at 3 bytes per pixel?
A: 36 million bytes
Also: 36 MB ; 36,000,000 ; 36 megabytes
Choices: 12 million bytes ; 7 million bytes ; 3 million bytes
Why: 12 million pixels times 3 bytes is 36 million bytes.

Type: short
Q: Which part decides which program gets to use the CPU next?
A: The operating system
Also: OS ; operating system
Choices: The drive ; The source code ; The screen
Why: The operating system shares the hardware among all running programs.

Type: short
Q: What is a phone advertised as "8 GB, 256 GB" telling you?
A: It has 8 GB of RAM and 256 GB of storage
Also: 8 GB RAM, 256 GB storage
Choices: It has 8 GB of storage and 256 GB of RAM ; It has two storage drives ; Its CPU runs 8 to 256 programs
Why: RAM is the smaller, faster figure, and storage is the larger one.

Type: short
Q: What must happen to source code before the CPU can carry it out?
A: It must be translated into machine instructions
Also: compiled or interpreted ; translated to machine code
Choices: It must be printed ; It must be saved twice ; It must be compressed as a JPEG
Why: Source code is written for people, and a CPU understands only its own instructions.

Type: explain
Q: Why can opening 50 photos slow a computer down even when their files are small?
Model: Photo files are compressed on the drive, but they have to be unpacked into full pixels in RAM before they can be shown. A 4 MB file can become 36 MB in memory, so 50 photos can fill nearly 2 GB. When RAM runs short, the computer has to lean on much slower storage.
Why: Size on the drive and size in memory are different numbers.
