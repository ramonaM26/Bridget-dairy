# Bridget Jones Diary

A Simple personal Diary web application built for the **Bridget Jones Diary** This Project demonstrates **Express Backend**, **HTML/CSS Front end**, **SQL DB** all without front end JS

---

## Overview
This Applicaiton Allows users to:
 - Create diary entries
 - Search entries by **date, month, year or category**
 - update existing entries
 - Delete entries
 - View a single entry
 - View all entries sorted by Newest fist

 All functionalitiy is performed through **HTML Forms** that communicates directly with an **express backend**

---
## Server and Dependencies

bash commands

```
npm install
node backend/server.js
http: //localhost:3000/diary.html

```
CTRL  + C to exit

---
## SQLite
to access the tables directly follow below in Bash

 - Bash
``` 
sqlite3 backend/diary.db
```
 - SQL Queries in bash after exicution of above

 ```
SELECT * FROM diary
 ```
---
 ## TECH used

 |Component | TECH |
 |----------|------|
 |backend|Node.js, Express|
 |Frontend|HTML, CSS|
 |Database|SQLite (better-sqlite3)|
 |Architecture|MVC|

---

