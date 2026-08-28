"use client";

import React from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { useRecommendations } from "@/hooks/useRecommendations";
import { useStockMovements } from "@/hooks/useStockMovements";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeftRight, Building2, Check, ArrowRight, ShieldAlert } from "lucide-react";
import { toast } from "sonner";

export default function TransfersPage() {
  const { transferSuggestions, isLoadingTransfers } = useRecommendations();
  const { createMovement } = useStockMovements();

  const handleExecuteTransfer = (transfer: (typeof transferSuggestions)[0]) => {
    createMovement({
      storeId: transfer.sourceStoreId,
      targetStoreId: transfer.targetStoreId,
      productId: transfer.productId,
      type: "TRANSFER",
      quantity: transfer.suggestedTransferQty,
      reference: `TRF-${Math.floor(Date.now() / 1000)}`,
      reasoning: transfer.reasoning,
      productName: transfer.productName,
      storeName: transfer.sourceStoreName,
      targetStoreName: transfer.targetStoreName,
    });
    toast.success(`Ordre de transfert de ${transfer.suggestedTransferQty} unités émis avec succès !`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Équilibrage Inter-Magasins & Transferts"
        description="Résolution des ruptures locales par transfert direct depuis les magasins à fort surstock"
      />

      {/* Info Alert Box */}
      <Card className="border-sky-200 dark:border-sky-900 bg-sky-50/50 dark:bg-sky-950/20">
        <CardContent className="p-4 flex items-center gap-3">
          <ArrowLeftRight className="h-6 w-6 text-[#003883] dark:text-blue-400 shrink-0" />
          <p className="text-xs text-slate-700 dark:text-slate-300">
            L'algorithme analyse l'historique des ventes par magasin. Lorsqu'un magasin A est proche de la rupture et qu'un magasin B à proximité possède une couverture &gt; 30 jours, un <strong>transfert d'équilibrage</strong> est pré-généré pour éviter les coûts de réapprovisionnement externe.
          </p>
        </CardContent>
      </Card>

      {/* Suggestions Grid */}
      {isLoadingTransfers ? (
        <Skeleton className="h-48 w-full rounded-2xl" />
      ) : transferSuggestions.length === 0 ? (
        <EmptyState title="Aucune opportunité de transfert inter-magasins" description="Les niveaux de stock sont actuellement équilibrés dans tout le réseau Carrefour." />
      ) : (
        <div className="space-y-4">
          {transferSuggestions.map((item, idx) => (
            <Card key={idx} className="p-6 border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md transition-all">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                {/* Left Info */}
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                      {item.sku}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{item.category}</span>
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">{item.productName}</h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl">
                    💡 {item.reasoning}
                  </p>

                  {/* Flow Diagram Box */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="p-3 rounded-xl border border-emerald-500/30 bg-emerald-500/5">
                      <span className="text-[11px] text-emerald-600 font-bold uppercase block">Magasin Source (Surstock)</span>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{item.sourceStoreName}</p>
                      <span className="text-xs text-slate-500">Stock disponible: <strong>{item.sourceStock} unités</strong></span>
                    </div>

                    <div className="p-3 rounded-xl border border-rose-500/30 bg-rose-500/5">
                      <span className="text-[11px] text-rose-500 font-bold uppercase block">Magasin Cible (Rupture)</span>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{item.targetStoreName}</p>
                      <span className="text-xs text-slate-500">Stock actuel: <strong>{item.targetStock} unités</strong> (seuil min: {item.targetMinThreshold})</span>
                    </div>
                  </div>
                </div>

                {/* Right Action */}
                <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shrink-0 gap-3 min-w-[220px]">
                  <span className="text-xs text-slate-400 font-semibold uppercase">Transfert Recommandé</span>
                  <span className="text-3xl font-black text-[#003883] dark:text-blue-400">
                    {item.suggestedTransferQty} u.
                  </span>

                  <Button onClick={() => handleExecuteTransfer(item)} className="w-full gap-2 text-xs">
                    <Check className="h-4 w-4" /> Générer Ordre de Transfert
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
