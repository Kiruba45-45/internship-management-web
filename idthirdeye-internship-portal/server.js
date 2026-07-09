/* =========================================================
   idThirdeye Technology Solutions
   Internship Management System - Backend Server
   Built with Node.js + Express.js
   Data storage: simple JSON files (data.json, contacts.json)
   ========================================================= */

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

// File paths for our "database" (simple JSON files)
const APPLICATIONS_FILE = path.join(__dirname, "data.json");
const CONTACTS_FILE = path.join(__dirname, "contacts.json");

// Hardcoded admin credentials (beginner-friendly simple login)
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin123";
const ADMIN_TOKEN = "idthirdeye-admin-secret-token"; // fixed token used after login

// ---------- Middleware ----------
app.use(express.json()); // parse JSON request bodies
app.use(express.static(path.join(__dirname, "public"))); // serve frontend files

// ---------- Helper functions to read/write JSON "database" files ----------
function readJSONFile(filePath) {
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw || "[]");
  } catch (err) {
    console.error("Error reading file:", filePath, err.message);
    return [];
  }
}

function writeJSONFile(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

// Simple middleware to protect admin-only routes
function requireAdmin(req, res, next) {
  const token = req.headers["authorization"];
  if (token === ADMIN_TOKEN) {
    next();
  } else {
    res.status(401).json({ success: false, message: "Unauthorized. Please log in as admin." });
  }
}

// ---------- STATIC DATA: Internships offered ----------
// (In a bigger project this could come from a database too,
//  but a hardcoded list is perfectly fine and beginner-friendly)
const internships = [
  {
    id: 1,
    title: "Web Development Internship",
    duration: "2 Months",
    mode: "Online / Offline",
    description: "Learn HTML, CSS, JavaScript, React and build real-world websites."
  },
  {
    id: 2,
    title: "Data Science Internship",
    duration: "3 Months",
    mode: "Online",
    description: "Hands-on training in Python, Pandas, and Machine Learning basics."
  },
  {
    id: 3,
    title: "Java Development Internship",
    duration: "2 Months",
    mode: "Offline",
    description: "Master Core Java, OOP concepts, and build backend applications."
  },
  {
    id: 4,
    title: "UI/UX Design Internship",
    duration: "1.5 Months",
    mode: "Online",
    description: "Learn design principles, Figma, and build stunning user interfaces."
  },
  {
    id: 5,
    title: "Digital Marketing Internship",
    duration: "1 Month",
    mode: "Online",
    description: "SEO, Social Media Marketing, and Google Ads fundamentals."
  }
];

// =========================================================
//                       API ROUTES
// =========================================================

// --- GET all internships (used by Internship page) ---
app.get("/api/internships", (req, res) => {
  res.json({ success: true, data: internships });
});

// --- POST apply for an internship ---
app.post("/api/apply", (req, res) => {
  const { name, email, course } = req.body;

  // Basic server-side validation (never trust the frontend alone!)
  if (!name || !email || !course) {
    return res.status(400).json({ success: false, message: "Name, email and course are required." });
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, message: "Please provide a valid email address." });
  }

  const applications = readJSONFile(APPLICATIONS_FILE);

  const newApplication = {
    id: Date.now().toString(),
    name: name.trim(),
    email: email.trim(),
    course: course.trim(),
    date: new Date().toISOString().split("T")[0]
  };

  applications.push(newApplication);
  writeJSONFile(APPLICATIONS_FILE, applications);

  res.json({ success: true, message: "Application submitted successfully!", data: newApplication });
});

// --- GET all applications (Admin only) ---
app.get("/api/applications", requireAdmin, (req, res) => {
  const applications = readJSONFile(APPLICATIONS_FILE);
  res.json({ success: true, data: applications });
});

// --- DELETE an application by id (Admin only) ---
app.delete("/api/applications/:id", requireAdmin, (req, res) => {
  const { id } = req.params;
  let applications = readJSONFile(APPLICATIONS_FILE);

  const existing = applications.find((app) => app.id === id);
  if (!existing) {
    return res.status(404).json({ success: false, message: "Application not found." });
  }

  applications = applications.filter((app) => app.id !== id);
  writeJSONFile(APPLICATIONS_FILE, applications);

  res.json({ success: true, message: "Application deleted successfully." });
});

// --- POST contact form ---
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: "All fields are required." });
  }

  const contacts = readJSONFile(CONTACTS_FILE);
  const newContact = {
    id: Date.now().toString(),
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
    date: new Date().toISOString().split("T")[0]
  };
  contacts.push(newContact);
  writeJSONFile(CONTACTS_FILE, contacts);

  res.json({ success: true, message: "Your message has been sent successfully!" });
});

// --- POST admin login ---
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    res.json({ success: true, message: "Login successful!", token: ADMIN_TOKEN });
  } else {
    res.status(401).json({ success: false, message: "Invalid username or password." });
  }
});

// ---------- Fallback: send index.html for unknown routes (optional, keeps things simple) ----------
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "public", "index.html"));
});

// ---------- Start server ----------
app.listen(PORT, () => {
  console.log("=================================================");
  console.log(" idThirdeye Internship Management System");
  console.log(` Server is running at: http://localhost:${PORT}`);
  console.log("=================================================");
});
