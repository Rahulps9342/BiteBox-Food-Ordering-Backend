
import mongoose from "mongoose";
import Order from "../models/ordermodel.js";
import Food from "../models/foodmodel.js";
import User from "../models/usermodel.js";

export const addOrder = async (req, res) => {
  try {
    const { userId, fullName, address, food } = req.body;

    if (!userId || !fullName || !address || !Array.isArray(food) || food.length === 0) {
      return res.status(400).json({
        message: "Please enter all details",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid User ID",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    let subtotal = 0;
    let orderProducts = [];

    for (let item of food) {
      if (!mongoose.Types.ObjectId.isValid(item.foodId)) {
        return res.status(400).json({
          message: "Invalid Food ID",
        });
      }

      const foodItem = await Food.findById(item.foodId);

      if (!foodItem) {
        return res.status(404).json({
          message: "Food not found",
        });
      }

      if (!Number.isInteger(item.quantity) || item.quantity < 1) {
        return res.status(400).json({
          message: "Invalid quantity",
        });
      }

      const price = foodItem.price;
      const foodTotal = price * item.quantity;

      subtotal += foodTotal;

      orderProducts.push({
        foodId: foodItem._id,
        foodName: foodItem.foodname,
        quantity: item.quantity,
        price: price,
      });
    }

    const deliveryCharge = 10;
    const totalPrice = subtotal + deliveryCharge;

    const orderCount = await Order.countDocuments();
    const orderNumber = `#${String(orderCount + 1).padStart(3, "0")}`;

    const order = new Order({
      userId,
      orderNumber,
      fullName,
      address,
      products: orderProducts,
      subtotal,
      deliveryCharge,
      totalPrice,
    });

    await order.save();

    return res.status(201).json({
      message: "Order placed successfully",
      data: order,
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};


export const getOrdersByUser = async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({
        message: "User ID is required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid User ID",
      });
    }

    const orders = await Order.find({ userId }).sort({ createdAt: -1 });

    const orderList = orders.map((order) => ({
      orderId: order._id,
      orderNumber: order.orderNumber,
      customerName: order.fullName,
      address: order.address,
      orderDate: order.createdAt,
      food: order.products.map((item) => ({
        foodName: item.foodName,
        quantity: item.quantity,
      })),
      totalPrice: order.totalPrice,
    }));

    return res.status(200).json({
      message: "Orders fetched successfully",
      totalOrders: orderList.length,
      data: orderList,
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
