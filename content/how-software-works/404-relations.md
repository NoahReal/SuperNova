---
id: relations
title: How data connects: relationships
unit: inside
visuals: cmap:Foreign keys ; One-to-many ; Many-to-many ; Joins ; Indexes | links
builds_on: database
sources: Join (SQL), Wikipedia => https://en.wikipedia.org/wiki/Join_(SQL) ;; Many-to-many (data model), Wikipedia => https://en.wikipedia.org/wiki/Many-to-many_(data_model) ;; Database normalization, Wikipedia => https://en.wikipedia.org/wiki/Database_normalization
---

## Why it matters

In this lesson: foreign keys, one-to-many and many-to-many links, joins, indexes and normalization.

In a real app, users have households, plans have meals and recipes have ingredients. The database has to record those links well, or the app gets slow and starts making mistakes as it grows.

## The basic idea

Tables link to each other with **foreign keys**: a column holding the ID of a row in another table. Edgar F. Codd described this relational model at IBM in 1970.

In a **one-to-many** link, one row connects to many: one household has many meal plans, so each plan stores its household's ID. In a **many-to-many** link, both sides have many: a recipe uses many products, and a product such as eggs appears in many recipes. That needs a third, **linking table** with one row per pair.

A **join** is a query that combines linked tables into one result. An **index** works like the index at the back of a book, letting the database jump straight to the rows it wants instead of reading every one.

Storing each fact once and linking to it is called **normalization**.

## How it works

In Family Table's `models.py`, `Household` has `user_id = Field(foreign_key="user.id")`, so each household belongs to one user. `MealPlan` links to a household, and `MealPlanItem` links each meal to its plan and recipe. `RecipeIngredient` is the linking table between `Recipe` and `Product`. The `email` column has `index=True` because sign-in looks users up by email.

Example: This Python script builds a small many-to-many and joins it to price each recipe.

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE recipe (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE product (id INTEGER PRIMARY KEY, name TEXT, price REAL);
CREATE TABLE recipe_ingredient (
    recipe_id INTEGER REFERENCES recipe(id),
    product_id INTEGER REFERENCES product(id));
INSERT INTO recipe VALUES (1, 'Pancakes'), (2, 'Omelette');
INSERT INTO product VALUES (1, 'Eggs 12', 3.99), (2, 'Milk 4 L', 6.29), (3, 'Flour 2 kg', 4.49);
INSERT INTO recipe_ingredient VALUES (1, 1), (1, 2), (1, 3), (2, 1), (2, 2);
""")
query = """
SELECT recipe.name, COUNT(*), ROUND(SUM(product.price), 2)
FROM recipe
JOIN recipe_ingredient ON recipe_ingredient.recipe_id = recipe.id
JOIN product ON product.id = recipe_ingredient.product_id
GROUP BY recipe.name ORDER BY recipe.name
"""
for row in db.execute(query):
    print(row)
```

It prints `('Omelette', 2, 10.28)` and `('Pancakes', 3, 14.77)`. Pancakes use 3 products: 3.99 + 6.29 + 4.49 = 14.77.

Indexes matter at scale. Without one, finding an email among 1 million users means checking up to 1,000,000 rows. With an index, the database narrows it down in roughly 20 steps, because halving 1 million about 20 times gets you to one.

## Watch out for

Don't copy data into several tables "to save a join". If the store's address is typed into every deal row, one move means hundreds of edits, and any you miss are wrong. Store it once and link to it.

## Questions

Type: short
Q: What is a foreign key?
A: A column holding the ID of a row in another table
Also: a link to another table's ID
Choices: A password for the database ; The first column of every table ; A key that opens the server room
Why: It's how one row points to a related row elsewhere.

Type: short
Q: One household has many meal plans. What kind of relationship is that?
A: One-to-many
Also: one to many
Choices: Many-to-many ; One-to-one ; No relationship
Why: Each plan stores one household's ID, and a household can have many plans.

Type: short
Q: Recipes use many products and products appear in many recipes. What does that need?
A: A linking table
Also: a join table ; RecipeIngredient
Choices: A bigger primary key ; One table with every recipe column ; A second database
Why: A many-to-many link stores one row per recipe-product pair.

Type: short
Q: What does a join do?
A: Combines rows from linked tables into one result
Also: combines tables
Choices: Deletes duplicate rows ; Encrypts a table ; Adds a new column to every table
Why: The example joins three tables to price each recipe.

Type: short
Q: Why does Family Table index the `email` column?
A: Sign-in looks users up by email, and the index makes it fast
Also: for fast lookups by email
Choices: To keep emails secret ; To sort users alphabetically on screen ; To stop users changing their email
Why: An index lets the database jump to the right row instead of reading them all.

Type: short
Q: In the example, how much do the Omelette's ingredients cost together?
A: $10.28
Also: 10.28
Choices: $14.77 ; $3.99 ; $6.29
Why: Eggs at 3.99 plus milk at 6.29 is 10.28.

Type: explain
Q: Why is it better to store a product's price in one row than to copy it into every recipe?
Model: If the price is stored once, a single update changes it everywhere it's used. Copies would each need updating, and any copy you missed would quietly show the wrong price, so the data would start to contradict itself.
Why: Normalization keeps each fact in one place so it can't disagree with itself.
