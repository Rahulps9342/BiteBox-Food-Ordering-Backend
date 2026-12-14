import express from "express";
import {
  addOrder,
  getOrdersByUser,
} from "../controllers/ordercontroller.js";

const router = express.Router();

router.post("/addOrder", addOrder);
router.post("/getOrders", getOrdersByUser);

export default router;