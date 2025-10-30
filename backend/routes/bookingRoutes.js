import express from "express";
import { createBooking, getBookingsByUser, getAllBookings } from "../controllers/bookingController.js";

const router = express.Router();

// Customer routes
router.post("/", createBooking);
router.get("/user/:id", getBookingsByUser);

// Admin route
router.get("/", getAllBookings);

export default router;
