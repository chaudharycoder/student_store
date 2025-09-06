
import User from "../models/User.js";


export async function requireRole(roles = []) {
  return async (req, res, next) => {
    if (!roles.length) return next();
    try {
      const user = await User.findById(req.user.id);
      if (!user || !roles.includes(user.role))
        return res.status(403).json({ error: "Forbidden" });
      next();
    } catch (e) {
      next(e);
    }
  };
}
