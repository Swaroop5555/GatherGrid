import axios from "axios";

// VITE_API_URL should contain the Railway backend origin, for example:
// https://gathergrid-backend-production.up.railway.app
const backendUrl = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
const apiBaseUrl = backendUrl.endsWith("/api")
    ? backendUrl
    : `${backendUrl}/api`;

const API = axios.create({
    baseURL: apiBaseUrl,
    headers: {
        "Content-Type": "application/json"
    }
});

// Automatically attach JWT token
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

export default API;
