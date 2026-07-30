const User = require("../models/User");
const jwt = require("jsonwebtoken");
// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};
// ================= REGISTER USER =================
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    // Check all fields
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }
     // Check existing user
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });}
    // Create user
    console.log("Before User.create()");
    const user = await User.create({ name,
      email,
      password,
    });
     console.log("After User.create()");
     // Response
    res.status(201).json({
      success: true,
      message: "Registration Successful",
      token: generateToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    // ===== ERROR LOGGING =====
    console.log("==================================");
    console.log("REGISTER ERROR");
    console.log(error);
    console.log(error.message);
    console.log(error.stack);
    console.log("==================================");
    res.status(500).json({
      success: false,
      message: error.message,
    });}};
    // ================= LOGIN USER =================
    const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid Email or Password",
      });
    }
    // Check password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Email or Password",
      });}
      res.status(200).json({
      success: true,
      message: "Login Successful",
      token: generateToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
   } catch (error) {
     console.log("==================================");
    console.log("LOGIN ERROR");
    console.log(error);
    console.log(error.message);
    console.log(error.stack);
    console.log("==================================");
     res.status(500).json({
      success: false,
      message: error.message,
    });}};
    // ================= GET PROFILE =================
    const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.log("==================================");
    console.log("PROFILE ERROR");
    console.log(error);
    console.log(error.message);
    console.log(error.stack);
    console.log("==================================");
     res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
module.exports = {
  registerUser,
  loginUser,
  getProfile,
};