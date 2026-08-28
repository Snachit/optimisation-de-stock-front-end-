"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { useAlerts } from "@/hooks/useAlerts";
import { useUIStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate, getAlertSeverityConfig } from "@/lib/utils";
import { Bell, CheckCheck, AlertTriangle, Info, ShieldAlert } from "lucide-react";

export default function AlertsPage() {
  const selectedStoreId = useUIStore((state) => state.selectedStoreId);
  const [severityFilter, setSeverityFilter] = useState("ALL");

  const { alerts, isLoading, unreadCount, markAsRead, markAllAsRead } = useAlerts({
    storeId: selectedStoreId,
    severity: severityFilter,
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Centre d'Alertes Stock"
        description="Notifications automatiques sur les ruptures de stock, anomalies et risques de DLC"
        actions={
          unreadCount > 0 && (
            <Button variant="outline" size="sm" onClick={() => markAllAsRead(selectedStoreId)} className="gap-2">
              <CheckCheck className="h-4 w-4 text-emerald-500" /> Tout marquer comme lu ({unreadCount})
            </Button>
          )
        }
      />

      {/* Severity Filter Header */}
      <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
          <Bell className="h-4 w-4 text-[#003883] dark:text-blue-400" />
          <span>Filtre Sévérité:</span>
        </div>

        <Select value={severityFilter} onValueChange={setSeverityFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Sévérité" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">Toutes les alertes</SelectItem>
            <SelectItem value="CRITICAL">Critiques 🔴</SelectItem>
            <SelectItem value="WARNING">Avertissements 🟡</SelectItem>
            <SelectItem value="INFO">Informations 🔵</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-24 w-full rounded-2xl" />
          <Skeleton className="h-24 w-full rounded-2xl" />
        </div>
      ) : alerts.length === 0 ? (
        <EmptyState title="Aucune alerte récente" description="Votre réseau de stock fonctionne normalement sans anomalies." />
      ) : (
        <div className="space-y-3">
          {alerts.map((alert) => {
            const config = getAlertSeverityConfig(alert.severity);

            return (
              <Card
                key={alert.id}
                className={`p-5 transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  !alert.isRead
                    ? "border-l-4 border-l-[#003883] dark:border-l-blue-500 bg-blue-50/20 dark:bg-blue-950/20"
                    : "opacity-80"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-2xl shrink-0 mt-0.5 ${config.badgeClass}`}>
                    {alert.severity === "CRITICAL" ? (
                      <ShieldAlert className="h-5 w-5" />
                    ) : alert.severity === "WARNING" ? (
                      <AlertTriangle className="h-5 w-5" />
                    ) : (
                      <Info className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${config.badgeClass}`}>
                        {config.label}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">{alert.storeName}</span>
                      <span className="text-xs text-slate-400">• {formatDate(alert.createdAt)}</span>
                    </div>
                    <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">{alert.message}</p>
                  </div>
                </div>

                {!alert.isRead && (
                  <Button variant="ghost" size="sm" onClick={() => markAsRead(alert.id)} className="shrink-0">
                    Marquer comme lu
                  </Button>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
