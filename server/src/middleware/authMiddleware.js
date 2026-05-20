/**
 * authMiddleware.js
 * -----------------
 * Lightweight request authentication.
 * Reads the `x-user-id` header set by the client after login.
 * Attaches the matching user object to `req.user`.
 *
 * Upgrade path: Replace header-based check with JWT verification
 * when moving to production.
 */

const { users } = require("../data/seed");

const authMiddleware = (req, res, next) => {
  const userId = req.headers["x-user-id"];

  if (!userId) {
    return res.status(401).json({ error: "Unauthorized: no user id provided" });
  }

  const user = users.find((u) => u.id === userId);
  if (!user) {
    return res.status(401).json({ error: "Unauthorized: user not found" });
  }

  req.user = user;
  next();
};

module.exports = authMiddleware;
