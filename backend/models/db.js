import sqlite3 from "sqlite3";
import { open } from "sqlite";

// Initialize and export DB connection
export const dbPromise = open({
  filename: "./backend/db/smart_hotel.db",
  driver: sqlite3.Database,
});
