import express from "express";
import { getOrdersByUser } from "../controllers/getuserorderscontroller.js";

const router = express.Router();
router.post("/getOrders", getOrdersByUser);

export default router;