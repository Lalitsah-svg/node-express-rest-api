const {
  getAllPosts,
  createPost
} = require("../models/postModel");

const {
  uploadImage
} = require("../utils/supabaseStorage");

// GET POSTS WITH SEARCH + PAGINATION
const getPosts = async (req, res) => {
  try {
    let {
      page = 1,
      limit = 5,
      search = ""
    } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    if (isNaN(page) || page < 1) {
      return res.status(400).json({
        success: false,
        message: "Page must be a positive number"
      });
    }

    if (isNaN(limit) || limit < 1 || limit > 50) {
      return res.status(400).json({
        success: false,
        message: "Limit must be between 1 and 50"
      });
    }

    const result = await getAllPosts(
      page,
      limit,
      search.trim()
    );

    res.status(200).json({
      success: true,
      data: result.posts,
      pagination: {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: result.totalPages
      }
    });

  } catch (error) {
    console.error("Get posts error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch posts"
    });
  }
};

// CREATE POST WITH OPTIONAL IMAGE
const createPostController = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const {
      title,
      content,
      authorId
    } = req.body || {};

    if (!title || !content || !authorId) {
      return res.status(400).json({
        success: false,
        message: "Title, content and authorId are required"
      });
    }

    let imageUrl = null;

    if (req.file) {
      console.log("Uploading image to Supabase...");

      imageUrl = await uploadImage(req.file);

      console.log("Image uploaded:", imageUrl);
    }

    const post = await createPost(
      title.trim(),
      content.trim(),
      authorId,
      imageUrl
    );

    res.status(201).json({
      success: true,
      message: "Post created successfully",
      data: post
    });

  } catch (error) {
    console.error("CREATE POST ERROR:", error);
    console.error("ERROR MESSAGE:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to create post"
    });
  }
};

module.exports = {
  getPosts,
  createPost: createPostController
};