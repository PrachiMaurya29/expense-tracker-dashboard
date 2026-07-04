// middleware/authMiddleware.js
// This middleware protects private routes.
// It checks whether a valid JWT token was sent with the request.

const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  // Tokens are sent in the header like: "Authorization: Bearer <token>"
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not authorized, no token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    // Verify token using our secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the user id to the request so controllers can use it
    req.userId = decoded.id;

    next(); // move on to the actual route
  } catch (error) {
    return res.status(401).json({ message: "Not authorized, invalid token" });
  }
};

module.exports = protect;
