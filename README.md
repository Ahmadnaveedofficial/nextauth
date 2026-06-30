# 🔐 Next.js Authentication System

A complete authentication system built with **Next.js 15**, **MongoDB**, **JWT**, and **TypeScript**. This project demonstrates a secure authentication flow including user registration, email verification, login, protected routes using middleware, profile management, and logout.

---

## ✨ Features

- 🔐 User Registration
- 📧 Email Verification
- 🔑 Secure Login
- 🍪 JWT Authentication with HTTP-Only Cookies
- 👤 User Profile
- 🚪 Logout
- 🛡️ Protected Routes using Middleware
- ⚡ App Router (Next.js 15)
- 🎨 Modern UI with Tailwind CSS
- 📦 MongoDB Database Integration
- 🔒 Password Hashing using bcryptjs

---

## 🛠️ Tech Stack

- Next.js 15 (App Router)
- React
- TypeScript
- Tailwind CSS
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- Axios
- React Hot Toast
- Nodemailer / Mailtrap (Email Verification)

---

## 📂 Project Structure

```
app
│
├── api
│   └── users
│       ├── signup
│       ├── login
│       ├── logout
│       ├── me
│       └── verifyemail
│
├── login
├── signup
├── profile
├── verifyemail
│
middleware.ts

database
helpers
models
```

---

## 🚀 Installation

Clone the repository

```bash
git clone <repository-url>
```

Move into the project folder

```bash
cd project-name
```

Install dependencies

```bash
npm install
```

Run the development server

```bash
npm run dev
```

Visit

```
http://localhost:3000
```

---

## ⚙️ Environment Variables

Create a **.env** file in the root directory.

```env
MONGO_URI=your_mongodb_connection_string

TOKEN_SECRET=your_jwt_secret

DOMAIN=http://localhost:3000

MAILTRAP_HOST=your_host
MAILTRAP_PORT=your_port
MAILTRAP_USER=your_username
MAILTRAP_PASS=your_password
```

---

## 🔐 Authentication Flow

```
User Signup
      │
      ▼
Password Hashing
      │
      ▼
Save User
      │
      ▼
Verification Email
      │
      ▼
Verify Email
      │
      ▼
Login
      │
      ▼
JWT Cookie
      │
      ▼
Middleware
      │
      ▼
Protected Pages
```

---

## 📌 API Routes

### Signup

```
POST /api/users/signup
```

Registers a new user.

---

### Verify Email

```
POST /api/users/verifyemail
```

Verifies the user's email.

---

### Login

```
POST /api/users/login
```

Authenticates the user and stores a JWT inside an HTTP-only cookie.

---

### Current User

```
GET /api/users/me
```

Returns the currently authenticated user's information.

---

### Logout

```
GET /api/users/logout
```

Removes the authentication cookie.

---

## 🛡️ Middleware

Protected routes are handled using **Next.js Middleware**.

### Public Routes

- /
- /login
- /signup
- /verifyemail

### Protected Routes

- /profile

If an authenticated user visits Login or Signup, they are redirected to the Profile page.

If an unauthenticated user visits a protected route, they are redirected to the Login page.

---

## 📸 Screens

- Home Page
- Signup
- Login
- Email Verification
- Profile

---

## 📖 Learning Outcomes

This project covers:

- Next.js App Router
- API Routes
- MongoDB with Mongoose
- JWT Authentication
- Password Hashing
- Email Verification
- Middleware
- Cookies
- Route Protection
- Environment Variables
- React Hooks
- Axios

---

## 👨‍💻 Author

**Muhammad Ahmad Naveed**

GitHub

https://github.com/Ahmadnaveedofficial

LinkedIn

https://www.linkedin.com/in/ahmad-naveed-7b539521a/

Portfolio

https://ahmadnaveed.vercel.app/

---

## ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub.
