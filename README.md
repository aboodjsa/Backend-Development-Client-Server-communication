# To-Do RESTful API (Node.js)

A simple RESTful API built using **Node.js core modules only** (no Express, no database).  
All data is stored in-memory using an array.

---

## Features

This API supports full CRUD operations:

- Create a todo
- Read all todos
- Read a single todo
- Update a todo
- Delete a todo

Each todo has:
- id (unique identifier)
- title (task name)
- completed (true/false, default: false)

---

## Setup

### 1. Install Node.js
Make sure Node.js is installed:
```bash
node -v

2. Run the server
node server.js

Server runs on:
http://localhost:3000

API Endpoints
Get all todos
GET /todos

Create a todo
POST /todos
Body:

{
  "title": "Learn Node.js"
}


Get single todo
GET /todos/:id

Example:
GET /todos/1


Update todo

PUT /todos/:id
Body:

{
  "title": "Updated task",
  "completed": true
}


Delete todo
DELETE /todos/:id

Response:
{
  "message": "Todo deleted successfully"
}


Status Codes
Code	Meaning
200	Success
201	Created
204	No Content
400	Bad Request
404	Not Found


Folder Structure
.
├── server.js
├── README.md


Author
Backend checkpoint project for learning RESTful APIs with raw Node.js