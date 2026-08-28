"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { alertsApi } from "@/lib/api/alerts";
import { Alert } from "@/lib/types";
import { toast } from "sonner";

export function useAlerts(filters?: { storeId?: string; severity?: string; isRead?: boolean }) {
  const queryClient = useQueryClient();

  const alertsQuery = useQuery({
    queryKey: ["alerts", filters],
    queryFn: () => alertsApi.getAlerts(filters),
    refetchInterval: 30000, // auto poll alerts every 30s
  });

  const markAsReadMutation = useMutation({
    mutationFn: alertsApi.markAsRead,
    onMutate: async (alertId) => {
      await queryClient.cancelQueries({ queryKey: ["alerts"] });
      const previous = queryClient.getQueryData<Alert[]>(["alerts", filters]);
      if (previous) {
        queryClient.setQueryData<Alert[]>(
          ["alerts", filters],
          previous.map((a) => (a.id === alertId ? { ...a, isRead: true } : a))
        );
      }
      return { previous };
    },
    onError: (err, alertId, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["alerts", filters], context.previous);
      }
      toast.error("Erreur lors de la mise à jour de l'alerte");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["alerts"] });
    },
  });

  const markAllAsReadMutation = useMutation({
    mutationFn: alertsApi.markAllAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["alerts"] });
      toast.success("Toutes les alertes ont été marquées comme lues");
    },
  });

  const unreadCount = (alertsQuery.data || []).filter((a) => !a.isRead).length;

  return {
    alerts: alertsQuery.data || [],
    isLoading: alertsQuery.isLoading,
    unreadCount,
    markAsRead: markAsReadMutation.mutate,
    markAllAsRead: markAllAsReadMutation.mutate,
  };
}
