const {
  getAllPosts,
  createPost
} = require("../models/postModel");

// GET POSTS WITH SEARCH + PAGINATION
const getPosts = async (req, res) => {
  try {
    let { page = 1, limit = 5, search = "" } = req.query;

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

    const result = await getAllPosts(page, limit, search.trim());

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

// CREATE POST
const createPostController = async (req, res) => {
  try {
    const { title, content, authorId } = req.body;

    if (!title || !content || !authorId) {
      return res.status(400).json({
        success: false,
        message: "Title, content and authorId are required"
      });
    }

    const post = await createPost(
      title.trim(),
      content.trim(),
      authorId
    );

    res.status(201).json({
      success: true,
      message: "Post created successfully",
      data: post
    });
  } catch (error) {
    console.error("Create post error:", error.message);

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