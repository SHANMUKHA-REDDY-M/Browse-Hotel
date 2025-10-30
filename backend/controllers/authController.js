// backend/controllers/authController.js
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import fs from "fs";
import path from "path";
import xml2js from "xml2js";

const configPath = path.resolve("backend/config/siteconfig.xml");
const parser = new xml2js.Parser();

let jwtSecret = "default_secret";
fs.readFile(configPath, (err, data) => {
  if (!err) {
    parser.parseString(data, (err, result) => {
      if (!err) jwtSecret = result.siteconfig.security[0].jwtSecret[0];
    });
  }
});

// register user (customer or owner)
export const register = async (req, res) => {
  const { username, email, password, role } = req.body;
  try {
    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ username, email, password: hashed, role });
    await user.save();
    res.status(201).json({ message: "User registered successfully", user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// login
export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "User not found" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ error: "Invalid password" });

    const token = jwt.sign({ id: user._id, role: user.role }, jwtSecret, { expiresIn: "2h" });
    res.status(200).json({ message: "Login successful", token, user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
