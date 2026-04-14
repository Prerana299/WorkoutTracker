# 🍽️ Meal Planner (Full-Stack App)

A full-stack web application that helps users plan meals, manage ingredients, and generate shopping lists — designed to save time and reduce food waste.

---

## 🚀 Features

* 📅 Plan meals using a calendar-based interface
* 🥗 Add and manage meals with ingredients
* 🛒 Automatically generate shopping lists
* 📦 Track available ingredients
* 🔐 User authentication (login/signup)
* 📊 Ingredient and meal history tracking

---

## 🛠 Tech Stack

**Frontend**

* React
* Material UI
* TypeScript

**Backend**

* Node.js
* Express.js
* MongoDB (Mongoose)

**DevOps**

* Docker
* Docker Compose

---

## ⚙️ How to Run Locally

### Prerequisites

* Docker installed

---

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/meal-planner.git
cd meal-planner
```

---

### 2. Run the application

```bash
docker compose up --build
```

---

### 3. Access the app

* Frontend → http://localhost:8081
* Backend API → http://localhost:8080

---

## 🔑 Demo Credentials

```text
username: example
password: password
```

---

## 🧠 Key Learnings / Improvements Made

This project was originally an older codebase and required multiple fixes to run correctly in a modern environment:

* Fixed broken Docker setup and added MongoDB container
* Resolved frontend-backend communication issues
* Corrected environment variable handling
* Debugged and fixed backend crashes (Mongoose connection issues)
* Updated TypeScript compatibility issues
* Cleaned project structure and configuration

---

## 📁 Project Structure

```
MealPlanner/
│
├── client/        # React frontend
├── src/           # Express backend
├── docker-compose.yml
├── Dockerfile
└── README.md
```

---

## ⚠️ Notes

* This project runs fully using Docker (recommended)
* Legacy dependencies were updated minimally to preserve original functionality
* Environment variables are required for API configuration

---

## 📌 Future Improvements

* Add proper error handling and validation
* Improve UI/UX design
* Add unit and integration tests
* Implement JWT-based authentication
* Deploy to cloud (AWS / Vercel / Render)

---

## 📜 License

MIT License

---

## 👩‍💻 Author

Your Name
GitHub: https://github.com/<your-username>
