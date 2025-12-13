# Backend – Parenting Community Wall

## Overview

This backend service powers the **Parenting Community Wall**, allowing parents to create posts, like posts, and add comments. It exposes a clean REST API with persistent storage and is designed to be simple, scalable, and easy to integrate with any frontend.

---

## Tech Stack

* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB
* **API Style:** REST
* **Data Format:** JSON

*(Alternative mentioned in assignment: Python + FastAPI + MongoDB/SQLite)*

---

## Features

* Create and fetch community posts
* Like posts
* Add comments to posts
* Fetch a single post with its comments
* Persistent data storage
* Sorted feed (newest posts first)

---

## API Endpoints

### 1. Get All Posts

```
GET /api/posts
```

**Description:** Fetch all posts sorted from newest to oldest.

---

### 2. Create a Post

```
POST /api/posts
```

**Body:**

```json
{
  "author": "Neha",
  "message": "Any healthy breakfast ideas for picky eaters?"
}
```

---

### 3. Like a Post

```
POST /api/posts/:id/like
```

**Description:** Increments the like count for the given post.

---

### 4. Add a Comment

```
POST /api/posts/:id/comments
```

**Body:**

```json
{
  "author": "Raj",
  "text": "Try banana pancakes!"
}
```

---

### 5. Get Single Post

```
GET /api/posts/:id
```

**Description:** Fetch a single post along with its comments.

---

## Data Model (Post Schema)

```json
{
  "id": "uuid",
  "author": "Neha",
  "message": "Any healthy breakfast ideas for picky eaters?",
  "likes": 4,
  "createdAt": "2025-11-10T10:00:00Z",
  "comments": [
    { "author": "Raj", "text": "Try banana pancakes!" },
    { "author": "Sia", "text": "Oats muffins work great too" }
  ]
}
```

---

## Environment Variables

Create a `.env` file in the backend root:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

---

## Setup & Run Locally

1. Navigate to backend folder

```
cd backend
```

2. Install dependencies

```
npm install
```

3. Add environment variables in `.env`

4. Start the server

```
npm run dev
```

The API will be available at:

```
http://localhost:5000/api
```

---

## Design Decisions

* **RESTful structure** keeps endpoints predictable and scalable
* **MongoDB** chosen for flexible schema and ease of handling nested comments
* **Likes and comments** are updated atomically to ensure data consistency

---

## Future Improvements (Optional)

* Pagination at database level
* Authentication & user accounts
* Rate limiting and validation
* Deployment on Render or Railway

---

## Summary

This backend fulfills all core assignment requirements by providing a reliable, persistent, and well-structured API to support a community-based application with posts, likes, and comments.
