"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { storesApi } from "@/lib/api/stores";
import { Store } from "@/lib/types";
import { toast } from "sonner";

export function useStores() {
  const queryClient = useQueryClient();

  const storesQuery = useQuery({
    queryKey: ["stores"],
    queryFn: storesApi.getStores,
  });

  const createStoreMutation = useMutation({
    mutationFn: storesApi.createStore,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stores"] });
      toast.success("Magasin créé avec succès");
    },
  });

  const updateStoreMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Store> }) => storesApi.updateStore(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stores"] });
      toast.success("Magasin mis à jour");
    },
  });

  const deleteStoreMutation = useMutation({
    mutationFn: storesApi.deleteStore,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stores"] });
      toast.success("Magasin supprimé");
    },
  });

  return {
    stores: storesQuery.data || [],
    isLoading: storesQuery.isLoading,
    isError: storesQuery.isError,
    createStore: createStoreMutation.mutate,
    isCreating: createStoreMutation.isPending,
    updateStore: updateStoreMutation.mutate,
    deleteStore: deleteStoreMutation.mutate,
  };
}
