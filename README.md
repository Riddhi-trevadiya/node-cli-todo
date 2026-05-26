# Node CLI Todo App

A simple command-line Todo application built using Node.js.

This project was created to practice backend fundamentals like:

* CLI argument handling
* File system operations
* CRUD logic
* JSON data storage
* Input validation
* Array methods in JavaScript

---

# Features

* Add tasks
* List tasks
* Delete tasks
* Prevent duplicate tasks
* Store tasks in `tasks.json`

---

# Tech Stack

* Node.js
* JavaScript
* Built-in `fs` module

---

# Project Structure

```txt
cli-to-do/
 ├── index.js
 ├── tasks.json
 ├── package.json
 └── .gitignore
```

---

# Installation

Clone the repository:

```bash
git clone <your-repo-url>
```

Move into the project folder:

```bash
cd cli-to-do
```

---

# Usage

## Add Task

```bash
node index.js add "Learn Node.js"
```

---

## List Tasks

```bash
node index.js list
```

---

## Delete Task

```bash
node index.js delete "Learn Node.js"
```

---

# Learning Goals

This project helped in understanding:

* `process.argv`
* `fs.readFileSync`
* `fs.writeFileSync`
* `JSON.parse`
* `JSON.stringify`
* Array methods like:

  * `forEach`
  * `filter`
  * `some`

---

# Future Improvements

* Delete task by index
* Mark tasks as completed
* Add timestamps
* Convert tasks into objects
* Use a real database

---
