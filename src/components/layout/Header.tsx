"use client";

import React from "react";
import { Store as StoreIcon, User as UserIcon, LogOut, Menu, Shield } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { useAuth } from "@/hooks/useAuth";
import { useStores } from "@/hooks/useStores";
import { useUIStore } from "@/lib/store";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export function Header() {
  const { user, logout } = useAuth();
  const { stores } = useStores();
  const { selectedStoreId, setSelectedStoreId, setMobileMenuOpen } = useUIStore();

  const isAdmin = user?.role === "ADMIN";

  return (
    <header className="sticky top-0 z-20 flex h-16 w-full items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 sm:px-6">
      {/* Left side: Mobile menu toggle + Store Selector */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="md:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <Menu className="h-5 w-5" />
          <span className="sr-only">Menu mobile</span>
        </button>

        {/* Store Scope Switcher */}
        {isAdmin ? (
          <div className="flex items-center gap-2">
            <StoreIcon className="h-4 w-4 text-[#003883] dark:text-blue-400 shrink-0 hidden sm:block" />
            <Select value={selectedStoreId} onValueChange={setSelectedStoreId}>
              <SelectTrigger className="w-[180px] sm:w-[240px] h-9 text-xs sm:text-sm font-medium rounded-xl">
                <SelectValue placeholder="Sélectionner un magasin" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">Tous les magasins (Global)</SelectItem>
                {stores.map((store) => (
                  <SelectItem key={store.id} value={store.id}>
                    {store.name} ({store.city})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
            <StoreIcon className="h-4 w-4 text-[#003883] dark:text-blue-400" />
            <span>{user?.storeName || "Mon Magasin Scopé"}</span>
          </div>
        )}
      </div>

      {/* Right side: Theme toggle + Profile Menu */}
      <div className="flex items-center gap-2 sm:gap-3">
        <ThemeToggle />

        {/* Role Badge */}
        <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[#003883] dark:text-blue-400 border border-blue-200/50 dark:border-blue-900/50">
          <Shield className="h-3.5 w-3.5" />
          <span>{user?.role === "ADMIN" ? "Administrateur" : user?.role === "STORE_MANAGER" ? "Directeur Magasin" : "Employé Stock"}</span>
        </div>

        {/* User Account Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full bg-slate-100 dark:bg-slate-800 p-0 border border-slate-200 dark:border-slate-700">
              <div className="flex h-full w-full items-center justify-center rounded-full font-bold text-[#003883] dark:text-blue-400 text-sm">
                {user?.name ? user.name.charAt(0) : "U"}
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-bold leading-none text-slate-900 dark:text-white">{user?.name}</p>
                <p className="text-xs leading-none text-slate-500 dark:text-slate-400">{user?.email}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => logout()}>
              <LogOut className="mr-2 h-4 w-4 text-rose-500" />
              <span>Se déconnecter</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
