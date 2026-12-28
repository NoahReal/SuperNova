---
id: core-ideas-ii-3
title: Brand equity, flow, Little's Law and the bullwhip effect
unit: core-ideas-ii
visuals: photo:Bullwhip effect | links
builds_on: core-ideas-ii-2
sources: Little's law, Wikipedia => https://en.wikipedia.org/wiki/Little%27s_law ;; Bullwhip effect, Wikipedia => https://en.wikipedia.org/wiki/Bullwhip_effect ;; Brand equity, Wikipedia => https://en.wikipedia.org/wiki/Brand_equity ;; Capacity utilization, Wikipedia => https://en.wikipedia.org/wiki/Capacity_utilization
---

## Why it matters

In this lesson: brand equity, throughput, Little's Law, capacity utilization, quality, the inventory trade-off and the bullwhip effect.

These ideas explain why shelves go empty, why lines get long, and why some brands can charge more for the same thing. They are also some of the few places in an intro course where a single formula answers a real question in seconds.

## The basic idea

**Brand equity** is the extra value a brand name adds beyond the product itself: the reason people pay more for a known name than for an identical store brand.

On the operations side, think about flow. **Throughput** is the rate at which a process finishes units, such as 40 customers an hour. **Flow time** is how long one unit spends in the process. **Inventory** here means everything inside the process at once. **Little's Law** ties them together: inventory = throughput x flow time, or L = λW. It holds for any stable system, averaged over time.

**Capacity utilization** is actual output divided by maximum possible output. A bakery that can make 1,000 loaves a day and makes 800 runs at 80%.

## How it works

Little's Law lets you find any one of the three numbers from the other two. If a coffee shop serves 60 customers an hour and each spends 0.1 hours (6 minutes) inside, then on average 60 x 0.1 = 6 customers are in the shop. Want shorter waits with the same throughput? You must cut the number of people in the system.

Holding inventory is a trade-off. Too little and you run out; too much and you pay to store it and risk waste. Good **quality** helps here, because rework and defects create hidden inventory and delay.

Example: The **bullwhip effect** is when small swings in customer demand grow into bigger and bigger swings in orders as you move up the supply chain. Jay Forrester described it in his 1961 book *Industrial Dynamics*, and MIT Sloan built the beer distribution game in the 1960s to let students feel it. It hit hard in the early COVID-19 pandemic of 2020: a spike in buying of masks, ventilators and household goods led retailers to over-order, distributors to over-order more, and makers to ramp up, then face gluts once panic buying stopped.

## Watch out for

Students often run utilization up to 100% and call it efficient. Near full capacity, any small variation creates long queues, because there is no slack to absorb it. Hospitals and call centres plan below 100% for this reason. With Little's Law, keep units consistent: if throughput is per hour, flow time must be in hours too.

## Questions

Type: short
Q: A clinic sees 12 patients an hour and each spends 0.5 hours inside. On average, how many patients are in the clinic?
A: 6
Also: six ; 6 patients
Choices: 24 ; 12.5 ; 3
Why: Little's Law: L = λW = 12 x 0.5 = 6.

Type: short
Q: What does Little's Law relate?
A: Inventory, throughput and flow time
Also: L = λW ; average number in system, arrival rate and time in system
Choices: Price, quantity and revenue ; Cost, margin and markup ; Demand, supply and elasticity
Why: It links how many units are in the system with how fast they arrive and how long they stay.

Type: short
Q: A plant can make 500 units a day and makes 400. What is its capacity utilization?
A: 80%
Also: 80 ; 0.8
Choices: 125% ; 20% ; 40%
Why: Utilization = actual / maximum = 400 / 500 = 80%.

Type: short
Q: What is brand equity?
A: The extra value a brand name adds beyond the product itself
Also: value added by the brand name ; the premium a brand name earns
Choices: The total cost of advertising ; The number of products under one brand ; The brand's share of the market
Why: Brand equity is why buyers pay more for a known name than for an identical generic.

Type: short
Q: Who first described the bullwhip effect, in a 1961 book?
A: Jay Forrester
Also: Forrester
Choices: John Little ; W. Edwards Deming ; Taiichi Ohno
Why: It is also called the Forrester effect after his book Industrial Dynamics.

Type: short
Q: In the bullwhip effect, where are order swings largest?
A: Furthest upstream, at the manufacturers and suppliers
Also: upstream ; at the factory ; at suppliers
Choices: At the final customer ; At the retailer only ; They are the same everywhere
Why: Each stage over-reacts to the orders it sees, so variation grows the further you are from the customer.

Type: short
Q: Why do hospitals and call centres plan to run below 100% capacity utilization?
A: To leave slack so small surges do not create long queues
Also: to absorb variation ; to keep waits short
Choices: Because full capacity is illegal ; Because staff cannot work full shifts ; Because utilization cannot be measured
Why: Near 100%, any burst of arrivals has nowhere to go, so waiting times grow very fast.
