const pool = require("../db");
const bcrypt = require("bcryptjs");

// Create user
async function createUser(fullName, email, password) {
  const hashedPassword = await bcrypt.hash(password, 12);
  const result = await pool.query(
    "INSERT INTO users (full_name, email, password) VALUES ($1, $2, $3) RETURNING id, full_name, email",
    [fullName, email, hashedPassword]
  );
  return result.rows[0];
}

// Find user by email
async function findUserByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email=$1", [email]);
  return result.rows[0];
}

module.exports = { createUser, findUserByEmail };
