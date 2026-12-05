import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { getStoredToken, clearStoredToken } from "../utils/token";

const baseURL = import.meta.env.VITE_API_URL;
if (!baseURL) {
    // Defensive check: fail fast in dev/staging rather than silently defaulting to 127.0.0.1
    console.warn("VITE_API_URL is not set. Defaulting to http://127.0.0.1:8000");
}

const api = axios.create({
    baseURL: baseURL || "http://127.0.0.1:8000",
    timeout: 10000, // 10-second request timeout
});

// Callback registry so React's AuthContext can register an eviction listener
let unauthorizedCallback: (() => void) | null = null;

export const registerUnauthorizedHandler = (cb: (() => void) | null) => {
    unauthorizedCallback = cb;
};

api.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = getStoredToken();
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error: AxiosError) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        const isLoginRequest = error.config?.url?.includes("/auth/login");
        if (error.response?.status === 401 && !isLoginRequest) {
            clearStoredToken();
            if (unauthorizedCallback) {
                unauthorizedCallback();
            }
        }
        return Promise.reject(error);
    }
);

export default api;