# Backend Node.js Project

## 📌 Overview

This is the backend API built using **Node.js**, **Express**, and **MongoDB (Mongoose)**. The project follows a clean structure with controllers, routes, services, and models.

---

## 🚀 Features

* User authentication (Login / Register) using JWT
* Access & Refresh tokens
* Secure password hashing using bcrypt
* Role-based authorization
* CRUD APIs (Products / Users / etc.)
* Error handling middleware
* Modular folder structure

---

## 📁 Folder Structure

```
project-root
│
├── src/
│   ├── config/        # DB connection, env setup
│   ├── controllers/   # Handle HTTP requests
│   ├── routes/        # API routes
│   ├── services/      # Business logic
│   ├── middleware/    # Auth / Error handlers
│   ├── models/        # Mongoose models
│   └── utils/         # Helpers
│
├── .env               # Environment variables
├── .gitignore
├── package.json
└── server.js          # App entry point
```

---

## 🔧 Installation

```bash
npm install
```

---

## ▶️ Run the Project

### Development

```bash
npm run dev
```

### Production

```bash
npm start
```

---

## 🔑 Environment Variables

Create a `.env` file in the root:

```
PORT=5000
MONGO_URI=your_mongo_connection_string
JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret
```

---

## 🧪 Testing the API

You can use:

* Postman
* Thunder Client (VS Code)

Base URL (example):

```
http://localhost:5000/api
```

---

## 🛠 Scripts

```
npm run dev   # Run with nodemon
npm start     # Production mode
```

---

## 🤝 Contributing

Pull requests are welcome.

---

## 📄 License

This project is open-source and free to use.

---

## ✨ Author

Developed by **Fatma** 💛
