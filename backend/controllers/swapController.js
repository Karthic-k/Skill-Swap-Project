// backend/controllers/swapController.js
const asyncHandler = require("express-async-handler");
const Swap = require("../models/swapModel");

// CREATE SWAP
const createSwap = asyncHandler(async (req, res) => {
  const { recipientId, requesterSkill, recipientSkill } = req.body;

  if (!req.user || !req.user._id) {
    res.status(401);
    throw new Error("Not authenticated");
  }

  if (!recipientId || !requesterSkill || !recipientSkill) {
    res.status(400);
    throw new Error("All fields are required");
  }

  const swap = await Swap.create({
    requesterId: req.user._id,
    recipientId,
    requesterSkill,
    recipientSkill,
  });

  res.status(201).json(swap);
});

// GET ALL SWAPS
const getSwaps = asyncHandler(async (req, res) => {
  const swaps = await Swap.find({
    $or: [{ requesterId: req.user._id }, { recipientId: req.user._id }],
  });
  res.status(200).json(swaps);
});

// GET MY SWAPS (created by me)
const getMySwaps = asyncHandler(async (req, res) => {
  try {
    const swaps = await Swap.find({ requesterId: req.user._id })
      .populate("recipientId", "name email skill")
      .sort({ createdAt: -1 });

    res.status(200).json(swaps);
  } catch (error) {
    console.error("❌ getMySwaps error:", error);
    res.status(500).json({ message: "Server error while fetching your swaps" });
  }
});

// GET SWAPS RECEIVED BY ME
const getReceivedSwaps = asyncHandler(async (req, res) => {
  const receivedSwaps = await Swap.find({ recipientId: req.user._id })
    .populate("requesterId", "name email skill")
    .sort({ createdAt: -1 });

  res.status(200).json(receivedSwaps);
});

// UPDATE SWAP STATUS (Accept/Reject)
const updateSwapStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const swap = await Swap.findById(id);
  if (!swap) {
    res.status(404);
    throw new Error("Swap not found");
  }

  if (swap.recipientId.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized to update this swap");
  }

  swap.status = status;
  await swap.save();
  res.status(200).json(swap);
});

// DELETE SWAP (Only by requester & only if pending)
const deleteSwap = asyncHandler(async (req, res) => {
  const swap = await Swap.findById(req.params.id);

  if (!swap) {
    res.status(404);
    throw new Error("Swap not found");
  }

  if (
    swap.requesterId.toString() !== req.user._id.toString() ||
    swap.status !== "pending"
  ) {
    res.status(403);
    throw new Error("Only pending swaps by requester can be deleted");
  }

  await swap.deleteOne();
  res.status(200).json({ message: "Swap request cancelled" });
});

module.exports = {
  createSwap,
  getSwaps,
  getMySwaps,
  getReceivedSwaps,
  updateSwapStatus,
  deleteSwap,
};
