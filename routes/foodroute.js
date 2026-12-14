import express from "express";
import { upload } from "../middleware/upload.js";

import {
  addFood,
  deleteFood,
  searchFood
} from "../controllers/foodcontroller.js";

const router = express.Router();

router.post("/addFood", upload.single("image"), addFood);

router.delete("/deleteFood/:id", deleteFood);

router.post("/searchFood", searchFood);

export default router;