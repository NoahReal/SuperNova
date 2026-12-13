---
id: relations
title: How data connects: relationships
unit: inside
visuals: cmap:Foreign keys ; One-to-many ; Many-to-many ; Joins ; Indexes | links
builds_on: database
---

## Why it matters

Real data is connected: users have households, plans have meals, recipes have ingredients. Modelling those links well is what makes an app fast and correct.

## The basic idea

Tables link to each other with foreign keys: a column holding another table's id. One-to-many means one row links to many (one user, many plans). Many-to-many needs a linking table (recipes and ingredients). A join is a query that combines linked tables. An index is like a book's index, making lookups by a column fast.

## In your app

In `models.py`, `Household` has `user_id = Field(foreign_key="user.id")`: each household belongs to one user. `MealPlan` links to a household; `MealPlanItem` links each meal to its plan and recipe. `RecipeIngredient` is the linking table between `Recipe` and `Product`, a many-to-many.

`email` has `index=True` because sign-in looks users up by email; the index makes that instant even with millions of users.

## Going deeper

Designing tables like this is called normalisation: store each fact once and link to it, so updating a price in one place updates it everywhere.

## In context

Spreadsheet users often hit the limits of a single sheet; databases solve it with linked tables.
## Questions

Type: recall
Q: What is a foreign key?
A: A column holding the id of a row in another table
Also: a link to another table
Choices: A password for the database ; A key from another country
Why: e.g. Household.user_id points to User.id.

Type: short
Q: Which kind of relationship needs a linking table?
A: Many-to-many
Also: many to many
Choices: One-to-one ; One-to-many
Why: RecipeIngredient links recipes and products.

Type: recall
Q: Why does the email column have an index?
A: To make looking users up by email fast
Also: fast lookups ; speed
Choices: To make emails unique ; To encrypt emails
Why: Indexes speed up searches on a column.

Type: explain
Q: Explain to a friend, in two to four sentences: how data connects: relationships. Use Family Table as your example.
Model: Tables link to each other with foreign keys: a column holding another table's id. One-to-many means one row links to many (one user, many plans). Many-to-many needs a linking table (recipes and ingredients). A join is a query that combines linked tables. An index is like a book's index, making lookups by a column fast.
