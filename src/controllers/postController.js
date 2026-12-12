
const {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
} = require("../models/postModel");

const {
  uploadImage
} = require("../utils/supabaseStorage");

// VALIDATE POST ID
const getValidId = (value) => {
  if (!/^[1-9]\d*$/.test(String(value))) {
    return null;
  }

  const id = Number(value);
  return Number.isSafeInteger(id) ? id : null;
};

// CHECK POST OWNERSHIP
const canManagePost = (post, user) => {
  return user.role === "admin" ||
    Number(post.author_id) === Number(user.id);
};

// GET ALL POSTS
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
        message: "Invalid search query"
      });
    }

    const result = await getAllPosts(
      Number(rawPage),
      Number(rawLimit),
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

// GET SINGLE POST
const getSinglePost = async (req, res) => {
  try {
    const id = getValidId(req.params.id);

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Invalid post ID"
      });
    }

    const post = await getPostById(id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: post
    });
  } catch (error) {
    console.error("Get single post error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch post"
    });
  }
};

// CREATE POST
const createPostController = async (req, res) => {
  try {
    const { title, content } = req.body || {};

    if (
      typeof title !== "string" ||
      typeof content !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Title and content are required"
      });
    }

    const cleanTitle = title.trim();
    const cleanContent = content.trim();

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

    const authorId = Number(req.user.id);

    if (!Number.isSafeInteger(authorId) || authorId < 1) {
      return res.status(401).json({
        success: false,
        message: "Invalid authenticated user"
      });
    }

    let imageUrl = null;

    if (req.file) {
      imageUrl = await uploadImage(req.file);
    }

    const post = await createPost(
      cleanTitle,
      cleanContent,
      authorId,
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

// UPDATE POST
const updatePostController = async (req, res) => {
  try {
    const id = getValidId(req.params.id);

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Invalid post ID"
      });
    }

    const { title, content } = req.body || {};

    if (
      typeof title !== "string" ||
      typeof content !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Title and content are required"
      });
    }

    const cleanTitle = title.trim();
    const cleanContent = content.trim();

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

    const existingPost = await getPostById(id);

    if (!existingPost) {
      return res.status(404).json({
        success: false,
        message: "Post not found"
      });
    }

    if (!canManagePost(existingPost, req.user)) {
      return res.status(403).json({
        success: false,
        message: "You cannot update this post"
      });
    }

    const updatedPost = await updatePost(
      id,
      cleanTitle,
      cleanContent
    );

    return res.status(200).json({
      success: true,
      message: "Post updated successfully",
      data: updatedPost
    });
  } catch (error) {
    console.error("Update post error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update post"
    });
  }
};

// DELETE POST
const deletePostController = async (req, res) => {
  try {
    const id = getValidId(req.params.id);

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Invalid post ID"
      });
    }

    const existingPost = await getPostById(id);

    if (!existingPost) {
      return res.status(404).json({
        success: false,
        message: "Post not found"
      });
    }

    if (!canManagePost(existingPost, req.user)) {
      return res.status(403).json({
        success: false,
        message: "You cannot delete this post"
      });
    }

    await deletePost(id);

    return res.status(200).json({
      success: true,
      message: "Post deleted successfully"
    });
  } catch (error) {
    console.error("Delete post error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to delete post"
    });
  }
};

module.exports = {
  getPosts,
  getSinglePost,
  createPost: createPostController,
  updatePost: updatePostController,
  deletePost: deletePostController
};
