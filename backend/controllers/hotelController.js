// backend/controllers/hotelController.js
import Hotel from "../models/Hotel.js";
import Room from "../models/Room.js";

export const getAllHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find().populate("rooms");
    res.json(hotels);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getHotelById = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id).populate("rooms");
    if (!hotel) return res.status(404).json({ error: "Hotel not found" });
    res.json(hotel);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const addHotel = async (req, res) => {
  try {
    const hotel = new Hotel(req.body);
    await hotel.save();
    res.status(201).json({ message: "Hotel added successfully", hotel });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
