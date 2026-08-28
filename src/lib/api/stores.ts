import { fetchApi } from "./apiClient";
import { Store } from "../types";
import { MOCK_STORES } from "./mockData";

export const storesApi = {
  getStores: async (): Promise<Store[]> => {
    return fetchApi<Store[]>("/stores", {}, MOCK_STORES);
  },

  getStoreById: async (id: string): Promise<Store> => {
    const found = MOCK_STORES.find((s) => s.id === id) || MOCK_STORES[0];
    return fetchApi<Store>(`/stores/${id}`, {}, found);
  },

  createStore: async (data: Partial<Store>): Promise<Store> => {
    const newStore: Store = {
      id: `str-${Date.now()}`,
      name: data.name || "Nouveau Carrefour",
      city: data.city || "Casablanca",
      address: data.address || "",
      phone: data.phone || "",
      totalProductsCount: 0,
      outOfStockCount: 0,
      totalValueMAD: 0,
    };
    return fetchApi<Store>("/stores", { method: "POST", body: JSON.stringify(data) }, newStore);
  },

  updateStore: async (id: string, data: Partial<Store>): Promise<Store> => {
    const updated = { ...MOCK_STORES[0], ...data, id };
    return fetchApi<Store>(`/stores/${id}`, { method: "PUT", body: JSON.stringify(data) }, updated);
  },

  deleteStore: async (id: string): Promise<{ success: boolean }> => {
    return fetchApi<{ success: boolean }>(`/stores/${id}`, { method: "DELETE" }, { success: true });
  },
};
