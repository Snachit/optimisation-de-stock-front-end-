"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { salesApi } from "@/lib/api/sales";
import { toast } from "sonner";

export function useSales(filters?: { storeId?: string; startDate?: string; endDate?: string }) {
  const queryClient = useQueryClient();

  const salesQuery = useQuery({
    queryKey: ["sales", filters],
    queryFn: () => salesApi.getSales(filters),
  });

  const recordSaleMutation = useMutation({
    mutationFn: salesApi.recordSale,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sales"] });
      queryClient.invalidateQueries({ queryKey: ["inventory"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      toast.success("Vente enregistrée avec succès");
    },
  });

  return {
    sales: salesQuery.data || [],
    isLoading: salesQuery.isLoading,
    recordSale: recordSaleMutation.mutate,
    isRecording: recordSaleMutation.isPending,
  };
}
