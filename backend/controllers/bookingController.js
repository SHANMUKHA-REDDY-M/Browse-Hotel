// backend/controllers/bookingController.js
import Booking from "../models/Booking.js";
import Hotel from "../models/Hotel.js";
import User from "../models/User.js";
import { sendEmail } from "../utils/emailService.js";

export const createBooking = async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();

    const user = await User.findById(req.body.userId);
    const hotel = await Hotel.findById(req.body.hotelId);

    await sendEmail(
      user.email,
      "Booking Confirmed",
      `Your booking at ${hotel.name} is confirmed.`
    );

    res.status(201).json({ message: "Booking created successfully", booking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getBookingsByUser = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.params.userId });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
