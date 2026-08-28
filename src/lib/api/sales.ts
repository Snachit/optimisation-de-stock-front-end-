import { fetchApi } from "./apiClient";
import { Sale } from "../types";
import { MOCK_SALES } from "./mockData";

export const salesApi = {
  getSales: async (params?: { storeId?: string; startDate?: string; endDate?: string }): Promise<Sale[]> => {
    let list = [...MOCK_SALES];
    if (params?.storeId && params.storeId !== "ALL") {
      list = list.filter((s) => s.storeId === params.storeId);
    }
    const query = new URLSearchParams(params as Record<string, string>).toString();
    return fetchApi<Sale[]>(`/sales?${query}`, {}, list);
  },

  recordSale: async (data: { storeId: string; productId: string; quantity: number; unitPrice: number }): Promise<Sale> => {
    const newSale: Sale = {
      id: `sale-${Date.now()}`,
      storeId: data.storeId,
      productId: data.productId,
      quantity: data.quantity,
      unitPrice: data.unitPrice,
      totalAmount: data.quantity * data.unitPrice,
      saleDate: new Date().toISOString(),
      productName: "Produit Enregistré",
      storeName: "Magasin Carrefour",
    };
    return fetchApi<Sale>("/sales", { method: "POST", body: JSON.stringify(data) }, newSale);
  },
};
