import { dbPromise } from "./db.js";

export const Hotel = {
  async create(hotel) {
    const db = await dbPromise;
    await db.run(
      `INSERT INTO hotels (name, location, description, price_per_night, owner_id)
       VALUES (?, ?, ?, ?, ?)`,
      [
        hotel.name,
        hotel.location,
        hotel.description,
        hotel.price_per_night,
        hotel.owner_id,
      ]
    );
  },

  async getAll() {
    const db = await dbPromise;
    return await db.all(`SELECT * FROM hotels`);
  },

  async getById(id) {
    const db = await dbPromise;
    return await db.get(`SELECT * FROM hotels WHERE id = ?`, [id]);
  },
};
