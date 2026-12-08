const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const User = require("../models/userModel");

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "1d" });
};
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        msg: "All fields are required",
      });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        msg: "User already exits",
      });
    }
    const hashedpassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedpassword,
    });
    const token = generateToken(user._id);
    return res.status(201).json({
      success: true,
      token,
      msg: "User created successfully",
      data: {
        id:user._id,
        name:user.name,
        email:user.email
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: "Internal server error"
    });
  }
};
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        msg: "All fields are required",
      });
    }
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({
        success: false,
        msg: "Invalid email or password",
      });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        msg: "Invalid email or password",
      });
    }
    const token = generateToken(user._id);
    return res.status(200).json({
      success: true,
      token,
      msg: "User login successfully",
      data:  {
        id:user._id,
        name:user.name,
        email:user.email
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: "Internal server error"
    });
  }
};
module.exports = {
  register,
  login,
};
