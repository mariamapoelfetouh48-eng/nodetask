# People Management App

A simple **terminal-based** Node.js application for a university assignment. The user enters the data of exactly **10 people** (id, firstName, lastName, age, city), and the data is stored in an array while the application is running. No databases, no external packages, no frontend.

---

## Requirements

- **Node.js** must be installed on your computer.
  - Check it with: `node -v`
  - If it is not installed, download it from <https://nodejs.org> (the LTS version).

---

## How to install and run

1. Open a terminal (Command Prompt, PowerShell, or any terminal).
2. Go to the project folder:

   ```
   cd "node task"
   ```

3. Install the project (this is only to follow the normal Node.js workflow; this app has **no external dependencies**, so nothing extra will be installed):

   ```
   npm install
   ```

4. Start the application, either with npm:

   ```
   npm start
   ```

   or directly with Node.js:

   ```
   node app.js
   ```

---

## What the application does

### Step 1 — Enter the data of 10 people

When the app starts, it asks for the data of **10 people**, one after another. For each person you type:

| Field       | Validation                                            |
| ----------- | ----------------------------------------------------- |
| `id`        | required, must be a positive whole number (e.g. `1`)  |
| `firstName` | required, cannot be empty                             |
| `lastName`  | required, cannot be empty                             |
| `age`       | required, must be a whole number from 1 to 120        |
| `city`      | required, cannot be empty                             |

If you type something invalid, the app shows an error message and **asks the same question again**, so the data is always valid.

### Step 2 — Terminal menu

After the 10 people are entered, a menu is shown:

```
  1. View all people
  2. View a specific person by ID
  3. Delete all people
  4. Delete a specific person by ID
  5. View the full name and city of each person
  6. Exit
```

---

## Example of how the app works

```
====================================
   PLEASE ENTER DATA FOR 10 PEOPLE
====================================
=========== ADD PERSON 1 OF 10 ===========
  ID: 1
  First Name: John
  Last Name: Doe
  Age: 30
  City: London

  [PERSON 1 ADDED SUCCESSFULLY]

=========== ADD PERSON 2 OF 10 ===========
  ID: 2
  First Name: Anna
  Last Name: Smith
  Age: 28
  City: Paris

  [PERSON 2 ADDED SUCCESSFULLY]

... (this continues until 10 people are added) ...

------------------------------------------
        10 PEOPLE ADDED SUCCESSFULLY!
------------------------------------------

====================================
          PEOPLE MANAGEMENT
====================================

  1. View all people
  2. View a specific person by ID
  3. Delete all people
  4. Delete a specific person by ID
  5. View the full name and city of each person
  6. Exit

  Choose an option (1-6): 1

============== ALL PEOPLE ==============

  ID: 1
  Name: John Doe
  Age: 30
  City: London
  ------------------------------

  ID: 2
  Name: Anna Smith
  Age: 28
  City: Paris
  ------------------------------
```

### Example of input validation

```
=========== ADD PERSON 3 OF 10 ===========
  ID: abc
  Invalid ID. ID must be a positive number.

  ID: 3
  First Name:
  First name cannot be empty.

  First Name: Peter
  Last Name: Gomez
  Age: 150
  Invalid age. Age must be a number between 1 and 120.

  Age: 22
  City: Madrid

  [PERSON 3 ADDED SUCCESSFULLY]
```

---

## Project structure

```
node task/
├── package.json   # project information and the start script
├── app.js         # the whole application (all the code)
└── README.md      # this file
```

---

## Node.js concepts used (first 4 lectures only)

- `require("readline")`
- `readline` interface with `process.stdin` and `process.stdout`
- `rl.question()` to read the user's input asynchronously
- arrays and objects
- functions (with parameters and return via callbacks)
- `if / else`
- `switch`
- loops / `forEach()`
- `push()` to add elements to an array
- `find()` to search for an object in an array
- `findIndex()` to get the index of an object in an array
- `splice()` to remove an element from an array

**No** Express, React, databases, external packages, or frontend code are used anywhere.