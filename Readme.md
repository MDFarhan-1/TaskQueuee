# 🚀 TaskQueue System (Public Queue Architecture)

A backend system for asynchronous task processing where multiple users can submit tasks into a **shared queue**, and background workers process them with prioritization and retry mechanisms.

---

## 🧠 System Overview

This system follows a **public queue model**:

* Any authenticated user can submit tasks
* Tasks are placed into a shared queue
* A worker processes tasks asynchronously
* Task status is updated in real time
* All tasks are visible (shared processing system)

---

## ⚙️ Features

### 🔐 Authentication

* JWT-based authentication
* Stateless session handling
* Required for task submission and updates

---

### 📬 Public Task Queue

* Shared queue for all users
* Tasks are processed globally (not user-specific)
* Supports priority-based execution

---

### ⚙️ Worker System

* Background worker continuously processes tasks
* Decouples request handling from execution

---

### 🔝 Priority Queue

* Tasks can be prioritized
* Higher priority tasks are processed first

---

### 🔁 Retry Mechanism

* Failed tasks are retried automatically
* Configurable retry attempts

---

### 📊 Task Status Tracking

Each task maintains a lifecycle:

* `pending`
* `processing`
* `completed`
* `failed`

---

### 🗄️ Database Integration

* PostgreSQL used for persistence
* Stores:

  * Users
  * Tasks
  * Task status & metadata

---

## 🏗️ Tech Stack

* **Backend:** Node.js (Express.js)
* **Database:** PostgreSQL
* **Authentication:** JWT (jsonwebtoken)
* **Password Hashing:** bcrypt
* **Queue System:** Custom in-memory queue (extendable)
* **Worker:** Node.js background process

---

## 🔌 API Endpoints

### 🔐 Auth Routes

#### ➤ Signup

```http
POST /signup
```

Body:

```json
{
  "username": "user1",
  "password": "password"
}
```

---

#### ➤ Login

```http
POST /login
```

Response:

```json
{
  "token": "JWT_TOKEN"
}
```

---

### 📬 Task Routes

#### ➤ Create Task (Protected)

```http
POST /tasks
```

Headers:

```http
Authorization: Bearer <JWT_TOKEN>
```

Body:

```json
{
  "title": "Sample Task",
  "priority": 1
}
```

---

#### ➤ Get All Tasks

```http
GET /tasks
```

Returns all tasks in the queue (public visibility)

---

#### ➤ Get Task by ID

```http
GET /tasks/:id
```

---

#### ➤ Get Task Status

```http
GET /tasks/:id/status
```

---

#### ➤ Update Task Status (Protected)

```http
PATCH /tasks/:id/status
```

Headers:

```http
Authorization: Bearer <JWT_TOKEN>
```

Body:

```json
{
  "status": "completed"
}
```

---

## 🔄 System Workflow

1. User signs up / logs in → receives JWT
2. User submits task → stored in DB (status: pending)
3. Task is added to queue
4. Worker picks task based on priority
5. Task is processed
6. Status updated (completed / failed)
7. Retry logic applied if task fails

---

## 🧩 Architecture Flow

```text
Client → API (Express)
       → PostgreSQL (store task)
       → Queue (in-memory priority queue)
       → Worker (process task)
       → Update status in DB
```

---

## 🚀 Future Improvements

* Redis / BullMQ for distributed queue
* Rate limiting per user
* Task scheduling (delayed jobs)
* Monitoring dashboard
* Role-based access control

---

## 💡 Key Concepts Demonstrated

* JWT Authentication
* Asynchronous Processing
* Queue Design (Priority Queue)
* Retry Logic & Fault Tolerance
* Worker-Based Architecture
* Scalable Backend Design

---
