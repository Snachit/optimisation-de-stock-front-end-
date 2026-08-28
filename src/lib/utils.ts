import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { StockStatus, MovementType, AlertSeverity } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMAD(amount: number): string {
  return new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  if (!dateString) return "-";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function formatShortDate(dateString: string): string {
  if (!dateString) return "-";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "short",
  }).format(date);
}

export function getStatusBadgeConfig(status: StockStatus) {
  switch (status) {
    case "NORMAL":
      return {
        label: "Normal",
        badgeClass: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30",
        dotClass: "bg-emerald-500",
      };
    case "LOW":
      return {
        label: "Stock Faible",
        badgeClass: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/30",
        dotClass: "bg-amber-500",
      };
    case "AT_RISK":
      return {
        label: "Rupture Imminente",
        badgeClass: "bg-orange-500/15 text-orange-700 dark:text-orange-400 border-orange-500/30",
        dotClass: "bg-orange-500",
      };
    case "OUT_OF_STOCK":
      return {
        label: "Rupture de Stock",
        badgeClass: "bg-rose-500/15 text-rose-700 dark:text-rose-400 border-rose-500/30",
        dotClass: "bg-rose-500",
      };
    default:
      return {
        label: status,
        badgeClass: "bg-slate-500/15 text-slate-700 dark:text-slate-400 border-slate-500/30",
        dotClass: "bg-slate-500",
      };
  }
}

export function getMovementTypeConfig(type: MovementType) {
  switch (type) {
    case "IN":
      return { label: "Entrée", colorClass: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20" };
    case "OUT":
      return { label: "Sortie", colorClass: "text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20" };
    case "TRANSFER":
      return { label: "Transfert Inter-Magasin", colorClass: "text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/20" };
    case "ADJUSTMENT":
      return { label: "Ajustement Inventaire", colorClass: "text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/20" };
  }
}

export function getAlertSeverityConfig(severity: AlertSeverity) {
  switch (severity) {
    case "CRITICAL":
      return { label: "Critique", badgeClass: "bg-rose-500/15 text-rose-700 dark:text-rose-400 border-rose-500/30", iconColor: "text-rose-500" };
    case "WARNING":
      return { label: "Avertissement", badgeClass: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/30", iconColor: "text-amber-500" };
    case "INFO":
      return { label: "Information", badgeClass: "bg-sky-500/15 text-sky-700 dark:text-sky-400 border-sky-500/30", iconColor: "text-sky-500" };
  }
}
