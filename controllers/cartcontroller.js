
import Cart from "../models/cartmodel.js";
import Food from "../models/foodmodel.js";
import mongoose from "mongoose";

export const addToCart = async (req, res) => {
  try {
    const { userId, foodId, quantity } = req.body;

    if (!userId || !foodId) {
      return res.status(400).json({
        message: "User ID and Food ID are required",
        status: 400,
        data: []
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(userId) ||
      !mongoose.Types.ObjectId.isValid(foodId)
    ) {
      return res.status(400).json({
        message: "Invalid User ID or Food ID",
        status: 400,
        data: []
      });
    }

    const food = await Food.findById(foodId);

    if (!food || food.status !== 1) {
      return res.status(400).json({
        message: "Food not found",
        status: 400,
        data: []
      });
    }

    let foodQuantity = quantity === undefined ? 1 : Number(quantity);

    if (!Number.isInteger(foodQuantity) || foodQuantity < 1) {
      return res.status(400).json({
        message: "Invalid quantity",
        status: 400,
        data: []
      });
    }

    const existingCart = await Cart.findOne({
      userId: userId,
      foodId: foodId
    });

    if (existingCart) {
      existingCart.quantity =
        existingCart.quantity + foodQuantity;

      await existingCart.save();

    } else {
      const newCart = new Cart({
        userId: userId,
        foodId: foodId,
        quantity: foodQuantity
      });

      await newCart.save();
    }

    const cartItems = await Cart.find({ userId: userId });

    return res.status(200).json({
      message: "Food added to cart successfully",
      status: 200,
      data: []
    });

  } catch (error) {
    return res.status(400).json({
      message: "Failed to add food to cart",
      status: 400,
      data: [],
      error: error.message
    });
  }
};
export const getCart = async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({
        message: "user id is required",
        status: 400,
        data: []
      });
    }

    const cartItems = await Cart.find({ userId })
      .populate("foodId", "foodname description image price");

    return res.status(200).json({
      message: "Cart listed successfully",
      status: 200,
      data: []
    });

  } catch (error) {
    return res.status(400).json({
      message: "Failed to get cart list",
      status: 400,
      data: [],
      error: error.message
    });
  }
};

