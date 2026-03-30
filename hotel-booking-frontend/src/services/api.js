import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Attach JWT token automatically
API.interceptors.request.use(
  (req) => {
    const token = localStorage.getItem("token");
    if (token) {
      req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
  },
  (error) => Promise.reject(error)
);

// ✅ Handle global errors (optional but useful)
API.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API ERROR:", error.response || error.message);
    return Promise.reject(error);
  }
);


// 🔐 AUTH APIs (MATCH YOUR BACKEND)
export const signupUser = (data) => API.post("/auth/signup", data);

export const loginUser = (data) => API.post("/auth/login", data);


// 🏨 ROOM APIs (for later use)
export const getAllRooms = () => API.get("/rooms");


// 🛎️ BOOKING APIs (for later)
export const createBooking = (data) => API.post("/bookings", data);


export default API;