import User from "../models/usermodel.js";
import bcrypt from "bcryptjs";

export const registerUser = async (req, res) => {
  try {
    const fullname = req.body.fullname;
    const email = req.body.email;
    const password = req.body.password;

    if (!fullname || !email || !password) {
      return res.status(400).json({
        message: "Please fill all fields",
        status: 400,
        data: [],
      });
    }

    const userExists = await User.findOne({ email: email });

    if (userExists) {
      return res.status(400).json({
        message: "Email already exists",
        status: 400,
        data: [],
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      fullname: fullname,
      email: email,
      password: hashPassword,
    });

    await newUser.save();

    res.status(200).json({
      message: "User registered successfully",
      status: 200,
      data: [],
    });
  } catch (error) {
    res.status(400).json({
      message: "Register error",
      status: 400,
      data: [],
      error: error.message,
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const email = req.body.email;
    const password = req.body.password;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please enter email and password",
        status: 400,
        data: [],
      });
    }

    const user = await User.findOne({ email: email });

    if (!user) {
      return res.status(400).json({
        message: "User not found",
        status: 409,
        data: [],
      });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(400).json({
        message: "Wrong password",
        status: 400,
        data: [],
      });
    }

    res.status(200).json({
      message: "Login successful",
      status: 200,
      data: [],
    });
  } catch (error) {
    res.status(400).json({
      message: "Login error",
      status: 400,
      data: [],
      error: error.message,
    });
  }
};
