"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Store as StoreIcon,
  Package,
  Boxes,
  TrendingUp,
  Bell,
  Sparkles,
  ArrowLeftRight,
  History,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/lib/store";
import { useAuth } from "@/hooks/useAuth";
import { useAlerts } from "@/hooks/useAlerts";

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const { unreadCount } = useAlerts();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();

  const role = user?.role || "ADMIN";

  const navigationItems = [
    { label: "Tableau de Bord", href: "/dashboard", icon: LayoutDashboard, roles: ["ADMIN", "STORE_MANAGER", "EMPLOYEE"] },
    { label: "Magasins", href: "/stores", icon: StoreIcon, roles: ["ADMIN"] },
    { label: "Catalogue Produits", href: "/products", icon: Package, roles: ["ADMIN", "STORE_MANAGER", "EMPLOYEE"] },
    { label: "État du Stock", href: "/inventory", icon: Boxes, roles: ["ADMIN", "STORE_MANAGER", "EMPLOYEE"] },
    { label: "Ventes & Suivi", href: "/sales", icon: TrendingUp, roles: ["ADMIN", "STORE_MANAGER", "EMPLOYEE"] },
    {
      label: "Alertes",
      href: "/alerts",
      icon: Bell,
      roles: ["ADMIN", "STORE_MANAGER", "EMPLOYEE"],
      badge: unreadCount > 0 ? unreadCount : undefined,
    },
    { label: "Recommandations AI", href: "/recommendations", icon: Sparkles, roles: ["ADMIN", "STORE_MANAGER"] },
    { label: "Transferts Inter-Magasins", href: "/transfers", icon: ArrowLeftRight, roles: ["ADMIN", "STORE_MANAGER"] },
    { label: "Historique Mouvements", href: "/stock-movements", icon: History, roles: ["ADMIN", "STORE_MANAGER", "EMPLOYEE"] },
    { label: "Gestion Utilisateurs", href: "/users", icon: Users, roles: ["ADMIN"] },
    { label: "Paramètres", href: "/settings", icon: Settings, roles: ["ADMIN", "STORE_MANAGER", "EMPLOYEE"] },
  ];

  const allowedNav = navigationItems.filter((item) => item.roles.includes(role));

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 transition-all duration-300 z-30 shrink-0 sticky top-0 h-screen",
        sidebarCollapsed ? "w-20" : "w-64"
      )}
    >
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-slate-200 dark:border-slate-800">
        <Link href="/dashboard" className="flex items-center gap-3 overflow-hidden">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#003883] text-white shadow-md font-black text-xl">
            C
          </div>
          {!sidebarCollapsed && (
            <div className="flex flex-col leading-tight truncate">
              <span className="font-extrabold text-slate-900 dark:text-white text-base tracking-tight">Carrefour</span>
              <span className="text-[10px] font-semibold tracking-wider uppercase text-[#E2001A]">Stock Optimizer</span>
            </div>
          )}
        </Link>
        <button
          onClick={toggleSidebar}
          className="hidden md:flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 dark:text-slate-400"
          title={sidebarCollapsed ? "Agrandir" : "Réduire"}
        >
          {sidebarCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {allowedNav.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-150",
                isActive
                  ? "bg-[#003883] text-white dark:bg-blue-600 shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-slate-100"
              )}
              title={sidebarCollapsed ? item.label : undefined}
            >
              <Icon className={cn("h-5 w-5 shrink-0 transition-transform group-hover:scale-105", isActive ? "text-white" : "text-slate-500 dark:text-slate-400")} />
              {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
              {item.badge !== undefined && (
                <span
                  className={cn(
                    "ml-auto flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold shadow-xs",
                    isActive
                      ? "bg-[#E2001A] text-white"
                      : "bg-rose-500 text-white dark:bg-rose-600",
                    sidebarCollapsed && "absolute top-2 right-2 h-4 min-w-4 text-[9px] px-1"
                  )}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Footer info */}
      {!sidebarCollapsed && (
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-400 dark:text-slate-500">
          <div className="flex items-center justify-between">
            <span>Carrefour Maroc v1.0</span>
            <span className="h-2 w-2 rounded-full bg-emerald-500" title="Système en ligne" />
          </div>
        </div>
      )}
    </aside>
  );
}
