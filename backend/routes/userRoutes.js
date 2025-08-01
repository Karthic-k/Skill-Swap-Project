// backend/routes/userRoutes.js
const express = require("express");
const router = express.Router();
const {
  registerUser,
  authUser,
  getMe,
  getAllUsers,
  getUsersBySkill,
  getAllSkills,
} = require("../controllers/userController");
const protect = require("../middleware/authMiddleware");

router.post("/register", registerUser);
router.post("/login", authUser);
router.get("/me", protect, getMe);
router.get("/", protect, getAllUsers);
router.get("/skill/:skill", protect, getUsersBySkill);
router.get("/skills", protect, getAllSkills); // ✅ <- This is critical

module.exports = router;
