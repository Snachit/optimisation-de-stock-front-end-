"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { useRecommendations } from "@/hooks/useRecommendations";
import { useUIStore } from "@/lib/store";
import { Recommendation } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Sparkles, CheckCircle2, XCircle, Edit3, ArrowRight, Truck, RefreshCw } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function RecommendationsPage() {
  const selectedStoreId = useUIStore((state) => state.selectedStoreId);
  const [statusFilter, setStatusFilter] = useState("PENDING");

  const { recommendations, isLoading, acceptRecommendation, rejectRecommendation } = useRecommendations({
    storeId: selectedStoreId,
    status: statusFilter,
  });

  const [editRec, setEditRec] = useState<Recommendation | null>(null);
  const [customQty, setCustomQty] = useState(10);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleOpenEditModal = (rec: Recommendation) => {
    setEditRec(rec);
    setCustomQty(rec.suggestedQuantity);
    setIsEditModalOpen(true);
  };

  const handleConfirmCustomQty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editRec) return;
    acceptRecommendation({ id: editRec.id, customQuantity: customQty });
    setIsEditModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Recommandations d'Optimisation AI"
        description="Suggestions automatisées de réassort fournisseur et de transferts d'équilibrage inter-magasins"
      />

      {/* Filter Tabs */}
      <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
          <Sparkles className="h-4 w-4 text-purple-600 dark:text-purple-400" />
          <span>Statut des Recommandations:</span>
        </div>

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[200px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="PENDING">En attente (Décision) ⏳</SelectItem>
            <SelectItem value="ACCEPTED">Acceptées ✅</SelectItem>
            <SelectItem value="REJECTED">Rejetées ❌</SelectItem>
            <SelectItem value="ALL">Toutes les recommandations</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-40 w-full rounded-2xl" />
          <Skeleton className="h-40 w-full rounded-2xl" />
        </div>
      ) : recommendations.length === 0 ? (
        <EmptyState
          title="Aucune recommandation dans ce statut"
          description="L'algorithme d'optimisation évalue continuellement les ventes pour vous suggérer des actions de stock."
        />
      ) : (
        <div className="space-y-4">
          {recommendations.map((rec) => (
            <Card key={rec.id} className="p-6 border-slate-200 dark:border-slate-800 hover:shadow-md transition-all">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                {/* Left side details */}
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        rec.type === "TRANSFER"
                          ? "bg-sky-500/10 text-sky-700 dark:text-sky-400 border border-sky-500/20"
                          : "bg-purple-500/10 text-purple-700 dark:text-purple-400 border border-purple-500/20"
                      }`}
                    >
                      {rec.type === "TRANSFER" ? "🔄 Transfert Inter-Magasin" : "📦 Commande Fournisseur"}
                    </span>

                    <span className="text-xs text-slate-400">• {formatDate(rec.createdAt)}</span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    {rec.productName}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/80 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                    💡 <strong>Analyse d'impact:</strong> {rec.reasoning}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-slate-500 pt-1">
                    <span>
                      Magasin Cible: <strong className="text-slate-900 dark:text-white">{rec.storeName}</strong>
                    </span>
                    {rec.targetStoreName && (
                      <span>
                        Magasin Source: <strong className="text-slate-900 dark:text-white">{rec.targetStoreName}</strong>
                      </span>
                    )}
                  </div>
                </div>

                {/* Right side Quantity & Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center gap-4 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 pt-4 lg:pt-0 lg:pl-6 shrink-0">
                  <div className="text-center sm:text-right">
                    <span className="text-xs text-slate-400 block">Quantité Suggérée</span>
                    <span className="text-2xl font-black text-purple-600 dark:text-purple-400">
                      {rec.suggestedQuantity} u.
                    </span>
                  </div>

                  {rec.status === "PENDING" ? (
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        onClick={() => acceptRecommendation({ id: rec.id })}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white gap-1.5 rounded-xl"
                      >
                        <CheckCircle2 className="h-4 w-4" /> Accepter
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleOpenEditModal(rec)}
                        className="gap-1.5 rounded-xl"
                      >
                        <Edit3 className="h-4 w-4" /> Modifier Quantité
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => rejectRecommendation({ id: rec.id })}
                        className="text-rose-500 hover:text-rose-600 hover:bg-rose-50"
                      >
                        <XCircle className="h-4 w-4" /> Rejeter
                      </Button>
                    </div>
                  ) : (
                    <span
                      className={`text-xs font-bold px-3 py-1.5 rounded-xl ${
                        rec.status === "ACCEPTED"
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                          : "bg-rose-500/15 text-rose-700 dark:text-rose-400"
                      }`}
                    >
                      {rec.status === "ACCEPTED" ? "✅ Recommandation Approuvée" : "❌ Recommandation Rejetée"}
                    </span>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Edit Custom Qty Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ajuster la Quantité à Commander / Transférer</DialogTitle>
            <DialogDescription>
              Article: <strong>{editRec?.productName}</strong>
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleConfirmCustomQty} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Nouvelle Quantité Personnalisée
              </label>
              <Input
                type="number"
                min="1"
                required
                value={customQty}
                onChange={(e) => setCustomQty(parseInt(e.target.value) || 1)}
              />
              <p className="text-xs text-slate-400">Quantité initiale recommandée: {editRec?.suggestedQuantity} unités.</p>
            </div>

            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setIsEditModalOpen(false)}>
                Annuler
              </Button>
              <Button type="submit">Valider & Générer Ordre</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
