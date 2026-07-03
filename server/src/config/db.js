import mongoose from "mongoose";

const stores = new Map();

export async function connectDb(uri) {
  if (!uri) {
    console.warn("MONGO_URI not configured. Using in-memory fallback store.");
    return { mode: "memory" };
  }

  try {
    await mongoose.connect(uri);
    console.log("MongoDB connected");
    return { mode: "mongo" };
  } catch (error) {
    console.warn(`MongoDB unavailable. Using in-memory fallback store. ${error.message}`);
    return { mode: "memory" };
  }
}

export function memoryCollection(name) {
  if (!stores.has(name)) stores.set(name, []);
  return stores.get(name);
}

export function makeId() {
  return new mongoose.Types.ObjectId().toString();
}
