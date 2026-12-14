import express from "express";

import {
  addToCart,
  getCart
} from "../controllers/cartcontroller.js";

const router = express.Router();

router.post("/addToCart", addToCart);
router.post("/getCart", getCart);

export default router;