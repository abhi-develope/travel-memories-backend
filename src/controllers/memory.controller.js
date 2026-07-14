const Memory = require("../models/Memory");
const cloudinary = require("../config/cloudinary");
const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");
const asyncHandler = require("../utils/asyncHandler");

// GET /api/memories?category=us|her
const getMemories = asyncHandler(async (req, res) => {
  const { category } = req.query;
  const filter = {};
  if (category && ["us", "her"].includes(category)) {
    filter.category = category;
  }

  const memories = await Memory.find(filter).sort({ date: -1, createdAt: -1 });
  res.status(200).json(new ApiResponse(200, memories, "Memories fetched"));
});

// GET /api/memories/:id
const getMemoryById = asyncHandler(async (req, res) => {
  const memory = await Memory.findById(req.params.id);
  if (!memory) {
    throw new ApiError(404, "Memory not found");
  }
  res.status(200).json(new ApiResponse(200, memory, "Memory fetched"));
});

// POST /api/memories  (multipart/form-data, field name: "image")
const createMemory = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, "An image is required");
  }

  const { title, caption, location, date, category } = req.body;
  if (!title || !title.trim()) {
    // Clean up the already-uploaded Cloudinary asset since we're rejecting the request
    await cloudinary.uploader.destroy(req.file.filename).catch(() => {});
    throw new ApiError(400, "Title is required");
  }

  const memory = await Memory.create({
    title: title.trim(),
    caption: caption?.trim() || "",
    location: location?.trim() || "",
    date: date || Date.now(),
    category: category === "us" ? "us" : "her",
    imageUrl: req.file.path,
    imagePublicId: req.file.filename,
  });

  res.status(201).json(new ApiResponse(201, memory, "Memory created 🎉"));
});

// DELETE /api/memories/:id
const deleteMemory = asyncHandler(async (req, res) => {
  const memory = await Memory.findById(req.params.id);
  if (!memory) {
    throw new ApiError(404, "Memory not found");
  }

  await cloudinary.uploader.destroy(memory.imagePublicId).catch((err) => {
    console.warn("Cloudinary cleanup failed:", err.message);
  });
  await memory.deleteOne();

  res.status(200).json(new ApiResponse(200, { id: req.params.id }, "Memory deleted"));
});

module.exports = { getMemories, getMemoryById, createMemory, deleteMemory };
