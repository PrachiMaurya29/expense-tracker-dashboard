# 💰 Expense Tracker Dashboard (MERN Stack)

A simple, beginner-friendly full-stack Expense Tracker built with **MongoDB, Express.js, React.js (Vite), and Node.js**.

This project was built to be easy to read and understand — no Redux, no TypeScript, no Docker, no advanced architecture. Just plain, well-commented code.

---

## 📁 Project Structure

```
expense-tracker/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js      # Register / Login logic
│   │   ├── expenseController.js   # Expense CRUD logic
│   │   ├── incomeController.js    # Income CRUD logic
│   │   └── dashboardController.js # Dashboard summary logic
│   ├── middleware/
│   │   └── authMiddleware.js      # JWT route protection
│   ├── models/
│   │   ├── User.js
│   │   ├── Expense.js
│   │   └── Income.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── expenseRoutes.js
│   │   ├── incomeRoutes.js
│   │   └── dashboardRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/    # Sidebar, Navbar, Forms, Charts, Table, Layout
    │   ├── pages/         # Login, Register, Dashboard, Income, Expenses, Transactions
    │   ├── services/      # Axios API calls
    │   ├── context/       # AuthContext (global login state)
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## ✨ Features

- **Authentication**: Register, Login, Logout, JWT tokens, bcrypt password hashing
- **Dashboard**: Total Income, Total Expense, Current Balance, Transaction Count
- **Expense Management**: Add / Edit / Delete, with category, date, and notes
- **Income Management**: Add / Edit / Delete
- **Transaction History**: Combined table with search, type filter, category filter, sorted latest first
- **Charts (Chart.js)**:
  - Pie Chart → Expenses by Category
  - Bar Chart → Monthly Expenses
  - Line Chart → Income vs Expense over time
- **Validation**: Both frontend (instant feedback) and backend (data safety)
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Plain CSS** — no Tailwind, no UI libraries

---

## 🛠️ Tech Stack

| Layer      | Technology                          |
|------------|--------------------------------------|
| Frontend   | React.js (Vite), plain CSS, Chart.js |
| Backend    | Node.js, Express.js                  |
| Database   | MongoDB with Mongoose                |
| Auth       | JWT + bcrypt.js                      |

---

## ⚙️ Prerequisites

Before you start, install these on your computer:

1. **Node.js** (v18 or higher) — [https://nodejs.org](https://nodejs.org)
2. **MongoDB** — either:
   - Install **MongoDB Community Server** locally ([https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)), OR
   - Create a free cluster on **MongoDB Atlas** ([https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas))

Check your Node installation:
```bash
node -v
npm -v
```

---

## 🗄️ MongoDB Setup

### Option A: Local MongoDB
1. Install MongoDB Community Server and start the MongoDB service.
2. Your connection string will look like:
   ```
   mongodb://127.0.0.1:27017/expense-tracker
   ```
   (MongoDB will automatically create the `expense-tracker` database the first time data is saved.)

### Option B: MongoDB Atlas (cloud, still free)
1. Create a free cluster at MongoDB Atlas.
2. Click **Connect** → **Drivers** and copy the connection string.
3. It will look like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/expense-tracker
   ```
4. Replace `<username>` and `<password>` with your database user credentials.
5. Make sure to whitelist your IP address (or allow access from anywhere `0.0.0.0/0` for local testing).

---

## 🔑 Environment Variables

Inside the `backend/` folder, create a file named `.env` (copy from `.env.example`):

```
MONGO_URI=mongodb://127.0.0.1:27017/expense-tracker
JWT_SECRET=this_is_a_super_secret_key_change_it
PORT=5000
```

- `MONGO_URI` — your MongoDB connection string (local or Atlas)
- `JWT_SECRET` — any long random string used to sign login tokens
- `PORT` — the port the backend server will run on

⚠️ **Never commit your real `.env` file to GitHub.**

---

## 🚀 How to Run the Backend

```bash
cd backend
npm install
npm run dev
```

- `npm install` installs Express, Mongoose, bcrypt, JWT, etc.
- `npm run dev` starts the server with **nodemon** (auto-restarts on file changes)
- You should see:
  ```
  ✅ MongoDB connected successfully
  🚀 Server running on http://localhost:5000
  ```

If you don't have nodemon and prefer a normal start:
```bash
npm start
```

---

## 💻 How to Run the Frontend

Open a **new terminal window** (keep the backend running in the first one):

```bash
cd frontend
npm install
npm run dev
```

- This starts the Vite dev server, usually at:
  ```
  http://localhost:3000
  ```
- Open that URL in your browser.

---

## 🧭 Using the App

1. Go to `http://localhost:3000/register` and create an account.
2. You'll be automatically logged in and redirected to the Dashboard.
3. Use the sidebar to navigate:
   - **Dashboard** — see totals and charts
   - **Income** — add/edit/delete income entries
   - **Expenses** — add/edit/delete expenses with categories
   - **Transactions** — combined searchable/filterable history
   - **Logout** — clears your session

---

## 🔌 Backend API Reference

### Auth
| Method | Endpoint             | Description         |
|--------|-----------------------|----------------------|
| POST   | `/api/auth/register`  | Register new user   |
| POST   | `/api/auth/login`     | Login existing user |

### Income (all require `Authorization: Bearer <token>` header)
| Method | Endpoint           | Description        |
|--------|----------------------|---------------------|
| GET    | `/api/income`        | Get all incomes    |
| POST   | `/api/income`         | Add new income     |
| PUT    | `/api/income/:id`     | Update an income    |
| DELETE | `/api/income/:id`     | Delete an income    |

### Expenses (all require auth header)
| Method | Endpoint            | Description          |
|--------|-----------------------|------------------------|
| GET    | `/api/expenses`       | Get all expenses      |
| POST   | `/api/expenses`        | Add new expense       |
| PUT    | `/api/expenses/:id`    | Update an expense      |
| DELETE | `/api/expenses/:id`    | Delete an expense      |

### Dashboard (requires auth header)
| Method | Endpoint                  | Description                       |
|--------|-----------------------------|------------------------------------|
| GET    | `/api/dashboard/summary`    | Totals + chart data for dashboard |

---

## 🐛 Common Errors & Fixes

| Problem | Likely Cause | Fix |
|---|---|---|
| `MongoDB connection failed` | MongoDB isn't running, or wrong `MONGO_URI` | Start MongoDB locally, or double-check your Atlas connection string/password |
| `Not authorized, no token provided` | Frontend request missing JWT | Make sure you're logged in — the token is saved in `localStorage` automatically after login |
| CORS error in browser console | Backend not allowing frontend origin | Confirm `app.use(cors())` is in `server.js` and backend is running on port 5000 |
| `Port 5000 already in use` | Another process is using that port | Change `PORT` in `.env`, or stop the other process |
| Charts not showing | No data yet | Add at least one Income and one Expense entry, then revisit Dashboard |
| `npm install` fails | Outdated Node.js version | Update Node.js to v18+ |
| Login works but page stays blank | Backend not running | Make sure `npm run dev` is running inside `backend/` |

---

## 📦 Package Summary

**Backend dependencies**: express, mongoose, bcryptjs, jsonwebtoken, cors, dotenv, nodemon (dev)

**Frontend dependencies**: react, react-dom, react-router-dom, axios, chart.js, react-chartjs-2, vite (dev)

---

## 📝 Notes for Beginners

- Every file in this project has comments explaining what it does.
- The backend follows the **MVC pattern**: Models (schema) → Controllers (logic) → Routes (URLs).
- The frontend keeps things simple with **React Context** instead of Redux for login state.
- Passwords are never stored in plain text — they're hashed using `bcryptjs`.
- JWT tokens are stored in `localStorage` and attached automatically to every API request via an Axios interceptor.

Happy coding! 🚀
