import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const API = axios.create({
  // baseURL: "http://localhost:4000/api",
  // baseURL: "https://hms-backend-0foo.onrender.com/api",
  baseURL: API_URL,
  withCredentials: true,
});