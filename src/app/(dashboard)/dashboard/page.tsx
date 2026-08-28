"use client";

import React from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { KpiCard } from "@/components/common/KpiCard";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { useDashboard } from "@/hooks/useDashboard";
import { useUIStore } from "@/lib/store";
import { useStores } from "@/hooks/useStores";
import { formatMAD } from "@/lib/utils";
import { SalesEvolutionChart } from "@/components/charts/SalesEvolutionChart";
import { StockDistributionChart } from "@/components/charts/StockDistributionChart";
import { TopSellersChart } from "@/components/charts/TopSellersChart";
import { StoreComparisonChart } from "@/components/charts/StoreComparisonChart";
import { Package, DollarSign, Sparkles, AlertTriangle, ArrowRight, Store as StoreIcon, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const { summary, isLoading } = useDashboard();
  const selectedStoreId = useUIStore((state) => state.selectedStoreId);
  const { stores } = useStores();

  const selectedStore = stores.find((s) => s.id === selectedStoreId);
  const scopeTitle = selectedStore ? selectedStore.name : "Vue d'ensemble Réseau (Tous les magasins)";

  if (isLoading || !summary) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-1/3" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Skeleton className="h-32 rounded-2xl" />
          <Skeleton className="h-32 rounded-2xl" />
          <Skeleton className="h-32 rounded-2xl" />
          <Skeleton className="h-32 rounded-2xl" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Skeleton className="h-80 lg:col-span-2 rounded-2xl" />
          <Skeleton className="h-80 rounded-2xl" />
        </div>
      </div>
    );
  }

  const { kpis, salesTrends, stockDistribution, topProducts, lowRotationProducts, storeComparisons } = summary;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tableau de Bord Exécutif"
        description={`Suivi et prévisions de stock en temps réel — ${scopeTitle}`}
        actions={
          <div className="flex gap-2">
            <Link href="/recommendations">
              <Button size="sm" className="gap-2">
                <Sparkles className="h-4 w-4" />
                Voir Recommandations ({kpis.pendingRecommendationsCount})
              </Button>
            </Link>
          </div>
        }
      />

      {/* KPI Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title="Références Suivies"
          value={kpis.trackedProducts.toLocaleString()}
          subtitle="Produits actifs en catalogue"
          icon={Package}
        />
        <KpiCard
          title="Valeur Totale Stock"
          value={formatMAD(kpis.totalStockValueMAD)}
          subtitle="Valorisation aux prix d'achat"
          icon={DollarSign}
          iconBgColor="bg-emerald-500/10 dark:bg-emerald-500/20"
          iconColor="text-emerald-600 dark:text-emerald-400"
          trend={{ value: "+4.2%", isPositive: true }}
        />
        <KpiCard
          title="Recommandations AI"
          value={kpis.pendingRecommendationsCount}
          subtitle="Actions en attente de décision"
          icon={Sparkles}
          iconBgColor="bg-purple-500/10 dark:bg-purple-500/20"
          iconColor="text-purple-600 dark:text-purple-400"
        />
        <KpiCard
          title="Alertes Critiques"
          value={kpis.criticalAlertsCount}
          subtitle="Ruptures immédiates ou imminentes"
          icon={AlertTriangle}
          iconBgColor="bg-rose-500/10 dark:bg-rose-500/20"
          iconColor="text-rose-600 dark:text-rose-400"
          trend={{ value: "-2", isPositive: true }}
        />
      </div>

      {/* Stock Breakdown Quick Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-950/20 flex flex-col justify-between">
          <StatusBadge status="NORMAL" />
          <div className="mt-3">
            <span className="text-2xl font-black text-slate-900 dark:text-white">{kpis.stockBreakdown.normal}</span>
            <p className="text-xs text-slate-500">Niveaux optimaux</p>
          </div>
        </div>
        <div className="p-4 rounded-2xl border border-amber-500/20 bg-amber-500/5 dark:bg-amber-950/20 flex flex-col justify-between">
          <StatusBadge status="LOW" />
          <div className="mt-3">
            <span className="text-2xl font-black text-slate-900 dark:text-white">{kpis.stockBreakdown.low}</span>
            <p className="text-xs text-slate-500">Réappro à prévoir</p>
          </div>
        </div>
        <div className="p-4 rounded-2xl border border-orange-500/20 bg-orange-500/5 dark:bg-orange-950/20 flex flex-col justify-between">
          <StatusBadge status="AT_RISK" />
          <div className="mt-3">
            <span className="text-2xl font-black text-slate-900 dark:text-white">{kpis.stockBreakdown.atRisk}</span>
            <p className="text-xs text-slate-500">Rupture sous 48h</p>
          </div>
        </div>
        <div className="p-4 rounded-2xl border border-rose-500/20 bg-rose-500/5 dark:bg-rose-950/20 flex flex-col justify-between">
          <StatusBadge status="OUT_OF_STOCK" />
          <div className="mt-3">
            <span className="text-2xl font-black text-slate-900 dark:text-white">{kpis.stockBreakdown.outOfStock}</span>
            <p className="text-xs text-slate-500">Urgence réassort</p>
          </div>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Évolution des Ventes (MAD)</CardTitle>
            <CardDescription>Tendance hebdomadaire du chiffre d'affaires du réseau</CardDescription>
          </CardHeader>
          <CardContent>
            <SalesEvolutionChart data={salesTrends} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Répartition de l'État du Stock</CardTitle>
            <CardDescription>Ventilation par catégorie de statut</CardDescription>
          </CardHeader>
          <CardContent>
            <StockDistributionChart data={stockDistribution} />
          </CardContent>
        </Card>
      </div>

      {/* Secondary Row: Top Sellers & Store Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Top Ventes Réseau</CardTitle>
              <CardDescription>Articles les plus vendus cette semaine</CardDescription>
            </div>
            <Link href="/sales">
              <Button variant="ghost" size="sm">
                Voir tout <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <TopSellersChart data={topProducts} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Comparaison Inter-Magasins</CardTitle>
              <CardDescription>Nombre d'articles en stock faible ou en rupture</CardDescription>
            </div>
            <Link href="/transfers">
              <Button variant="ghost" size="sm">
                Optimiser Transferts <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <StoreComparisonChart data={storeComparisons} />
          </CardContent>
        </Card>
      </div>

      {/* Low Rotation Alert Card */}
      <Card className="border-amber-200 dark:border-amber-900/50 bg-amber-50/50 dark:bg-amber-950/10">
        <CardHeader>
          <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-bold">
            <ShieldAlert className="h-5 w-5 text-amber-600" />
            <span>Surveillance des Produits à Faible Rotation (Surstock Potential)</span>
          </div>
          <CardDescription>
            Articles sans mouvement depuis plus de 30 jours nécessitant une action commerciale ou un transfert.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {lowRotationProducts.map((p) => (
              <div key={p.id} className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs">
                <span className="text-xs font-semibold text-slate-400 block">{p.category}</span>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">{p.name}</h4>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="text-slate-600 dark:text-slate-400">Stock: <strong className="text-slate-900 dark:text-white">{p.currentStock} units</strong></span>
                  <span className="font-bold text-amber-600 bg-amber-100 dark:bg-amber-950 px-2 py-0.5 rounded-md">
                    {p.daysInactive} jours inactif
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
