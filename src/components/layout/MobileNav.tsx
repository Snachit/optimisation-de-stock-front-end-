"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useUIStore } from "@/lib/store";
import { useAuth } from "@/hooks/useAuth";
import { useAlerts } from "@/hooks/useAlerts";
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
} from "lucide-react";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();
  const { user } = useAuth();
  const { unreadCount } = useAlerts();
  const { mobileMenuOpen, setMobileMenuOpen } = useUIStore();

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
    { label: "Utilisateurs", href: "/users", icon: Users, roles: ["ADMIN"] },
    { label: "Paramètres", href: "/settings", icon: Settings, roles: ["ADMIN", "STORE_MANAGER", "EMPLOYEE"] },
  ];

  const allowedNav = navigationItems.filter((item) => item.roles.includes(role));

  return (
    <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
      <SheetContent side="left" className="w-72 p-0">
        <SheetHeader className="p-4 border-b border-slate-200 dark:border-slate-800 text-left">
          <SheetTitle className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#003883] text-white font-black text-lg">
              C
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-extrabold text-[#003883] dark:text-white text-base">Carrefour</span>
              <span className="text-[10px] font-semibold uppercase text-[#E2001A]">Stock Optimizer</span>
            </div>
          </SheetTitle>
        </SheetHeader>
        <div className="px-3 py-4 space-y-1 overflow-y-auto max-h-[calc(100vh-5rem)]">
          {allowedNav.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all",
                  isActive
                    ? "bg-[#003883] text-white dark:bg-blue-600"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                )}
              >
                <Icon className={cn("h-5 w-5", isActive ? "text-white" : "text-slate-500")} />
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span className="ml-auto rounded-full bg-rose-500 text-white px-2 py-0.5 text-xs font-bold">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </SheetContent>
    </Sheet>
  );
}
