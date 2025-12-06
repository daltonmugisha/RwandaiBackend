// server/index.js
const express = require("express");
const cors = require("cors");
const morgan = require("morgan"); // optional, for logging HTTP requests
require("dotenv").config({ path: "../.env" }); // load env variables

const authRoutes = require("./routes/auth");

const app = express();

// ---------------- MIDDLEWARE ----------------
app.use(cors()); // enable cross-origin requests
app.use(express.json()); // parse JSON bodies
app.use(express.urlencoded({ extended: true })); // parse URL-encoded bodies
app.use(morgan("dev")); // log requests (for debugging)

// ---------------- ROUTES ----------------
app.use("/api/auth", authRoutes);

// Health check route
app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "🚀 API is running!",
    timestamp: new Date().toISOString(),
  });
});

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("GLOBAL ERROR:", err);
  res.status(500).json({ error: "Internal Server Error" });
});

// ---------------- START SERVER ----------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
