"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { inventoryApi } from "@/lib/api/inventory";
import { toast } from "sonner";

export function useInventory(filters?: { storeId?: string; status?: string; category?: string }) {
  const queryClient = useQueryClient();

  const inventoryQuery = useQuery({
    queryKey: ["inventory", filters],
    queryFn: () => inventoryApi.getInventory(filters),
  });

  const updateStockMutation = useMutation({
    mutationFn: ({ id, currentStock }: { id: string; currentStock: number }) => inventoryApi.updateStock(id, currentStock),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inventory"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      toast.success("Niveau de stock mis à jour");
    },
  });

  return {
    inventory: inventoryQuery.data || [],
    isLoading: inventoryQuery.isLoading,
    isError: inventoryQuery.isError,
    updateStock: updateStockMutation.mutate,
    isUpdating: updateStockMutation.isPending,
  };
}
