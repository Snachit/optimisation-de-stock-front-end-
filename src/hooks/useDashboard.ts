"use client";

import { useQuery } from "@tanstack/react-query";
import { dashboardApi } from "@/lib/api/dashboard";
import { useUIStore } from "@/lib/store";

export function useDashboard() {
  const selectedStoreId = useUIStore((state) => state.selectedStoreId);

  const dashboardQuery = useQuery({
    queryKey: ["dashboard", selectedStoreId],
    queryFn: () => dashboardApi.getDashboardSummary(selectedStoreId),
  });

  return {
    summary: dashboardQuery.data,
    isLoading: dashboardQuery.isLoading,
    isError: dashboardQuery.isError,
    refetch: dashboardQuery.refetch,
  };
}
