import mongoose from "mongoose";

const foodSchema = new mongoose.Schema(
  {
    foodname: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    image: {
      type: String,
      required: true
    },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true
    },
    status: {
      type: Number,
      default: 1
    }
  },
  { timestamps: true }
);

const Food = mongoose.model("Food", foodSchema);

export default Food;