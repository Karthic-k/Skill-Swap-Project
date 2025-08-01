const asyncHandler = require("express-async-handler");
const Session = require("../models/sessionModel");
const Swap = require("../models/swapModel");

// @desc    Create a live session for a swap
// @route   POST /api/sessions
// @access  Private
const createSession = asyncHandler(async (req, res) => {
  const { swapId, dateTime, meetingLink } = req.body;

  if (!swapId || !dateTime) {
    res.status(400);
    throw new Error("Swap ID and date/time are required");
  }

  const swap = await Swap.findById(swapId);
  if (!swap) {
    res.status(404);
    throw new Error("Swap not found");
  }

  // Allow only requester or recipient to schedule a session
  if (
    swap.requesterId.toString() !== req.user._id.toString() &&
    swap.recipientId.toString() !== req.user._id.toString()
  ) {
    res.status(403);
    throw new Error("Not authorized to schedule a session for this swap");
  }

  const session = await Session.create({
    swapId,
    scheduledBy: req.user._id,
    dateTime,
    meetingLink,
  });

  res.status(201).json(session);
});

// @desc    Get all sessions related to the current user
// @route   GET /api/sessions/mine
// @access  Private
const getMySessions = asyncHandler(async (req, res) => {
  const sessions = await Session.find({
    scheduledBy: req.user._id,
  })
    .populate("swapId")
    .sort({ dateTime: 1 });

  res.status(200).json(sessions);
});

module.exports = {
  createSession,
  getMySessions,
};
