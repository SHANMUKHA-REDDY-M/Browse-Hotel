// backend/server.js
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import sqlite3 from "sqlite3";
import { open } from "sqlite";

// route imports
import authRoutes from "./routes/authRoutes.js";
import hotelRoutes from "./routes/hotelRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// --- middlewares ---
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// --- database connection ---
let db;
(async () => {
  db = await open({
    filename: path.join(__dirname, "db", "smart_hotel.db"),
    driver: sqlite3.Database,
  });
  console.log("✅ Connected to SQLite Database");
})();

// --- attach DB to req object ---
app.use((req, res, next) => {
  req.db = db;
  next();
});

// --- routes ---
app.use("/api/auth", authRoutes);
app.use("/api/hotels", hotelRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/admin", adminRoutes);

// --- static frontend serve ---
app.use(express.static(path.join(__dirname, "../pages")));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../pages/index.html"));
});

// --- error handling ---
app.use((err, req, res, next) => {
  console.error("❌ Server Error:", err.stack);
  res.status(500).json({ error: "Internal Server Error" });
});

// --- start server ---
app.listen(PORT, () => {
  console.log(`🚀 Browse Hotel server running on http://localhost:${PORT}`);
});
