const pool = require("../db");

// GET POSTS WITH SEARCH + PAGINATION
const getAllPosts = async (page = 1, limit = 5, search = "") => {
  const offset = (page - 1) * limit;

  const searchValue = `%${search}%`;

  const countResult = await pool.query(
    `
    SELECT COUNT(*) AS total
    FROM posts
    WHERE title ILIKE $1
       OR content ILIKE $1
    `,
    [searchValue]
  );

  const total = Number(countResult.rows[0].total);

  const result = await pool.query(
    `
    SELECT
      posts.id,
      posts.title,
      posts.content,
      posts.author_id,
      users.name AS author_name,
      posts.image_url,
      posts.created_at,
      posts.updated_at
    FROM posts
    LEFT JOIN users ON posts.author_id = users.id
    WHERE posts.title ILIKE $1
       OR posts.content ILIKE $1
    ORDER BY posts.id DESC
    LIMIT $2
    OFFSET $3
    `,
    [searchValue, limit, offset]
  );

  return {
    posts: result.rows,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit)
  };
};

// CREATE POST
const createPost = async (title, content, authorId, imageUrl = null) => {
  const result = await pool.query(
    `
    INSERT INTO posts (title, content, author_id, image_url)
    VALUES ($1, $2, $3, $4)
    RETURNING *
    `,
    [title, content, authorId, imageUrl]
  );

  return result.rows[0];
};

module.exports = {
  getAllPosts,
  createPost
};