import { dbPromise } from "./db.js";

export const User = {
  async create(user) {
    const db = await dbPromise;
    await db.run(
      `INSERT INTO users (username, email, password, role)
       VALUES (?, ?, ?, ?)`,
      [user.username, user.email, user.password, user.role]
    );
  },

  async findByEmail(email) {
    const db = await dbPromise;
    return await db.get(`SELECT * FROM users WHERE email = ?`, [email]);
  },

  async findById(id) {
    const db = await dbPromise;
    return await db.get(`SELECT * FROM users WHERE id = ?`, [id]);
  },

  async getAll() {
    const db = await dbPromise;
    return await db.all(`SELECT id, username, email, role FROM users`);
  },
};
