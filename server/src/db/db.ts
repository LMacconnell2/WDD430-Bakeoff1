import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

export const db = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function connectDB() {
  try {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL is undefined. Check your .env file.");
    }

    // simple connectivity check
    await db.query("SELECT 1");

    console.log("Database connected successfully");
  } catch (error) {
    console.error("Database connection failed:", error);
    throw error;
  }
}

process.on("SIGTERM", async () => {
  await db.end();
  console.log("Database pool closed");
});