"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { stockMovementsApi } from "@/lib/api/stockMovements";
import { StockMovement } from "@/lib/types";
import { toast } from "sonner";

export function useStockMovements(filters?: { storeId?: string; type?: string; productId?: string }) {
  const queryClient = useQueryClient();

  const movementsQuery = useQuery({
    queryKey: ["stockMovements", filters],
    queryFn: () => stockMovementsApi.getMovements(filters),
  });

  const createMovementMutation = useMutation({
    mutationFn: (data: Partial<StockMovement>) => stockMovementsApi.createMovement(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stockMovements"] });
      queryClient.invalidateQueries({ queryKey: ["inventory"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      toast.success("Mouvement de stock enregistré avec succès");
    },
  });

  return {
    movements: movementsQuery.data || [],
    isLoading: movementsQuery.isLoading,
    createMovement: createMovementMutation.mutate,
    isCreating: createMovementMutation.isPending,
  };
}
