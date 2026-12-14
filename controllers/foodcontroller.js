import Food from "../models/foodmodel.js";
import mongoose from "mongoose";

export const addFood = async (req, res) => {
  try {
    const foodname = req.body.foodname;
    const description = req.body.description;
    const price = req.body.price;
    const categoryId = req.body.categoryId;
    const image = req.file ? req.file.filename : "";

    if (
      !foodname ||
      !description ||
      price === undefined ||
      price === "" ||
      !image ||
      !categoryId
    ) {
      return res.status(400).json({
        message:
          "Please fill all fields, select a category and upload an image",
        status: 400,
        data: [],
      });
    }

    const newFood = new Food({
      foodname,
      description,
      price,
      image,
      categoryId,
    });

    await newFood.save();

    return res.status(200).json({
      message: "Food added successfully",
      status: 200,
      data: [],
    });
  } catch (error) {
    return res.status(400).json({
      message: "Food adding failed",
      status: 400,
      data: [],
      error: error.message,
    });
  }
};

export const deleteFood = async (req, res) => {
  try {
    const id = req.params.id;

    const food = await Food.findByIdAndDelete(id);

    if (!food) {
      return res.status(400).json({
        message: "Food not found",
        status: 400,
        data: [],
      });
    }

    return res.status(200).json({
      message: "Food deleted successfully",
      status: 200,
      data: [],
    });
  } catch (error) {
    return res.status(400).json({
      message: "Food delete failed",
      status: 400,
      data: [],
      error: error.message,
    });
  }
};

export const searchFood = async (req, res) => {
  try {
    const { foodname, foodId, categoryId } = req.body;

    let match = {
      status: 1,
    };

    if (foodId) {
      if (!mongoose.Types.ObjectId.isValid(foodId)) {
        return res.status(400).json({
          message: "Invalid food ID",
          status: 400,
          data: [],
        });
      }

      match._id = new mongoose.Types.ObjectId(foodId);
    }

    if (categoryId) {
      if (!mongoose.Types.ObjectId.isValid(categoryId)) {
        return res.status(400).json({
          message: "Invalid category ID",
          status: 400,
          data: [],
        });
      }

      match.categoryId = new mongoose.Types.ObjectId(categoryId);
    }

    if (foodname) {
      match.foodname = {
        $regex: foodname.trim(),
        $options: "i",
      };
    }

    const foods = await Food.aggregate([
      {
        $match: match,
      },
      {
        $lookup: {
          from: "categories",
          localField: "categoryId",
          foreignField: "_id",
          as: "categoryDetails",
        },
      },
      {
        $unwind: {
          path: "$categoryDetails",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          foodname: 1,
          description: 1,
          price: 1,
          image: 1,
          categoryId: 1,
          categoryname: "$categoryDetails.categoryname",
          status: 1,
        },
      },
    ]);

    return res.status(200).json({
      message: foods.length
        ? "Food fetched successfully"
        : "No food items found",
      status: 200,
      data: [],
    });
  } catch (error) {
    return res.status(400).json({
      message: "Food search failed",
      status: 400,
      data: [],
      error: error.message,
    });
  }
};
