# 📝 Notes REST API

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=flat&logo=jsonwebtokens&logoColor=white)

A secure, token-authenticated RESTful backend service built with **Express 5** and **MongoDB** for creating, organizing, and managing personal notes.

---

## ⚡ Core Capabilities

- **Stateless JWT Authentication** — Protects private note routes using Bearer tokens signed via `jsonwebtoken`.
- **Encrypted Credentials** — Hashes user passwords prior to storage using `bcrypt`.
- **User-Scoped Note CRUD** — Ensures users can only view, modify, and remove their own notes.
- **Modular MVC Architecture** — Separates database configuration, Mongoose schemas, middleware, controllers, and routes for clean maintainability.

---

## 🛠️ Environment & Dependencies

| Package | Role |
| :--- | :--- |
| `express` | HTTP server & routing framework |
| `mongoose` | MongoDB object modeling & schema validation |
| `jsonwebtoken` | Access token generation & verification |
| `bcrypt` | Password hashing & comparison |
| `dotenv` | Environment variable configuration |
| `cors` | Cross-Origin Resource Sharing support |

---

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone [https://github.com/interiorsourav466/Notes-api-application.git](https://github.com/interiorsourav466/Notes-api-application.git)
   cd Notes-api-application
   ```

2. **Install packages**
   ```bash
   npm install
   ```

3. **Set up `.env` in the root directory**
   ```env
   PORT=8000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_signing_key
   ```

4. **Launch the server**
   ```bash
   npm run dev
   ```
   Server health check will be live at `http://localhost:8000/`.

---

## 📡 API Reference

### 1. Health Check
- **`GET /`** — Confirms the API service is active.

### 2. Auth Routes (`/api/auth`)

| Method | Route | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Create a new user account |
| `POST` | `/api/auth/login` | Public | Authenticate credentials & receive JWT |

**Sample Login Request:**
```json
{
  "email": "user@example.com",
  "password": "yourPassword123"
}
```

### 3. Note Routes (`/api/note`)
> **Header Required:** `Authorization: Bearer <your_jwt_token>`

| Method | Route | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/note` | Private | Fetch all notes belonging to the user |
| `POST` | `/api/note` | Private | Create a new note entry |
| `PUT` | `/api/note/:id` | Private | Update an existing note by ID |
| `DELETE` | `/api/note/:id` | Private | Permanently remove a note by ID |

**Sample Create Note Request:**
```json
{
  "title": "Project Architecture",
  "description": "Finalize Express middleware and MongoDB connection pooling."
}
```

---

## 📂 Directory Layout

```text
Notes-api-application/
├── config/          # MongoDB connection logic
├── controller/      # Auth & Note request handlers
├── middleware/      # JWT verification guard
├── models/          # Mongoose schemas (User & Note)
├── routes/          # API route definitions
├── app.js           # Express middleware & route mounting
├── server.js        # Database connection & server listener
└── package.json     # Dependencies & npm scripts
```

---

## 📄 License

Distributed under the **ISC License**.
