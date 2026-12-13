---
id: webapp
title: What a web app is
unit: picture
visuals: cmap:Browser ; Frontend ; Backend ; Database ; Internet | links
---

## Why it matters

Every app you use, from Instagram to your bank, is built from the same few parts. Once you can name them, any piece of software stops being a black box.

## The basic idea

A web app is a program split in two. The part you see runs in your browser and is called the frontend, or client. The part that stores data and does the heavy thinking runs on a computer somewhere else, called a server, and is called the backend. They talk to each other over the internet, and the backend keeps everything it needs to remember in a database.

## In your app

Family Table, the grocery planner in your repository, is a textbook example. The `frontend` folder holds the pages a shopper sees: the 10-question setup, the weekly plan, the shopping list. The `backend` folder holds the server, which builds meal plans from store deals and checks allergies. The backend saves users, households, deals and plans in a database file.

When Priya, one of the demo shoppers, taps "Generate my week", her browser sends a request to the backend, the backend works out a plan and saves it, and sends the result back for the frontend to draw on screen.

## Going deeper

This split is called the client-server model. It means one backend can serve thousands of browsers at once, and the data lives safely in one place instead of on each person's phone.

## In context

Apps on your phone work the same way: the app is the frontend, and it talks to a backend in the cloud.
## Questions

Type: short
Q: What is the part of a web app that runs in your browser called?
A: The frontend
Also: frontend ; client ; the client
Choices: The backend ; The database
Why: The frontend (or client) is what you see and tap.

Type: short
Q: Where does a web app keep the information it needs to remember, like users and plans?
A: In a database
Also: database ; the database
Choices: In the browser only ; In the frontend code
Why: The backend saves lasting data in a database.

Type: order
Q: Put the steps of "Generate my week" in order.
Items: The shopper taps the button in the browser ; The frontend sends a request to the backend ; The backend builds the plan and saves it in the database ; The frontend shows the plan
Why: Request goes out, work happens on the server, the answer comes back.

Type: explain
Q: Explain to a friend, in two to four sentences: what a web app is. Use Family Table as your example.
Model: A web app is a program split in two. The part you see runs in your browser and is called the frontend, or client. The part that stores data and does the heavy thinking runs on a computer somewhere else, called a server, and is called the backend. They talk to each other over the internet, and the backend keeps everything it needs to remember in a database.
