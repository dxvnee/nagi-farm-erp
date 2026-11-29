;
import { api } from "@/lib/api";
import type { LoginResponse, User } from "@/types/auth";

export const authService = {
    async login(username: string, password: string): Promise<LoginResponse> {
        const { data } = await api.post<LoginResponse>("/auth/login", {
            username,
            password,
        });
        return data;
    },
    async me(): Promise<User> {
        const { data } = await api.get<User>("/auth/me");
        return data;
    },
    saveSession(data: LoginResponse) {
        localStorage.setItem("nagi_token", data.token);
        localStorage.setItem("nagi_user", JSON.stringify(data.user));
    },
    clearSession() {
        localStorage.removeItem("nagi_token");
        localStorage.removeItem("nagi_user");
    },
};