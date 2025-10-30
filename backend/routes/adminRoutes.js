import express from "express";
import {
  getAllUsers,
  getAllTransactions,
  blockUser,
} from "../controllers/adminController.js";

const router = express.Router();

router.get("/users", getAllUsers);
router.get("/transactions", getAllTransactions);
router.put("/users/block/:id", blockUser);

export default router;
