import { fetchApi } from "./apiClient";
import { User } from "../types";
import { MOCK_CURRENT_USER } from "./mockData";

export interface LoginResponse {
  user: User;
  token: string;
}

export const authApi = {
  login: async (credentials: { email: string; password?: string }): Promise<LoginResponse> => {
    try {
      const response = await fetchApi<LoginResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify(credentials),
      });
      if (typeof window !== "undefined" && response.token) {
        localStorage.setItem("token", response.token);
        document.cookie = `token=${response.token}; path=/; max-age=86400`;
      }
      return response;
    } catch {
      // Mock login fallback
      const token = "mock-jwt-token-carrefour";
      if (typeof window !== "undefined") {
        localStorage.setItem("token", token);
        document.cookie = `token=${token}; path=/; max-age=86400`;
      }
      return { user: MOCK_CURRENT_USER, token };
    }
  },

  getCurrentUser: async (): Promise<User> => {
    return fetchApi<User>("/auth/me", {}, MOCK_CURRENT_USER);
  },

  logout: async (): Promise<void> => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
      document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    }
  },
};
