import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

pool.on("connect", () => {
  console.log("✅ Neon PostgreSQL connected successfully");
});

pool.on("error", (error) => {
  console.error("❌ Neon PostgreSQL error:", error.message);
});

export default pool;