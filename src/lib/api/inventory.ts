import { fetchApi } from "./apiClient";
import { InventoryItem } from "../types";
import { MOCK_INVENTORY } from "./mockData";

export const inventoryApi = {
  getInventory: async (params?: { storeId?: string; status?: string; category?: string }): Promise<InventoryItem[]> => {
    let list = [...MOCK_INVENTORY];
    if (params?.storeId && params.storeId !== "ALL") {
      list = list.filter((i) => i.storeId === params.storeId);
    }
    if (params?.status && params.status !== "ALL") {
      list = list.filter((i) => i.status === params.status);
    }
    const query = new URLSearchParams(params as Record<string, string>).toString();
    return fetchApi<InventoryItem[]>(`/inventory?${query}`, {}, list);
  },

  updateStock: async (id: string, currentStock: number): Promise<InventoryItem> => {
    const item = MOCK_INVENTORY.find((i) => i.id === id) || MOCK_INVENTORY[0];
    const updated = { ...item, currentStock };
    return fetchApi<InventoryItem>(`/inventory/${id}`, { method: "PATCH", body: JSON.stringify({ currentStock }) }, updated);
  },
};
