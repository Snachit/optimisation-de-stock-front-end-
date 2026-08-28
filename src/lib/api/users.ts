import { fetchApi } from "./apiClient";
import { User } from "../types";
import { MOCK_USERS } from "./mockData";

export const usersApi = {
  getUsers: async (): Promise<User[]> => {
    return fetchApi<User[]>("/users", {}, MOCK_USERS);
  },

  createUser: async (data: Partial<User>): Promise<User> => {
    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: data.name || "Nouvel Utilisateur",
      email: data.email || "user@carrefour.ma",
      role: data.role || "EMPLOYEE",
      storeId: data.storeId,
      storeName: data.storeName,
    };
    return fetchApi<User>("/users", { method: "POST", body: JSON.stringify(data) }, newUser);
  },

  updateUser: async (id: string, data: Partial<User>): Promise<User> => {
    const updated = { ...MOCK_USERS[0], ...data, id };
    return fetchApi<User>(`/users/${id}`, { method: "PUT", body: JSON.stringify(data) }, updated);
  },

  deleteUser: async (id: string): Promise<{ success: boolean }> => {
    return fetchApi<{ success: boolean }>(`/users/${id}`, { method: "DELETE" }, { success: true });
  },
};
