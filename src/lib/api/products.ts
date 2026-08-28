import { fetchApi } from "./apiClient";
import { Product } from "../types";
import { MOCK_PRODUCTS } from "./mockData";

export const productsApi = {
  getProducts: async (params?: { category?: string; search?: string; status?: string }): Promise<Product[]> => {
    let list = [...MOCK_PRODUCTS];
    if (params?.category && params.category !== "ALL") {
      list = list.filter((p) => p.category === params.category);
    }
    if (params?.status && params.status !== "ALL") {
      list = list.filter((p) => p.overallStatus === params.status);
    }
    if (params?.search) {
      const q = params.search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.supplier.toLowerCase().includes(q));
    }
    const query = new URLSearchParams(params as Record<string, string>).toString();
    return fetchApi<Product[]>(`/products?${query}`, {}, list);
  },

  getProductById: async (id: string): Promise<Product> => {
    const found = MOCK_PRODUCTS.find((p) => p.id === id) || MOCK_PRODUCTS[0];
    return fetchApi<Product>(`/products/${id}`, {}, found);
  },

  createProduct: async (data: Partial<Product>): Promise<Product> => {
    const created: Product = {
      id: `prod-${Date.now()}`,
      sku: data.sku || `CRF-${Math.floor(Math.random() * 1000)}`,
      name: data.name || "Nouveau Produit",
      category: data.category || "Epicerie",
      supplier: data.supplier || "Fournisseur Maroc",
      minThreshold: data.minThreshold || 50,
      maxThreshold: data.maxThreshold || 300,
      unitPrice: data.unitPrice || 25.0,
      isPerishable: !!data.isPerishable,
      shelfLifeDays: data.shelfLifeDays,
      totalStock: 0,
      overallStatus: "OUT_OF_STOCK",
    };
    return fetchApi<Product>("/products", { method: "POST", body: JSON.stringify(data) }, created);
  },

  updateProduct: async (id: string, data: Partial<Product>): Promise<Product> => {
    const updated = { ...MOCK_PRODUCTS[0], ...data, id };
    return fetchApi<Product>(`/products/${id}`, { method: "PUT", body: JSON.stringify(data) }, updated);
  },

  deleteProduct: async (id: string): Promise<{ success: boolean }> => {
    return fetchApi<{ success: boolean }>(`/products/${id}`, { method: "DELETE" }, { success: true });
  },
};
