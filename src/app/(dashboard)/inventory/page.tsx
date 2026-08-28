"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { EmptyState } from "@/components/common/EmptyState";
import { useInventory } from "@/hooks/useInventory";
import { useStockMovements } from "@/hooks/useStockMovements";
import { useUIStore } from "@/lib/store";
import { InventoryItem } from "@/lib/types";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate } from "@/lib/utils";
import { Boxes, ArrowUpDown, Sparkles, RefreshCw, Layers } from "lucide-react";
import { toast } from "sonner";

export default function InventoryPage() {
  const selectedStoreId = useUIStore((state) => state.selectedStoreId);
  const [statusFilter, setStatusFilter] = useState("ALL");

  const { inventory, isLoading, updateStock } = useInventory({
    storeId: selectedStoreId,
    status: statusFilter,
  });

  const { createMovement } = useStockMovements();

  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [isMovementModalOpen, setIsMovementModalOpen] = useState(false);
  const [movementType, setMovementType] = useState<"IN" | "OUT" | "ADJUSTMENT">("IN");
  const [movementQty, setMovementQty] = useState(10);
  const [movementReason, setMovementReason] = useState("");

  const handleOpenMovementModal = (item: InventoryItem) => {
    setSelectedItem(item);
    setMovementQty(10);
    setMovementReason("Reçu livraison centrale");
    setIsMovementModalOpen(true);
  };

  const handleSaveMovement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) return;

    const newStock =
      movementType === "IN"
        ? selectedItem.currentStock + movementQty
        : movementType === "OUT"
          ? Math.max(0, selectedItem.currentStock - movementQty)
          : movementQty;

    updateStock({ id: selectedItem.id, currentStock: newStock });

    createMovement({
      storeId: selectedItem.storeId,
      productId: selectedItem.productId,
      type: movementType,
      quantity: movementQty,
      reference: `MVT-${Math.floor(Date.now() / 1000)}`,
      reasoning: movementReason,
      productName: selectedItem.product?.name,
      storeName: selectedItem.store?.name,
    });

    setIsMovementModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="État du Stock par Magasin"
        description="Niveaux en temps réel, alertes de sous-stockage et ajustements d'inventaire"
      />

      {/* Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
          <Layers className="h-4 w-4 text-[#003883] dark:text-blue-400" />
          <span>Filtrer par Statut:</span>
        </div>

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Statut de Stock" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">Tous les statuts</SelectItem>
            <SelectItem value="NORMAL">Normal 🟢</SelectItem>
            <SelectItem value="LOW">Stock Faible 🟡</SelectItem>
            <SelectItem value="AT_RISK">Rupture Imminente 🟠</SelectItem>
            <SelectItem value="OUT_OF_STOCK">Rupture de Stock 🔴</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <div className="space-y-2">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      ) : inventory.length === 0 ? (
        <EmptyState title="Aucun produit d'inventaire trouvé" />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Produit / Référence</TableHead>
              <TableHead>Magasin</TableHead>
              <TableHead className="text-center">Stock Actuel</TableHead>
              <TableHead className="text-center">Min / Max</TableHead>
              <TableHead className="text-center">Dernier Réassort</TableHead>
              <TableHead className="text-center">Statut</TableHead>
              <TableHead className="text-right">Actions Rapides</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventory.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-900 dark:text-white">{item.product?.name || "Produit Inconnu"}</span>
                    <span className="text-xs font-mono text-slate-400">{item.product?.sku}</span>
                  </div>
                </TableCell>
                <TableCell className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  {item.store?.name || "Magasin General"}
                </TableCell>
                <TableCell className="text-center">
                  <span className="text-base font-extrabold text-slate-900 dark:text-white">
                    {item.currentStock}
                  </span>
                  <span className="text-[11px] text-slate-400 block">dont {item.reservedStock} réservés</span>
                </TableCell>
                <TableCell className="text-center text-xs text-slate-500">
                  <span className="text-amber-600 font-bold">{item.minThreshold}</span> / {item.maxThreshold} u.
                </TableCell>
                <TableCell className="text-center text-xs text-slate-500">
                  {formatDate(item.lastRestockDate)}
                </TableCell>
                <TableCell className="text-center">
                  <StatusBadge status={item.status} />
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5 rounded-xl text-xs"
                    onClick={() => handleOpenMovementModal(item)}
                  >
                    <ArrowUpDown className="h-3.5 w-3.5 text-[#003883]" />
                    Mouvement Stock
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {/* Movement Trigger Modal */}
      <Dialog open={isMovementModalOpen} onOpenChange={setIsMovementModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enregistrer un Mouvement de Stock</DialogTitle>
            <DialogDescription>
              {selectedItem?.product?.name} — Stock Actuel: <strong>{selectedItem?.currentStock} unités</strong>
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSaveMovement} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Type de Mouvement</label>
              <Select value={movementType} onValueChange={(val: "IN" | "OUT" | "ADJUSTMENT") => setMovementType(val)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="IN">Entrée Stock (Réassort Fournisseur / Réception)</SelectItem>
                  <SelectItem value="OUT">Sortie Stock (Vente / Casse / Perte)</SelectItem>
                  <SelectItem value="ADJUSTMENT">Ajustement d'Inventaire Physique</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Quantité</label>
              <Input
                type="number"
                min="1"
                required
                value={movementQty}
                onChange={(e) => setMovementQty(parseInt(e.target.value) || 1)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Motif / Justification</label>
              <Input
                value={movementReason}
                onChange={(e) => setMovementReason(e.target.value)}
                placeholder="N° Bon de Livraison ou Justificatif"
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setIsMovementModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Valider Mouvement</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
