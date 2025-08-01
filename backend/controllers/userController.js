const asyncHandler = require("express-async-handler");
const User = require("../models/userModel");
const generateToken = require("../utils/generateToken");
const sendTokenAsCookie = require("../utils/sendTokenAsCookie");

// @desc    Register new user
// @route   POST /api/users/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, skill } = req.body;

  if (!name || !email || !password || !skill) {
    res.status(400);
    throw new Error("Please fill all fields");
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }

  const user = await User.create({ name, email, password, skill });

  if (user) {
    const token = generateToken(user._id);
    res.cookie("jwt", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      skill: user.skill,
    });
  } else {
    res.status(400);
    throw new Error("Invalid user data");
  }
});

// @desc    Login user
// @route   POST /api/users/login
// @access  Public
const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    sendTokenAsCookie(res, user);
  } else {
    res.status(400);
    throw new Error("Invalid credentials");
  }
});

// @desc    Get current user
// @route   GET /api/users/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select("-password");
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  res.status(200).json(user);
});

// @desc    Get all users (excluding current user)
// @route   GET /api/users
// @access  Private
const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({ _id: { $ne: req.user._id } }).select("_id name email skill");
  res.status(200).json(users);
});

// @desc    Get users by skill
// @route   GET /api/users/skill/:skill
// @access  Private
const getUsersBySkill = asyncHandler(async (req, res) => {
  const skill = req.params.skill;
  const users = await User.find({
    skill: { $regex: new RegExp(skill, "i") },
    _id: { $ne: req.user._id },
  }).select("_id name email skill");

  res.status(200).json(users);
});

// @desc    Get all unique skills
// @route   GET /api/users/skills
// @access  Private
const getAllSkills = asyncHandler(async (req, res) => {
  console.log("🎯 /api/users/skills called by:", req.user?.email);
  const skills = await User.distinct("skill");
  res.status(200).json(skills);
});

module.exports = {
  registerUser,
  authUser,
  getMe,
  getAllUsers,
  getUsersBySkill,
  getAllSkills,
};
