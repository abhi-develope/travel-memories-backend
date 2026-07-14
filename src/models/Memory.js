const mongoose = require("mongoose");

const memorySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "A memory needs a title"],
      trim: true,
      maxlength: [80, "Title should be under 80 characters"],
    },
    caption: {
      type: String,
      trim: true,
      maxlength: [500, "Caption should be under 500 characters"],
      default: "",
    },
    location: {
      type: String,
      trim: true,
      default: "",
    },
    date: {
      type: Date,
      default: Date.now,
    },
    // "us" = a memory from a trip you shared together
    // "her" = a memory from her current/solo travels she's uploading
    category: {
      type: String,
      enum: ["us", "her"],
      default: "her",
    },
    imageUrl: {
      type: String,
      required: true,
    },
    imagePublicId: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

memorySchema.index({ date: -1 });

module.exports = mongoose.model("Memory", memorySchema);
