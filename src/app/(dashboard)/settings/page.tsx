"use client";

import React from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { useAuth } from "@/hooks/useAuth";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Shield, Store as StoreIcon, Server, Moon, Sun, LogOut } from "lucide-react";

export default function SettingsPage() {
  const { user, logout } = useAuth();

  return (
    <div className="space-y-6">
      <PageHeader title="Paramètres du Compte & Configuration" description="Gestion de votre profil, préférences d'affichage et accès API" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* User Profile Info Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#003883] dark:text-blue-400">
                <User className="h-6 w-6" />
              </div>
              <div>
                <CardTitle>Profil Utilisateur</CardTitle>
                <CardDescription>Informations de votre compte actif</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500">Nom Complet:</span>
              <strong className="text-slate-900 dark:text-white">{user?.name}</strong>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500">Email:</span>
              <strong className="text-slate-900 dark:text-white">{user?.email}</strong>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500">Rôle Attribué:</span>
              <span className="font-bold text-[#003883] dark:text-blue-400">{user?.role}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-500">Périmètre Magasin:</span>
              <strong className="text-slate-900 dark:text-white">{user?.storeName || "Global Réseau (ADMIN)"}</strong>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="destructive" onClick={() => logout()} className="w-full gap-2">
              <LogOut className="h-4 w-4" /> Se Déconnecter du Portail
            </Button>
          </CardFooter>
        </Card>

        {/* Display & System Configuration */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400">
                <Server className="h-6 w-6" />
              </div>
              <div>
                <CardTitle>Préférences & API</CardTitle>
                <CardDescription>Configuration d'affichage et connectivité serveur REST</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
              <div className="flex items-center gap-2">
                <Sun className="h-4 w-4 text-amber-500" />
                <span className="font-semibold text-slate-900 dark:text-white">Thème de l'interface (Clair / Sombre)</span>
              </div>
              <ThemeToggle />
            </div>

            <div className="space-y-1.5 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-400 font-bold uppercase block">Point d'accès API Backend REST</span>
              <code className="text-xs font-mono bg-slate-100 dark:bg-slate-950 p-2 rounded-lg block text-[#003883] dark:text-blue-400 truncate">
                {process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v1"}
              </code>
            </div>

            <div className="space-y-1.5 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-400 font-bold uppercase block">Documentation Swagger API</span>
              <code className="text-xs font-mono bg-slate-100 dark:bg-slate-950 p-2 rounded-lg block text-slate-700 dark:text-slate-300 truncate">
                http://localhost:3000/api/docs
              </code>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
