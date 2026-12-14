
import express from "express";

import {
  addCategory,
  getCategories,
  deleteCategory
} from "../controllers/categorycontroller.js";

const router = express.Router();

router.post("/addCategory", addCategory);

router.get("/getCategories", getCategories);

router.delete("/deleteCategory/:id", deleteCategory);

export default router;
