// backend/routes/swapRoutes.js
const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
  createSwap,
  getSwaps,
  updateSwapStatus,
  getMySwaps,
  getReceivedSwaps,
  deleteSwap,
} = require("../controllers/swapController");

// 🧠 Most specific routes FIRST
router.post("/", protect, createSwap);
router.get("/me", protect, getMySwaps);
router.get("/received", protect, getReceivedSwaps);
router.put("/:id/status", protect, updateSwapStatus);
router.get("/", protect, getSwaps);
router.delete("/:id", protect, deleteSwap); // ✅ should be after specific routes

module.exports = router;
