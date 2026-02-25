import axios from "axios";

const api = axios.create({
  baseURL: "https://hrms-backend-f5nw.onrender.com/api/",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;