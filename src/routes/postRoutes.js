
const express = require("express");

const {
  getPosts,
  getSinglePost,
  createPost,
  updatePost,
  deletePost
} = require("../controllers/postController");

const uploadImage = require("../middleware/uploadMiddleware");

const {
  authenticateToken
} = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.get("/", getPosts);
router.get("/:id", getSinglePost);

// Protected routes
router.post(
  "/",
  authenticateToken,
  uploadImage.single("image"),
  createPost
);

router.put(
  "/:id",
  authenticateToken,
  updatePost
);

router.delete(
  "/:id",
  authenticateToken,
  deletePost
);

module.exports = router;
