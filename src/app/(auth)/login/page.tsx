"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Lock, Mail, ShieldCheck, ArrowRight } from "lucide-react";

const loginSchema = z.object({
  email: z.string().email("Veuillez saisir une adresse email valide"),
  password: z.string().min(4, "Le mot de passe doit contenir au moins 4 caractères"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { login, isLoggingIn } = useAuth();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "k.benjelloun@carrefour.ma",
      password: "password123",
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    login(data);
  };

  const setDemoAccount = (role: "ADMIN" | "STORE_MANAGER" | "EMPLOYEE") => {
    if (role === "ADMIN") {
      setValue("email", "k.benjelloun@carrefour.ma");
    } else if (role === "STORE_MANAGER") {
      setValue("email", "o.tazi@carrefour.ma");
    } else {
      setValue("email", "m.mansouri@carrefour.ma");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 relative overflow-hidden">
      {/* Decorative Brand Circles */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#003883]/10 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#E2001A]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md space-y-6 relative z-10">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#003883] text-white font-black text-3xl shadow-xl border-2 border-white/20">
            C
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Carrefour Maroc
          </h1>
          <p className="text-sm font-semibold text-[#E2001A] uppercase tracking-wider">
            Optimisation Intelligente des Stocks
          </p>
        </div>

        <Card className="shadow-xl border-slate-200 dark:border-slate-800 backdrop-blur-md">
          <CardHeader>
            <CardTitle className="text-xl">Connexion au Portail</CardTitle>
            <CardDescription>Entrez vos identifiants professionnels pour accéder à l'interface.</CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-[#003883] dark:text-blue-400" />
                  Adresse Email Pro
                </label>
                <Input
                  type="email"
                  placeholder="nom@carrefour.ma"
                  {...register("email")}
                  className={errors.email ? "border-rose-500" : ""}
                />
                {errors.email && <p className="text-xs text-rose-500">{errors.email.message}</p>}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-[#003883] dark:text-blue-400" />
                  Mot de passe
                </label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  {...register("password")}
                  className={errors.password ? "border-rose-500" : ""}
                />
                {errors.password && <p className="text-xs text-rose-500">{errors.password.message}</p>}
              </div>
            </CardContent>

            <CardFooter className="flex-col gap-4">
              <Button type="submit" disabled={isLoggingIn} className="w-full h-11 text-base">
                {isLoggingIn ? "Connexion en cours..." : "Se connecter"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              {/* Quick Demo Credentials Switcher */}
              <div className="w-full pt-3 border-t border-slate-100 dark:border-slate-800 text-center">
                <p className="text-xs font-semibold text-slate-500 mb-2 flex items-center justify-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                  Comptes de Démonstration Rapide :
                </p>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setDemoAccount("ADMIN")}
                    className="text-[11px] font-semibold py-1.5 px-2 rounded-lg bg-blue-50 dark:bg-blue-950 text-[#003883] dark:text-blue-300 hover:bg-blue-100 transition-colors border border-blue-200/40"
                  >
                    Admin Global
                  </button>
                  <button
                    type="button"
                    onClick={() => setDemoAccount("STORE_MANAGER")}
                    className="text-[11px] font-semibold py-1.5 px-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition-colors"
                  >
                    Directeur
                  </button>
                  <button
                    type="button"
                    onClick={() => setDemoAccount("EMPLOYEE")}
                    className="text-[11px] font-semibold py-1.5 px-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition-colors"
                  >
                    Employé
                  </button>
                </div>
              </div>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
