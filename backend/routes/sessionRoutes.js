const express = require("express");
const router = express.Router();
const { createSession, getMySessions } = require("../controllers/sessionController");
const protect = require("../middleware/authMiddleware");

router.post("/", protect, createSession);
router.get("/mine", protect, getMySessions);

module.exports = router;
