"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { recommendationsApi } from "@/lib/api/recommendations";
import { Recommendation } from "@/lib/types";
import { toast } from "sonner";

export function useRecommendations(filters?: { storeId?: string; status?: string }) {
  const queryClient = useQueryClient();

  const recsQuery = useQuery({
    queryKey: ["recommendations", filters],
    queryFn: () => recommendationsApi.getRecommendations(filters),
  });

  const acceptMutation = useMutation({
    mutationFn: ({ id, customQuantity }: { id: string; customQuantity?: number }) =>
      recommendationsApi.acceptRecommendation(id, customQuantity),
    onMutate: async ({ id, customQuantity }) => {
      await queryClient.cancelQueries({ queryKey: ["recommendations"] });
      const previous = queryClient.getQueryData<Recommendation[]>(["recommendations", filters]);
      if (previous) {
        queryClient.setQueryData<Recommendation[]>(
          ["recommendations", filters],
          previous.map((r) =>
            r.id === id
              ? {
                  ...r,
                  status: "ACCEPTED" as const,
                  suggestedQuantity: customQuantity !== undefined ? customQuantity : r.suggestedQuantity,
                }
              : r
          )
        );
      }
      return { previous };
    },
    onSuccess: () => {
      toast.success("Recommandation acceptée ! Ordre de stock généré.");
      queryClient.invalidateQueries({ queryKey: ["recommendations"] });
      queryClient.invalidateQueries({ queryKey: ["stockMovements"] });
      queryClient.invalidateQueries({ queryKey: ["inventory"] });
    },
    onError: (err, variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["recommendations", filters], context.previous);
      }
      toast.error("Erreur lors de la validation de la recommandation");
    },
  });

  const rejectMutation = useMutation({
    mutationFn: ({ id, reason }: { id: string; reason?: string }) => recommendationsApi.rejectRecommendation(id, reason),
    onSuccess: () => {
      toast.info("Recommandation rejetée");
      queryClient.invalidateQueries({ queryKey: ["recommendations"] });
    },
  });

  const transferSuggestionsQuery = useQuery({
    queryKey: ["transferSuggestions"],
    queryFn: () => recommendationsApi.getTransferSuggestions(),
  });

  return {
    recommendations: recsQuery.data || [],
    isLoading: recsQuery.isLoading,
    acceptRecommendation: acceptMutation.mutate,
    isAccepting: acceptMutation.isPending,
    rejectRecommendation: rejectMutation.mutate,
    transferSuggestions: transferSuggestionsQuery.data || [],
    isLoadingTransfers: transferSuggestionsQuery.isLoading,
  };
}
