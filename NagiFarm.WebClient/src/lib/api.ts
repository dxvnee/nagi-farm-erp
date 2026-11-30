import axios from "axios";
import type { ApiResponse } from "@/types/auth";

export const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

api.interceptors.request.use((config) => {
    if (typeof window !== "undefined") {
        const token = localStorage.getItem("nagi_token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }

    if (config.data instanceof FormData) {
        delete config.headers["Content-Type"];
    }

    return config;
});

api.interceptors.response.use(
    (response) => {
        const body = response.data;

        if (body && typeof body === "object" && "success" in body) {
            const wrapped = body as ApiResponse<unknown>;
            if (wrapped.success === false) {
                return Promise.reject(new Error(wrapped.message || "Terjadi kesalahan pada server."));
            }
            if ("data" in wrapped) {
                return { ...response, data: wrapped.data };
            }
        }

        return response;
    },
    (error) => {
        const message =
            error?.response?.data?.message ||
            error?.message ||
            "Terjadi kesalahan jaringan.";
        return Promise.reject(new Error(message));
    }
);