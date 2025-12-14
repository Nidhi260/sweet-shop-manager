# 🍬 Sweet Shop Management System

A full-stack MERN application (MongoDB, Express, React, Node.js) for managing a sweet shop inventory. This project demonstrates RESTful API development, JWT authentication, and modern frontend design with Test-Driven Development (TDD).

## 🚀 Features
- **Authentication:** Secure Register/Login with JWT & BCrypt.
- **Role-Based Access:** - **Admins** can Add, Edit, Delete, and Restock sweets.
  - **Users** can Browse, Search, Filter, and Purchase items.
- **Inventory Tracking:** Real-time stock updates; prevents purchasing out-of-stock items.
- **Purchase History:** Tracks every sale in a dedicated Order database.
- **Responsive UI:** Modern, colorful interface with custom CSS and assets.

## 🛠️ Tech Stack
- **Frontend:** React (Vite), Axios, React Router.
- **Backend:** Node.js, Express.js.
- **Database:** MongoDB (Mongoose).
- **Testing:** Jest, Supertest.

## 🏃‍♂️ How to Run Locally

### 1. Backend Setup
```bash
cd backend
npm install
# Create a .env file: PORT=5000, MONGO_URI=your_mongo_url, JWT_SECRET=secret
node seed.js  # Seeds the database with 12 items and images
node server.js