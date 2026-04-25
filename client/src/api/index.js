// src/api/index.js
import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000" });

// Memories APIs
export const fetchMemories = () => API.get("/memories");
export const createMemory = (newMemory) => API.post("/memories", newMemory);
export const likeMemory = (id) => API.patch(`/memories/${id}/like`);
export const deleteMemory = (id) => API.delete(`/memories/${id}`);