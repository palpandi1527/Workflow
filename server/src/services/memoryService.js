import mongoose from "mongoose";
import { makeId, memoryCollection } from "../config/db.js";

export function usingMemory() {
  return mongoose.connection.readyState !== 1;
}

export function nowDoc(doc) {
  const date = new Date();
  return { ...doc, createdAt: date, updatedAt: date };
}

export function insertMemory(collection, doc) {
  const row = nowDoc({ _id: makeId(), ...doc });
  memoryCollection(collection).push(row);
  return row;
}

export function findMemory(collection, predicate = () => true) {
  return memoryCollection(collection).filter(predicate);
}

export function findOneMemory(collection, predicate = () => true) {
  return memoryCollection(collection).find(predicate) || null;
}

export function updateMemory(collection, id, patch) {
  const rows = memoryCollection(collection);
  const index = rows.findIndex((row) => row._id.toString() === id.toString());
  if (index === -1) return null;
  rows[index] = { ...rows[index], ...patch, updatedAt: new Date() };
  return rows[index];
}

export function deleteMemory(collection, id) {
  const rows = memoryCollection(collection);
  const index = rows.findIndex((row) => row._id.toString() === id.toString());
  if (index === -1) return false;
  rows.splice(index, 1);
  return true;
}
