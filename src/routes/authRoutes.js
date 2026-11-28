const express = require("express");

const {
  signup,
  login,
  getProfile
} = require("../controllers/authController");

const {
  authenticateToken,
  requireRole
} = require("../middleware/authMiddleware");

const router = express.Router();

// SIGNUP
router.post("/signup", signup);

// LOGIN
router.post("/login", login);

// PROFILE - LOGIN REQUIRED
router.get(
  "/profile",
  authenticateToken,
  getProfile
);

// ADMIN-ONLY TEST ROUTE
router.get(
  "/admin",
  authenticateToken,
  requireRole("admin"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Welcome Admin",
      user: req.user
    });
  }
);

module.exports = router;