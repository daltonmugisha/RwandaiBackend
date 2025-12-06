// server/db.js
const { Pool } = require("pg");
require("dotenv").config({ path: "../.env" }); // Load env variables

// ---------------- POOL CONFIG ----------------
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
  max: 20,              // max connections in pool
  idleTimeoutMillis: 30000, // close idle clients after 30s
  connectionTimeoutMillis: 2000, // return an error after 2s if connection fails
});

// ---------------- CONNECTION EVENTS ----------------
pool.on("connect", () => {
  console.log("✅ Connected to PostgreSQL");
});

pool.on("error", (err) => {
  console.error("❌ PostgreSQL pool error:", err);
});

// ---------------- EXPORT ----------------
module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
};
