import express from "express";
import { getAllHotels, getHotelById, addHotel } from "../controllers/hotelController.js";

const router = express.Router();

// Public
router.get("/", getAllHotels);
router.get("/:id", getHotelById);

// Owner only
router.post("/", addHotel);

export default router;
