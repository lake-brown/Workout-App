# Workout App

A **full-stack workout tracking application** built with **Next.js** (frontend) and **FastAPI** (backend). Users can register, log in, create workouts and routines, and track their fitness progress.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Backend Overview](#backend-overview)
- [Frontend Overview](#frontend-overview)
- [Authentication Flow](#authentication-flow)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [Setup Instructions](#setup-instructions)
- [License](#license)

---

## Features

- User registration and login with JWT authentication
- Create, view, and delete workouts
- Create, view, and delete routines
- Associate workouts with routines
- Protected routes to secure pages
- Password hashing with **bcrypt**
- Token-based authentication using **JWT**

---

## Tech Stack

**Backend:**

- FastAPI
- SQLAlchemy ORM
- SQLite Database
- Pydantic (data validation)
- JWT Authentication

**Frontend:**

- Next.js 13+ (App Router)
- React Context for authentication state
- Axios for HTTP requests
- TailwindCSS / Styled-components for UI

---

## Backend Overview

**Key Files:**

- `database.py` – Database connection & session
- `models.py` – SQLAlchemy models for Users, Workouts, and Routines
- `main.py` – FastAPI entry point & middleware
- `routers/auth.py` – User registration & authentication routes
- `routers/workouts.py` – CRUD routes for workouts
- `routers/routines.py` – CRUD routes for routines

---

## Frontend Overview

**Key Files:**

- `context/AuthContext.js` – Handles login/logout & user state
- `components/ProtectedRoute.js` – Guards private routes
- `login/LoginForm.js` & `login/RegisterForm.js` – Authentication forms
- `page.js` – Main page for managing workouts/routines

---

## Authentication Flow

1. **Register** – User signs up → password hashed with bcrypt → stored in DB.
2. **Login** – User logs in → backend returns JWT token.
3. **Protected Routes** – Frontend checks for token before loading pages.
4. **Token Storage** – Token saved in `localStorage` → sent in Axios headers.
5. **Logout** – Clears token → resets authentication state.

---

## API Endpoints

### Auth

| Endpoint      | Method | Description         |
| ------------- | ------ | ------------------- |
| `/auth/`      | POST   | Register a new user |
| `/auth/token` | POST   | Login → returns JWT |

### Workouts

| Endpoint                     | Method | Description      |
| ---------------------------- | ------ | ---------------- |
| `/workouts/workouts`         | GET    | Get all workouts |
| `/workouts/`                 | POST   | Create workout   |
| `/workouts/?workout_id=<id>` | DELETE | Delete a workout |

### Routines

| Endpoint                     | Method | Description      |
| ---------------------------- | ------ | ---------------- |
| `/routines/`                 | GET    | Get all routines |
| `/routines/`                 | POST   | Create routine   |
| `/routines/?routine_id=<id>` | DELETE | Delete a routine |

---

## Screenshots

### Login Page

![Login Page](screenshots/Login.png)

### Create Workout

![Create Workout](screenshots/create-workout.png)

### Create Routine

![Create Routine](screenshots/create-workout.png)

Create a folder called `screenshots` in the project root:
