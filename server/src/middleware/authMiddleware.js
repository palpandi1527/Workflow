import { getUserById } from "../services/authService.js";
import { AppError } from "../utils/errors.js";
import { verifyToken } from "../utils/jwt.js";

export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : "";
    if (!token) throw new AppError("Authentication required", 401, "AUTH_REQUIRED");
    const payload = verifyToken(token);
    const user = await getUserById(payload.sub);
    if (!user) throw new AppError("Session user no longer exists", 401, "AUTH_REQUIRED");
    req.user = user;
    next();
  } catch (error) {
    next(error.statusCode ? error : new AppError("Invalid or expired token", 401, "INVALID_TOKEN"));
  }
}

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user?.role)) return next(new AppError("Forbidden", 403, "FORBIDDEN"));
    next();
  };
}
