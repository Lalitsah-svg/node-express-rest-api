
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
    const rawPage = req.query.page ?? "1";
    const rawLimit = req.query.limit ?? "5";
    const search = req.query.search ?? "";

    if (
      typeof rawPage !== "string" ||
      !/^\d+$/.test(rawPage) ||
      !Number.isSafeInteger(Number(rawPage)) ||
      Number(rawPage) < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Page must be a positive number"
      });
    }

    if (
      typeof rawLimit !== "string" ||
      !/^\d+$/.test(rawLimit) ||
      !Number.isSafeInteger(Number(rawLimit)) ||
      Number(rawLimit) < 1 ||
      Number(rawLimit) > 50
    ) {
      return res.status(400).json({
        success: false,
        message: "Limit must be between 1 and 50"
      });
    }

    if (typeof search !== "string" || search.length > 200) {
      return res.status(400).json({
        success: false,
        message: "Search must be a valid string of at most 200 characters"
      });
    }

    const page = Number(rawPage);
    const limit = Number(rawLimit);

    const result = await getAllPosts(
      page,
      limit,
      search.trim()
    );

    return res.status(200).json({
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

    return res.status(500).json({
      success: false,
      message: "Failed to fetch posts"
    });
  }
};

// CREATE POST WITH OPTIONAL IMAGE
const createPostController = async (req, res) => {
  try {
    const {
      title,
      content,
      authorId
    } = req.body || {};

    if (
      typeof title !== "string" ||
      typeof content !== "string" ||
      authorId === undefined ||
      authorId === null ||
      String(authorId).trim() === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "Title, content and authorId are required"
      });
    }

    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    const numericAuthorId = Number(authorId);

    if (!cleanTitle || cleanTitle.length > 150) {
      return res.status(400).json({
        success: false,
        message: "Title must contain 1 to 150 characters"
      });
    }

    if (!cleanContent || cleanContent.length > 10000) {
      return res.status(400).json({
        success: false,
        message: "Content must contain 1 to 10000 characters"
      });
    }

    if (
      !Number.isSafeInteger(numericAuthorId) ||
      numericAuthorId < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "authorId must be a positive integer"
      });
    }

    let imageUrl = null;

    if (req.file) {
      imageUrl = await uploadImage(req.file);
    }

    const post = await createPost(
      cleanTitle,
      cleanContent,
      numericAuthorId,
      imageUrl
    );

    return res.status(201).json({
      success: true,
      message: "Post created successfully",
      data: post
    });
  } catch (error) {
    console.error("Create post error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to create post"
    });
  }
};

module.exports = {
  getPosts,
  createPost: createPostController
};
