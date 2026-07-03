import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { AppError } from "../utils/errors.js";
import { signToken } from "../utils/jwt.js";
import { findOneMemory, insertMemory, updateMemory, usingMemory } from "./memoryService.js";

function publicUser(user) {
  if (!user) return null;
  const raw = user.toObject ? user.toObject() : user;
  const { password, ...safe } = raw;
  return safe;
}

export async function registerUser({ name, email, password }) {
  const normalizedEmail = email.toLowerCase();
  const existing = usingMemory()
    ? findOneMemory("users", (user) => user.email === normalizedEmail)
    : await User.findOne({ email: normalizedEmail });
  if (existing) throw new AppError("Email is already registered", 409, "EMAIL_EXISTS");

  const hashed = await bcrypt.hash(password, 12);
  const user = usingMemory()
    ? insertMemory("users", { name, email: normalizedEmail, password: hashed, role: "operator" })
    : await User.create({ name, email: normalizedEmail, password: hashed });

  return { token: signToken(user), user: publicUser(user) };
}

export async function loginUser({ email, password }) {
  const normalizedEmail = email.toLowerCase();
  const user = usingMemory()
    ? findOneMemory("users", (item) => item.email === normalizedEmail)
    : await User.findOne({ email: normalizedEmail }).select("+password");
  if (!user) throw new AppError("Invalid email or password", 401, "INVALID_CREDENTIALS");

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) throw new AppError("Invalid email or password", 401, "INVALID_CREDENTIALS");

  const lastLoginAt = new Date();
  const saved = usingMemory() ? updateMemory("users", user._id, { lastLoginAt }) : await User.findByIdAndUpdate(user._id, { lastLoginAt }, { new: true });
  return { token: signToken(saved || user), user: publicUser(saved || user) };
}

export async function getUserById(id) {
  const user = usingMemory() ? findOneMemory("users", (item) => item._id.toString() === id.toString()) : await User.findById(id);
  return publicUser(user);
}
