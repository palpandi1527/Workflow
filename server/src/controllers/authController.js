import { getUserById, loginUser, registerUser } from "../services/authService.js";

export async function register(req, res, next) {
  try {
    res.status(201).json(await registerUser(req.body));
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    res.json(await loginUser(req.body));
  } catch (error) {
    next(error);
  }
}

export async function me(req, res, next) {
  try {
    res.json({ user: await getUserById(req.user._id) });
  } catch (error) {
    next(error);
  }
}
