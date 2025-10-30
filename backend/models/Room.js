import { dbPromise } from "./db.js";

export const Booking = {
  async create(booking) {
    const db = await dbPromise;
    await db.run(
      `INSERT INTO bookings (user_id, hotel_id, room_id, check_in, check_out, status, total_amount)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        booking.user_id,
        booking.hotel_id,
        booking.room_id,
        booking.check_in,
        booking.check_out,
        booking.status,
        booking.total_amount,
      ]
    );
  },

  async getByUser(userId) {
    const db = await dbPromise;
    return await db.all(
      `SELECT * FROM bookings WHERE user_id = ? ORDER BY id DESC`,
      [userId]
    );
  },

  async getAll() {
    const db = await dbPromise;
    return await db.all(`SELECT * FROM bookings`);
  },
};
