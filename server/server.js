import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import pool from "./db.js";
import { signup } from "./signup.js";
import { forgotPassword } from "./forgotPassword.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

app.get("/api/test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.json({
      success: true,
      message: "Brand Surge backend connected to Neon successfully.",
      databaseTime: result.rows[0].now,
    });
  } catch (error) {
    console.error("Database error:", error);

    res.status(500).json({
      success: false,
      message: "Database connection failed.",
    });
  }
});

app.post("/api/auth/signup", signup);

app.post("/api/auth/forgot-password", forgotPassword);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Brand Surge server running on port ${PORT}`);
});