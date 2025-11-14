// server/middleware/auth.js
const jwt = require("jsonwebtoken");

// This middleware protects routes.
// It expects header: Authorization: Bearer <token>
module.exports = function (req, res, next) {
  const authHeader = req.header("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  const token = authHeader.replace("Bearer ", "").trim();

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Support both structures:
    // 1) jwt.sign({ user: { id: user._id } }, ...)
    // 2) jwt.sign({ id: user._id }, ...)
    if (decoded.user) {
      req.user = decoded.user;
    } else {
      req.user = decoded;
    }

    if (!req.user || !req.user.id) {
      return res
        .status(401)
        .json({ message: "Invalid token payload (no user id)" });
    }

    next();
  } catch (err) {
    console.error("Auth middleware error:", err.message);
    return res.status(401).json({ message: "Token is not valid" });
  }
};
