import axios from "axios";

const api = axios.create({
  baseURL: "https://book-explorer-backend-arjg.onrender.com",
});

export default api;