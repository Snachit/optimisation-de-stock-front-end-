import { fetchApi } from "./apiClient";
import { Alert } from "../types";
import { MOCK_ALERTS } from "./mockData";

export const alertsApi = {
  getAlerts: async (params?: { storeId?: string; severity?: string; isRead?: boolean }): Promise<Alert[]> => {
    let list = [...MOCK_ALERTS];
    if (params?.storeId && params.storeId !== "ALL") {
      list = list.filter((a) => a.storeId === params.storeId);
    }
    if (params?.severity && params.severity !== "ALL") {
      list = list.filter((a) => a.severity === params.severity);
    }
    if (params?.isRead !== undefined) {
      list = list.filter((a) => a.isRead === params.isRead);
    }
    const query = new URLSearchParams(params as unknown as Record<string, string>).toString();
    return fetchApi<Alert[]>(`/alerts?${query}`, {}, list);
  },

  markAsRead: async (alertId: string): Promise<Alert> => {
    const alert = MOCK_ALERTS.find((a) => a.id === alertId) || MOCK_ALERTS[0];
    const updated = { ...alert, isRead: true };
    return fetchApi<Alert>(`/alerts/${alertId}/read`, { method: "PATCH" }, updated);
  },

  markAllAsRead: async (storeId?: string): Promise<{ success: boolean }> => {
    return fetchApi<{ success: boolean }>("/alerts/mark-all-read", { method: "POST", body: JSON.stringify({ storeId }) }, { success: true });
  },
};
