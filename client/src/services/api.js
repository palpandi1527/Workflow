import axios from "axios";
import { API_URL } from "../lib/constants";
import { useAuthStore } from "../store/authStore";

export const api = axios.create({
  baseURL: API_URL,
  timeout: 20000
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function apiErrorMessage(error) {
  return error?.response?.data?.message || error?.message || "Something went wrong";
}
