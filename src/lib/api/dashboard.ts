import { fetchApi } from "./apiClient";
import { DashboardSummary } from "../types";
import { MOCK_DASHBOARD_SUMMARY } from "./mockData";

export const dashboardApi = {
  getDashboardSummary: async (storeId?: string): Promise<DashboardSummary> => {
    const query = storeId && storeId !== "ALL" ? `?storeId=${storeId}` : "";
    return fetchApi<DashboardSummary>(`/dashboard/summary${query}`, {}, MOCK_DASHBOARD_SUMMARY);
  },
};
