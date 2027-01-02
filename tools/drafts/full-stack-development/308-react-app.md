---
id: react-app
title: Routing, data libraries and frameworks
unit: react
visuals: cmap:Router ; Route ; Data library ; Framework ; Server component | links
builds_on: react-effects
sources: Creating a React App, React => https://react.dev/learn/creating-a-react-app ;; Picking a Mode, React Router => https://app.unpkg.com/react-router@8.5.4/files/docs/start/modes.md ;; useQuery, TanStack Query => https://tanstack.com/query/latest/docs/framework/react/reference/useQuery ;; Server and Client Components, Next.js => https://nextjs.org/docs/app/getting-started/server-and-client-components
---

## Why it matters

In this lesson: routes for separate pages, a data library, and what frameworks such as Next.js add.

A real tour site has a list, a page for each tour and a booking page. Guests share links, press Back and expect things to load quickly. React draws components, and other tools supply the rest.

## The basic idea

A **router** picks which component to show from the address. A **data library** fetches, remembers and refreshes server data. A **framework** bundles those with server rendering and a build setup.

## How it works

With **React Router**, installed with `npm install react-router`, you map paths to components:

```tsx
<BrowserRouter>
  <nav><Link to="/">Tours</Link></nav>
  <Routes>
    <Route path="/" element={<TourList />} />
    <Route path="/tours/:tourId" element={<TourPage />} />
  </Routes>
</BrowserRouter>
```

`:tourId` is a variable part, which `TourPage` reads with `useParams()`. `Link` changes the address without reloading the whole page.

For data, **TanStack Query** replaces the effect you wrote by hand. Wrap your app once in a `QueryClientProvider`, then ask by name:

```tsx
const { data, isPending, isError } = useQuery({
  queryKey: ["tours", city],
  queryFn: () => getTours(city),
});
```

The **query key** identifies the answer, so a new city is a new entry and stale replies cannot cross over. It also caches results, retries failures and refreshes old data. `getTours` is your function, and it must throw when the response is not ok.

The React documentation suggests starting a new app with a framework such as **Next.js** or **React Router** in framework mode, and **Expo** for phone apps. Vite alone suits learning and apps behind a sign-in.

Next.js turns folders into routes: `app/tours/[id]/page.tsx` serves `/tours/2`. Its components are **server components** by default. They run on the server, may read data directly and send no code of their own to the browser. A component with state or click handlers starts with the line `'use client'`.

Example: A visitor searches for a ghost walk. With a plain Vite app, the browser receives a nearly empty page, downloads JavaScript, then asks for the tour. With server rendering, the first response already contains the title and the $30 price, which is quicker to see and easier for search engines to read.

## Watch out for

A hidden link is not a locked page. Anyone can type an address, so the server still checks who may see the data.

Server code can hold secrets, but anything you pass to a client component is visible to the visitor. Learn React itself first, since every framework rests on it.

## Questions

Type: short
Q: What does a router do?
A: It chooses what to show from the address
Also: maps URLs to components
Choices: It stores passwords ; It styles the page ; It compiles TypeScript
Why: Each path is matched to a component.

Type: short
Q: In the path /tours/:tourId, what is :tourId?
A: A variable part of the address
Also: a URL parameter ; a parameter
Choices: A CSS selector ; A fixed word ; A query key
Why: One route then serves every tour, and useParams reads the value.

Type: short
Q: What does TanStack Query use to tell one cached answer from another?
A: The query key
Also: queryKey
Choices: The component's name ; The button's label ; The file name
Why: Requests with different keys are stored separately.

Type: short
Q: In the Next.js App Router, which file path serves /tours/2?
A: app/tours/[id]/page.tsx
Choices: app/tours/2.css ; src/tours.json ; app/[tours]/id.ts
Why: A folder name in square brackets is a variable part of the route.

Type: short
Q: A component in Next.js needs useState. What goes at the top of its file?
A: 'use client'
Also: use client ; "use client"
Choices: 'use server' ; 'use state' ; 'use strict'
Why: State and event handlers need code running in the browser.

Type: short
Q: Which of these is a React framework for phone apps?
A: Expo
Choices: Vite ; TanStack Query ; Tailwind
Why: Expo builds native apps with React Native.

Type: explain
Q: Why might a public tour page load better with server rendering than as a plain single-page app?
Model: The first response already contains the content, so the visitor sees it without waiting for JavaScript and a second request. Search engines and link previews can read it more easily too.
Why: Where the page is built decides what arrives first.
