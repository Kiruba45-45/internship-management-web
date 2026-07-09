# idThirdeye Technology Solutions — Internship Management System

A complete, beginner-friendly full-stack Internship Management Portal.

**Frontend:** HTML, CSS, JavaScript (plain, no frameworks)
**Backend:** Node.js + Express.js
**Database:** Simple JSON files (`data.json` for applications, `contacts.json` for messages)

---

## 📁 Folder Structure

```
idthirdeye-internship-portal/
│
├── server.js               → Main backend server (Express + all APIs)
├── package.json             → Project dependencies
├── data.json                 → Stores internship applications (auto-created/updated)
├── contacts.json              → Stores contact form messages (auto-created/updated)
│
└── public/                   → All frontend files (served by Express)
    ├── index.html             → Home page
    ├── about.html               → About page
    ├── services.html              → Services page
    ├── internship.html              → Internship listing + apply form
    ├── contact.html                    → Contact form
    ├── admin.html                       → Admin login + dashboard
    │
    ├── css/
    │   └── style.css            → All styling (dark blue + orange theme)
    │
    └── js/
        ├── main.js               → Shared code (navbar toggle, toast notifications)
        ├── home.js                 → Animated counters on Home page
        ├── internship.js             → Fetch internships + apply form logic
        ├── contact.js                  → Contact form logic
        └── admin.js                     → Login, dashboard, delete logic
```

---

## ▶️ How To Run This Project (Step by Step)

### Step 1 — Install Node.js
Make sure [Node.js](https://nodejs.org) (version 16 or higher) is installed on your computer.
Check by running:
```
node -v
npm -v
```

### Step 2 — Open the project folder
Extract the ZIP file, then open a terminal inside the `idthirdeye-internship-portal` folder.

### Step 3 — Install backend dependencies
```
npm install
```
This will download Express.js into a `node_modules` folder.

### Step 4 — Start the server
```
node server.js
```
or
```
npm start
```

You should see:
```
=================================================
 idThirdeye Internship Management System
 Server is running at: http://localhost:5000
=================================================
```

### Step 5 — Open the website
Open your browser and visit:
```
http://localhost:5000
```

That's it! The frontend and backend both run from the **same server and same port** — no CORS setup needed, and no separate frontend server required.

---

## 🔑 Admin Login (Demo Credentials)

Go to `http://localhost:5000/admin.html`

```
Username: admin
Password: admin123
```

After logging in you can view all internship applications and delete any of them.

> ⚠️ These credentials are hardcoded inside `server.js` for learning purposes.
> For a real production project, you should hash passwords and use a real database + environment variables.

---

## 🔌 API Endpoints (Backend)

| Method | Endpoint                  | Description                              | Auth Required |
|--------|----------------------------|-------------------------------------------|----------------|
| GET    | `/api/internships`          | Get list of all internships               | No             |
| POST   | `/api/apply`                  | Submit a new internship application       | No             |
| GET    | `/api/applications`             | Get all submitted applications (admin)  | Yes            |
| DELETE | `/api/applications/:id`           | Delete an application by ID            | Yes            |
| POST   | `/api/contact`                      | Submit a contact form message        | No             |
| POST   | `/api/login`                          | Admin login                        | No             |

Admin-protected routes require this header:
```
Authorization: idthirdeye-admin-secret-token
```
(The frontend handles this automatically once you log in through `admin.html`.)

---

## 📝 Sample Data (data.json)

```json
[
  {
    "id": "1719830000000",
    "name": "Aarav Sharma",
    "email": "aarav.sharma@example.com",
    "course": "Web Development",
    "date": "2026-06-20"
  },
  {
    "id": "1719830050000",
    "name": "Priya Verma",
    "email": "priya.verma@example.com",
    "course": "Data Science",
    "date": "2026-06-22"
  }
]
```

New applications submitted through the website are automatically appended to this same file.

---

## 🎨 Design

- Theme: Dark Blue (`#0a1836`) + Orange (`#ff7b25`)
- Fully responsive (mobile, tablet, desktop)
- Hover effects on cards, buttons, and table rows
- Smooth CSS animations (floating hero blobs, animated counters, fade-ins)
- Toast notifications for success/error feedback
- Client-side + server-side form validation

---

## 🛠️ How Everything Connects (Beginner Explanation)

1. **Express serves static files** — When you open `http://localhost:5000`, Express looks inside the `public/` folder and sends `index.html`, along with its CSS and JS files, to your browser.
2. **Frontend JavaScript uses `fetch()`** — Pages like `internship.html` and `contact.html` call `fetch("/api/...")` to talk to the backend without reloading the page.
3. **Backend reads/writes JSON files** — Instead of a complex database, `server.js` simply reads and writes to `data.json` and `contacts.json` using Node's built-in `fs` module. This is the simplest possible working "database" for a beginner project.
4. **Admin login returns a token** — After a successful login, the backend sends back a fixed token string. The frontend saves this in `localStorage` and includes it in the `Authorization` header on every admin request. The backend checks this token before allowing access to view or delete applications.

---

## 🚀 Possible Next Steps (If You Want To Extend This)

- Replace JSON file storage with MongoDB (using Mongoose) for a real database.
- Add password hashing (bcrypt) and proper JWT-based authentication.
- Add pagination/search/filter on the admin applications table.
- Add email notifications when a new application is submitted.
- Deploy to a free host like Render, Railway, or Vercel (backend) + any static host.

Enjoy building on top of this project! 🎉
