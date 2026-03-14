const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { db } = require("./db/db");

dotenv.config();

const app = express();

/* ======================
   MIDDLEWARE
====================== */

// Allow frontend (React) to access backend
app.use(
  cors({
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"], // Allow frontend origins
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
  })
);

// Parse JSON bodies
app.use(express.json());

/* ======================
   DATABASE CONNECTION
====================== */
db();

/* ======================
   TEST ROUTE
====================== */

app.get("/", (req, res) => {
  res.status(200).send("Backend is running 🚀");
});

/* ======================
   API ROUTES
====================== */
const transactionRoutes = require("./routes/transactions");
const authRoutes = require("./routes/auth");

// Mount routes with /api/v1 prefix
app.use("/api/v1", transactionRoutes);
app.use("/api/v1", authRoutes);

// Also mount routes at /api for proxy compatibility
app.use("/api", transactionRoutes);
app.use("/api", authRoutes);

/* ======================
   HEALTH CHECK ENDPOINTS
====================== */
app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok", message: "Backend is running 🚀" });
});

app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok", message: "Backend is running 🚀" });
});

app.get("/api/v1/health", (req, res) => {
    res.status(200).json({ status: "ok", message: "Backend is running 🚀" });
});

/* ======================
   GLOBAL ERROR HANDLER
====================== */
app.use((err, req, res, next) => {
  console.error("Global Error:", err);
  res.status(500).json({ message: "Server Error: " + err.message });
});

/* ======================
   SERVER
====================== */

const PORT = process.env.PORT || 5001;

// app.listen(PORT, () => {
//   console.log(`✅ Server running on port ${PORT}`);
// }); // Commented for Vercel serverless
