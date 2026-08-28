import { fetchApi } from "./apiClient";
import { StockMovement } from "../types";
import { MOCK_STOCK_MOVEMENTS } from "./mockData";

export const stockMovementsApi = {
  getMovements: async (params?: { storeId?: string; productId?: string; type?: string }): Promise<StockMovement[]> => {
    let list = [...MOCK_STOCK_MOVEMENTS];
    if (params?.storeId && params.storeId !== "ALL") {
      list = list.filter((m) => m.storeId === params.storeId || m.targetStoreId === params.storeId);
    }
    if (params?.type && params.type !== "ALL") {
      list = list.filter((m) => m.type === params.type);
    }
    if (params?.productId) {
      list = list.filter((m) => m.productId === params.productId);
    }
    const query = new URLSearchParams(params as Record<string, string>).toString();
    return fetchApi<StockMovement[]>(`/stock-movements?${query}`, {}, list);
  },

  createMovement: async (data: Partial<StockMovement>): Promise<StockMovement> => {
    const newMovement: StockMovement = {
      id: `mov-${Date.now()}`,
      storeId: data.storeId || "str-casablanca-1",
      productId: data.productId || "prod-1",
      targetStoreId: data.targetStoreId,
      type: data.type || "IN",
      quantity: data.quantity || 10,
      reference: data.reference || `REF-${Math.floor(Math.random() * 10000)}`,
      reasoning: data.reasoning || "Mouvement de stock manuel",
      timestamp: new Date().toISOString(),
      productName: data.productName || "Produit Carrefour",
      storeName: data.storeName || "Magasin Carrefour",
      targetStoreName: data.targetStoreName,
    };
    return fetchApi<StockMovement>("/stock-movements", { method: "POST", body: JSON.stringify(data) }, newMovement);
  },
};
