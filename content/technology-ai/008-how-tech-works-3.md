---
id: how-tech-works-3
title: Wireless, GPS and the cloud
unit: how-tech-works
visuals: photo:Optical fiber | links
builds_on: how-tech-works-2
sources: Global Positioning System, Wikipedia => https://en.wikipedia.org/wiki/Global_Positioning_System ;; Bluetooth, Wikipedia => https://en.wikipedia.org/wiki/Bluetooth ;; Submarine communications cable, Wikipedia => https://en.wikipedia.org/wiki/Submarine_communications_cable ;; Cloud computing, Wikipedia => https://en.wikipedia.org/wiki/Cloud_computing
---

## Why it matters

In this lesson: Bluetooth, fibre optics, cellular networks, GPS, cloud computing, data centres, databases and APIs.

Your phone quietly uses all of these at once: Bluetooth for earbuds, 5G for messages, GPS for maps, and the cloud to back up your photos. Knowing what each does explains dead zones, drained batteries and why one app outage can knock out a dozen others.

## The basic idea

Different jobs use different links. **Bluetooth** is short-range, low-power radio for headphones, watches and car audio, usually across a room. It is named after Harald "Bluetooth", a 10th-century Danish king who united tribes, just as the standard unites devices.

**Cellular networks** cover whole countries. Your phone talks by radio to the nearest cell tower, and each new generation (4G, 5G) brings more speed and less delay. Behind the towers, most long-distance data travels through **fibre-optic** cables: thin glass strands carrying pulses of light. Cables on the seabed carry the vast majority of data between continents.

## How it works

The **cloud** means renting computing power and storage instead of owning it. Amazon Web Services, Microsoft Azure and Google Cloud run **data centres**, warehouses packed with servers, cooling systems and backup power. AI is driving fast growth in how much electricity they use.

Inside those servers, **databases** store information in an organised way; SQL is the standard language for asking them questions. Apps talk to each other through **APIs** (application programming interfaces): agreed sets of requests and replies. When a travel app shows the weather, it's usually asking a weather service's API.

**GPS** works by timing. About 30 satellites circle Earth about 20,200 km up, each carrying atomic clocks and broadcasting the exact time. Your phone measures how long each signal took to arrive, turns that into a distance, and works out where those distances cross. It needs at least four satellites: three for position and one more to correct its own cheaper clock.

Example: Radio signals travel at about 300,000 km per second. A signal from a satellite 20,200 km away takes about 20,200 ÷ 300,000 = 0.067 seconds to arrive. Now see why the clocks must be so precise: an error of just one millionth of a second means a distance error of 300,000 km × 0.000001 = 0.3 km, or 300 metres. That's why GPS satellites carry atomic clocks and correct for effects predicted by Einstein's relativity.

## Watch out for

"The cloud" is not in the sky. It is real computers in real buildings, owned by a few companies. When one big provider has an outage, many apps and websites that rent from it can fail at the same moment.

## Questions

Type: short
Q: Which wireless link is designed for short-range, low-power connections like earbuds?
A: Bluetooth
Choices: 5G ; GPS ; Fibre optics
Why: Bluetooth trades range for low power, perfect for accessories within a few metres.

Type: short
Q: What carries most data between continents?
A: Undersea fibre-optic cables
Also: fibre-optic cables ; undersea cables
Choices: Communications satellites ; Long-range Wi-Fi ; Cell towers on ships
Why: Glass fibres on the seabed carry far more data, with less delay, than satellites.

Type: short
Q: What is the minimum number of satellites a GPS receiver needs for a full position fix?
A: Four
Also: 4
Choices: One ; Two ; Three
Why: Three give the position; a fourth corrects the error in the receiver's own clock.

Type: short
Q: If a GPS clock is off by one millionth of a second, about how large is the distance error?
A: About 300 metres
Also: 300 m ; 300 metres
Choices: About 3 metres ; About 30 kilometres ; About 3 centimetres
Why: 300,000 km per second × 0.000001 seconds = 0.3 km.

Type: short
Q: Which of these is a cloud computing provider?
A: Amazon Web Services
Also: AWS
Choices: Bluetooth SIG ; Mozilla ; Spotify
Why: AWS, Microsoft Azure and Google Cloud rent out servers and storage in data centres.

Type: short
Q: What is SQL used for?
A: Asking questions of databases
Also: querying databases
Choices: Designing web page layouts ; Sending email ; Compressing photos
Why: SQL is the standard language for storing and retrieving data in databases.

Type: short
Q: A travel app gets the forecast from a separate weather service. What does it use to ask?
A: An API
Also: API ; application programming interface
Choices: A firewall ; A modem ; A cookie
Why: APIs are agreed sets of requests and replies that let programs talk to each other.
