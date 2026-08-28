import { fetchApi } from "./apiClient";
import { Recommendation, TransferSuggestion } from "../types";
import { MOCK_RECOMMENDATIONS, MOCK_TRANSFER_SUGGESTIONS } from "./mockData";

export const recommendationsApi = {
  getRecommendations: async (params?: { storeId?: string; status?: string }): Promise<Recommendation[]> => {
    let list = [...MOCK_RECOMMENDATIONS];
    if (params?.storeId && params.storeId !== "ALL") {
      list = list.filter((r) => r.storeId === params.storeId);
    }
    if (params?.status && params.status !== "ALL") {
      list = list.filter((r) => r.status === params.status);
    }
    const query = new URLSearchParams(params as Record<string, string>).toString();
    return fetchApi<Recommendation[]>(`/recommendations?${query}`, {}, list);
  },

  acceptRecommendation: async (id: string, customQuantity?: number): Promise<Recommendation> => {
    const rec = MOCK_RECOMMENDATIONS.find((r) => r.id === id) || MOCK_RECOMMENDATIONS[0];
    const updated = {
      ...rec,
      status: "ACCEPTED" as const,
      suggestedQuantity: customQuantity !== undefined ? customQuantity : rec.suggestedQuantity,
    };
    return fetchApi<Recommendation>(`/recommendations/${id}/accept`, {
      method: "POST",
      body: JSON.stringify({ customQuantity }),
    }, updated);
  },

  rejectRecommendation: async (id: string, reason?: string): Promise<Recommendation> => {
    const rec = MOCK_RECOMMENDATIONS.find((r) => r.id === id) || MOCK_RECOMMENDATIONS[0];
    const updated = { ...rec, status: "REJECTED" as const };
    return fetchApi<Recommendation>(`/recommendations/${id}/reject`, {
      method: "POST",
      body: JSON.stringify({ reason }),
    }, updated);
  },

  getTransferSuggestions: async (productId?: string): Promise<TransferSuggestion[]> => {
    let list = [...MOCK_TRANSFER_SUGGESTIONS];
    if (productId) {
      list = list.filter((t) => t.productId === productId);
    }
    return fetchApi<TransferSuggestion[]>(`/recommendations/transfers?productId=${productId || ""}`, {}, list);
  },
};
