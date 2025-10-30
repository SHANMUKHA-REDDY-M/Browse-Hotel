// backend/controllers/adminController.js
import User from "../models/User.js";
import Hotel from "../models/Hotel.js";
import Booking from "../models/Booking.js";

export const getDashboardStats = async (req, res) => {
  try {
    const users = await User.countDocuments();
    const hotels = await Hotel.countDocuments();
    const bookings = await Booking.countDocuments();
    res.json({ users, hotels, bookings });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const manageUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
