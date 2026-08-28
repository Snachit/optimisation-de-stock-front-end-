"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { authApi } from "@/lib/api/auth";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { User } from "@/lib/types";

export function useAuth() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const { data: user, isLoading, error } = useQuery({
    queryKey: ["auth", "user"],
    queryFn: authApi.getCurrentUser,
    staleTime: 1000 * 60 * 15, // 15 mins
    retry: false,
  });

  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      queryClient.setQueryData(["auth", "user"], data.user);
      toast.success(`Bienvenue, ${data.user.name} !`);
      router.push("/dashboard");
    },
    onError: (err: Error) => {
      toast.error(err.message || "Échec de l'authentification");
    },
  });

  const logoutMutation = useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ["auth"] });
      toast.info("Déconnexion réussie");
      router.push("/login");
    },
  });

  return {
    user: user as User | undefined,
    isLoading,
    isAuthenticated: !!user,
    role: user?.role,
    storeId: user?.storeId,
    login: loginMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    logout: logoutMutation.mutate,
  };
}
