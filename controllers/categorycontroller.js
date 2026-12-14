
import Category from "../models/categorymodel.js";

export const addCategory = async (req, res) => {
  try {
    const { categoryname } = req.body;

    if (!categoryname) {
      return res.status(400).json({
        message: "Category name is required",
        status: 400,
        data: []
      });
    }

    const existingCategory = await Category.findOne({
      categoryname: categoryname
    });

    if (existingCategory) {
      return res.status(400).json({
        message: "Category already exists",
        status: 400,
        data: []
      });
    }

    const newCategory = new Category({
      categoryname
    });

    await newCategory.save();

    return res.status(200).json({
      message: "Category added successfully",
      status: 200,
      data: []
    });

  } catch (error) {
    return res.status(400).json({
      message: "Category adding failed",
      status: 400,
      data: [],
      error: error.message
    });
  }
};

export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find();

    return res.status(200).json({
      message: "Categories fetched successfully",
      status: 200,
      data: []
    });

  } catch (error) {
    return res.status(400).json({
      message: "Category fetching failed",
      status: 400,
      data: [],
      error: error.message
    });
  }
};


export const deleteCategory = async (req, res) => {
  try {
    const id = req.params.id;

    const category = await Category.findByIdAndDelete(id);

    if (!category) {
      return res.status(400).json({
        message: "Category not found",
        status: 400,
        data: []
      });
    }

    return res.status(200).json({
      message: "Category deleted successfully",
      status: 200,
      data: []
    });

  } catch (error) {
    return res.status(400).json({
      message: "Category delete failed",
      status: 400,
      data: [],
      error: error.message
    });
  }
};
