// isAdmin.js
module.exports = (req, res, next) => {
  // Make sure authMiddleware ran first
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  // Check if the user is admin
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied: Admins only" });
  }

  next(); // user is admin, allow route
};
