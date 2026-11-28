const jwt = require("jsonwebtoken");

const JWT_SECRET =
  process.env.JWT_SECRET || "development_secret_change_me";

// VERIFY JWT TOKEN
const authenticateToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Access token is required"
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, JWT_SECRET);

    req.user = decoded;

    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });
  }
};


// CHECK USER ROLE
const requireRole = (role) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required"
      });
    }

    if (req.user.role !== role) {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin role required"
      });
    }

    next();
  };
};


module.exports = {
  authenticateToken,
  requireRole
};