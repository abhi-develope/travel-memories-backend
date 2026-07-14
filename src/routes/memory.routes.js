const express = require("express");
const {
  getMemories,
  getMemoryById,
  createMemory,
  deleteMemory,
} = require("../controllers/memory.controller");
const upload = require("../middleware/multer.middleware");
const verifyAccessCode = require("../middleware/verifyAccessCode");

const router = express.Router();

router.get("/", getMemories);
router.get("/:id", getMemoryById);
router.post("/", verifyAccessCode, upload.single("image"), createMemory);
router.delete("/:id", verifyAccessCode, deleteMemory);

module.exports = router;
