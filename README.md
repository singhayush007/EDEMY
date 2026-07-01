# 🎓 Edemy — Full Stack Learning Management System

<div align="center">

![Made with React](https://img.shields.io/badge/Stack-React_18_+_Node.js_+_MongoDB-61DAFB?style=flat-square&logo=react&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

**A full-stack LMS with a student storefront, educator dashboard, Clerk authentication, Cloudinary video/course uploads, and Razorpay payments.**

</div>

---

## 📸 Screenshot

<div align="center">
  <img src="client/public/edemy-screenshot.png" alt="Edemy Homepage Screenshot" width="100%" style="border-radius: 12px; border: 1px solid #e5e7eb;" />
</div>

---

## 📋 Table of Contents

- [Screenshot](#-screenshot)
- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Folder Structure](#️-folder-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Running the App](#️-running-the-app)
- [API Endpoints](#-api-endpoints)
- [License](#-license)

---

## 🧠 About

**Edemy** is a full-stack Learning Management System. Students can browse courses, purchase them via Razorpay, track lecture-by-lecture progress, and rate completed courses. Educators get a dashboard to publish courses (with Cloudinary-hosted thumbnails), track earnings, and see enrolled students. Authentication and user/role management is handled entirely by Clerk — there's no separate admin app or custom JWT layer.

---

## ✨ Features

- 🔐 **Clerk Authentication** — sign up/login, session management, and educator role assignment
- 📚 **Course Catalog** — browse, search, and view detailed course pages with chapters/lectures
- 🎬 **Video Lectures** — YouTube-embedded lecture player with per-lecture completion tracking
- 💳 **Razorpay Payments** — checkout via Razorpay Checkout modal, server-side signature verification
- 🖼️ **Cloudinary Uploads** — educators upload course thumbnails directly to Cloudinary
- 🧑‍🏫 **Educator Dashboard** — add courses, view earnings, and see enrolled students
- 📈 **Progress Tracking** — per-user, per-course lecture completion stored in MongoDB
- ⭐ **Course Ratings** — enrolled students can rate purchased courses
- 📱 **Responsive Design** — Tailwind CSS throughout

---

## 🛠 Tech Stack

| Category | Technology |
|----------|-----------|
| Frontend | React 18 + Vite 5 |
| Styling | Tailwind CSS v3 |
| Routing | React Router DOM v7 |
| Backend | Node.js + Express 4 |
| Database | MongoDB + Mongoose |
| Authentication | Clerk (`@clerk/express`, `@clerk/clerk-react`) |
| Image Uploads | Cloudinary + Multer |
| Payments | Razorpay |
| HTTP Client | Axios |
| Notifications | React Toastify |
| Dev Server | Nodemon |

---

## 🗂️ Folder Structure

```
lms-full-stack/
│
├── client/                          # Student + educator frontend (React + Vite)
│   ├── src/
│   │   ├── assets/                  # Images, icons, static assets
│   │   ├── components/
│   │   │   ├── student/             # Navbar, Hero, CourseCard, SearchBar, Rating, ...
│   │   │   └── educator/            # Navbar, SideBar, Footer
│   │   ├── context/
│   │   │   └── AppContext.jsx       # Global state (auth, courses, enrollments, currency)
│   │   ├── pages/
│   │   │   ├── student/             # Home, CoursesList, CourseDetails, Player, MyEnrollments
│   │   │   └── educator/            # Dashboard, AddCourse, MyCourses, StudentsEnrolled
│   │   └── App.jsx                  # Root component with routes
│   └── .env                         # Client environment variables
│
├── server/                          # REST API (Node.js + Express)
│   ├── configs/
│   │   ├── mongodb.js               # MongoDB connection
│   │   ├── cloudinary.js            # Cloudinary configuration
│   │   └── multer.js                # File upload middleware config
│   ├── controllers/
│   │   ├── userController.js        # Purchase, Razorpay order + verification, progress, ratings
│   │   ├── educatorController.js    # Add course, dashboard, enrolled students
│   │   ├── courseController.js      # Public course listing/details
│   │   └── webhooks.js              # Clerk + Razorpay webhooks
│   ├── middlewares/
│   │   └── authMiddleware.js        # Educator-only route protection (Clerk)
│   ├── models/
│   │   ├── User.js                  # User schema
│   │   ├── Course.js                # Course schema
│   │   ├── Purchase.js              # Purchase/order schema
│   │   └── CourseProgress.js        # Per-user lecture completion
│   ├── routes/
│   │   ├── userRoutes.js            # /api/user/*
│   │   ├── educatorRoutes.js        # /api/educator/*
│   │   └── courseRoute.js           # /api/course/*
│   ├── server.js                    # Express app entry point
│   └── .env                         # Server environment variables
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster
- A [Cloudinary](https://cloudinary.com) account (free tier)
- A [Clerk](https://dashboard.clerk.com) application
- A [Razorpay](https://dashboard.razorpay.com) account (test mode)

### 1. Install dependencies

Run this in two separate terminals:

```bash
# Terminal 1 — Server
cd server && npm install

# Terminal 2 — Client
cd client && npm install
```

### 2. Configure environment variables

Fill in the `.env` files in `server/` and `client/` (see [Environment Variables](#-environment-variables) below).

### 3. Whitelist your IP on MongoDB Atlas

Go to **MongoDB Atlas → Network Access → Add IP Address** and add `0.0.0.0/0` for open access during development.

### 4. Set up Clerk webhook

In the Clerk Dashboard, add a webhook pointing to `<your-backend-url>/clerk` (subscribed to `user.created`, `user.updated`, `user.deleted`) so new sign-ups sync into MongoDB.

### 5. (Optional) Set up Razorpay webhook

In the Razorpay Dashboard, add a webhook pointing to `<your-backend-url>/razorpay` (subscribed to `payment.captured` and `payment.failed`) as a server-side safety net alongside the client-side payment verification.

---

## 🔐 Environment Variables

### `server/.env`

```env
PORT = 5000
CURRENCY = "INR"

# MongoDB Atlas
MONGODB_URI = "mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/lms?appName=Cluster0"

# Cloudinary — https://cloudinary.com
CLOUDINARY_NAME = "your_cloud_name"
CLOUDINARY_API_KEY = "your_api_key"
CLOUDINARY_SECRET_KEY = "your_api_secret"

# Clerk — https://dashboard.clerk.com
CLERK_WEBHOOK_SECRET = "your_clerk_webhook_secret"
CLERK_PUBLISHABLE_KEY = "pk_test_xxxxxxxxxxxx"
CLERK_SECRET_KEY = "sk_test_xxxxxxxxxxxx"

# Razorpay — https://dashboard.razorpay.com/app/keys
RAZORPAY_KEY_ID = "rzp_test_xxxxxxxxxxxx"
RAZORPAY_KEY_SECRET = "your_razorpay_secret"
RAZORPAY_WEBHOOK_SECRET = "your_razorpay_webhook_secret"
```

### `client/.env`

```env
VITE_CLERK_PUBLISHABLE_KEY = "pk_test_xxxxxxxxxxxx"
VITE_BACKEND_URL = "http://localhost:5000"
VITE_CURRENCY = "₹"
VITE_RAZORPAY_KEY_ID = "rzp_test_xxxxxxxxxxxx"
```

---

## ▶️ Running the App

Open **two terminals** and run each app separately:

```bash
# Terminal 1 — Server (port 5000)
cd server
npm run server

# Terminal 2 — Client (port 5173)
cd client
npm run dev
```

| App | URL |
|-----|-----|
| Client | http://localhost:5173 |
| Server API | http://localhost:5000 |

---

## 📡 API Endpoints

### User
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/user/data` | Get logged-in user data |
| POST | `/api/user/purchase` | Create a Razorpay order for a course |
| POST | `/api/user/verify-payment` | Verify Razorpay payment signature + complete enrollment |
| GET | `/api/user/enrolled-courses` | Get user's enrolled courses |
| POST | `/api/user/update-course-progress` | Mark a lecture as completed |
| POST | `/api/user/get-course-progress` | Get progress for a course |
| POST | `/api/user/add-rating` | Rate a purchased course |

### Educator
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/educator/update-role` | Promote current user to educator |
| POST | `/api/educator/add-course` | Add a new course (with thumbnail upload) |
| GET | `/api/educator/courses` | Get courses created by the educator |
| GET | `/api/educator/dashboard` | Get educator dashboard stats |
| GET | `/api/educator/enrolled-students` | Get students enrolled across educator's courses |

### Course
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/course/all` | Get all published courses |
| GET | `/api/course/:id` | Get a single course by ID |

### Webhooks
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/clerk` | Clerk user sync webhook |
| POST | `/razorpay` | Razorpay payment webhook |

---

## 📄 License

Distributed under the MIT License.
