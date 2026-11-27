const express = require("express");

const {
  getPosts,
  createPost
} = require("../controllers/postController");

const uploadImage = require("../middleware/uploadMiddleware");

const router = express.Router();

router.get("/", getPosts);

router.post(
  "/",
  uploadImage.single("image"),
  createPost
);

module.exports = router;