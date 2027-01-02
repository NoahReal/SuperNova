---
id: nosql-cache
title: Redis, MongoDB and when to use them
unit: data
visuals: cmap:Redis ; Cache ; TTL ; MongoDB ; Document | links
builds_on: orm-migrations
sources: Redis cache-aside, Redis Docs => https://redis.io/docs/latest/develop/use-cases/cache-aside/ ;; Data Modeling, MongoDB Manual => https://www.mongodb.com/docs/manual/data-modeling/ ;; JSON Types, PostgreSQL documentation => https://www.postgresql.org/docs/current/datatype-json.html ;; Redis 'returns' to open source with AGPL license, The Register => https://www.theregister.com/2025/05/01/redis_returns_to_open_source/
---

## Why it matters

In this lesson: caching with Redis, expiry times, MongoDB documents and choosing between them.

Job ads often list Redis and MongoDB beside SQL. Both solve real problems, and both get added to projects that did not need them. Knowing which is which saves you a second system to run, secure and back up.

## The basic idea

**NoSQL** means databases that are not built around related tables. **Redis** keeps key and value data in memory, so it is very fast. **MongoDB** stores **documents**, which are JSON-like records that can nest lists and objects. For most apps, start with a relational database such as PostgreSQL and add others for a measured reason.

## How it works

The common use of Redis is a **cache**, a temporary copy of something costly to work out. The pattern is called cache-aside:

```python
def popular_tours():
    cached = cache.get("tours:popular")
    if cached:
        return json.loads(cached)
    tours = load_popular_tours_from_database()
    cache.set("tours:popular", json.dumps(tours), ex=300)
    return tours
```

Here `cache` is a Redis client, and the load function is your own. `ex=300` sets a **time to live** (TTL), so the key disappears after 300 seconds. Redis is also used for sessions, rate limits and job queues.

A MongoDB document keeps related things together:

```
{ "title": "Waterfront",
  "stops": [ { "name": "Clock tower", "minutes": 10 },
             { "name": "Fish market", "minutes": 15 } ] }
```

That suits data you read and write as one piece, with a shape that varies. It is less comfortable when many records share facts that change, since copies can drift apart. PostgreSQL's `jsonb` column type often covers the same need inside the database you already have.

Example: The home page's "popular tours" query takes 400 milliseconds and 1,000 people load it in five minutes. With a 300-second cache, one request runs the query and the others read the copy. The price is that the list may be up to five minutes old.

## Watch out for

A cache goes **stale**. Delete the key when you change the data, and do not cache what must be exact, such as the last free spot at the moment of booking.

Treat the cache as something you can lose at any time. The real record belongs in your main database.

Never expose Redis or MongoDB to the open internet without authentication and network limits. Licences also differ: Redis 8 offers the open-source AGPL among its choices, and **Valkey** is a fork under a permissive licence.

## Questions

Type: short
Q: Where does Redis mainly keep its data?
A: In memory
Also: memory ; RAM
Choices: In the browser ; Only on a printed log ; Inside your Git repository
Why: Reading from memory is what makes it so fast.

Type: short
Q: What does setting ex=300 on a key do?
A: Removes it after 300 seconds
Also: expires it after 300 seconds
Choices: Limits it to 300 characters ; Allows 300 reads ; Delays saving for 300 seconds
Why: A time to live stops old data being served for ever.

Type: short
Q: In cache-aside, what happens when the key is not in the cache?
A: Read the database, then store the result in the cache
Choices: Return an empty list ; Restart Redis ; Delete the database row
Why: The first miss fills the cache for the requests that follow.

Type: short
Q: What does MongoDB store?
A: Documents
Also: JSON-like documents
Choices: Only key and text pairs ; Spreadsheets ; Compiled code
Why: A document is a JSON-like record that can hold nested lists and objects.

Type: short
Q: Which PostgreSQL column type can hold flexible JSON data?
A: jsonb
Also: json
Choices: varchar(5) ; serial ; boolean
Why: jsonb stores JSON in a form that can be queried and indexed.

Type: short
Q: Which of these is a poor thing to cache?
A: The number of spots left at the moment of booking
Also: spots left
Choices: A list of popular tours ; A tour's description ; The opening hours page
Why: An old number there can sell a place that is already gone.

Type: explain
Q: A new booking app with a few hundred users plans PostgreSQL, MongoDB and Redis from day one. What would you advise?
Model: Start with PostgreSQL alone, which handles the bookings and can hold flexible data in jsonb. Add a cache or another database only when a measured problem calls for it.
Why: Every extra system is more to run, secure and keep in agreement.
