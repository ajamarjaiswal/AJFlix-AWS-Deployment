
import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import pool from "./config/db.js";
import authRoutes from "./routes/auth.js";

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:3000"
  ]
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "AJFlix Backend is running!",
    environment: process.env.NODE_ENV
  });
});

app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");

    res.json({
      success: true,
      message: "MySQL connected successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

app.use("/api/auth", authRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API not found"
  });
});

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    const connection = await pool.getConnection();
    console.log("MySQL connected successfully!");
    connection.release();

    app.listen(PORT, () => {
      console.log(`AJFlix running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Database error:", error.message);
    process.exit(1);
  }
}

startServer();
