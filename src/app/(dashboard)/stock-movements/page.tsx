"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { useStockMovements } from "@/hooks/useStockMovements";
import { useUIStore } from "@/lib/store";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate, getMovementTypeConfig } from "@/lib/utils";
import { History, ArrowDownRight, ArrowUpRight, ArrowLeftRight, Settings2 } from "lucide-react";

export default function StockMovementsPage() {
  const selectedStoreId = useUIStore((state) => state.selectedStoreId);
  const [typeFilter, setTypeFilter] = useState("ALL");

  const { movements, isLoading } = useStockMovements({
    storeId: selectedStoreId,
    type: typeFilter,
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Historique des Mouvements de Stock"
        description="Journal d'audit inaltérable des entrées, sorties, transferts et réajustements d'inventaire"
      />

      {/* Filter Bar */}
      <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
          <History className="h-4 w-4 text-[#003883] dark:text-blue-400" />
          <span>Type de Mouvement:</span>
        </div>

        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Type de mouvement" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">Tous les mouvements</SelectItem>
            <SelectItem value="IN">Entrées (Réceptions) 📥</SelectItem>
            <SelectItem value="OUT">Sorties (Ventes/Perte) 📤</SelectItem>
            <SelectItem value="TRANSFER">Transferts Inter-Magasins 🔄</SelectItem>
            <SelectItem value="ADJUSTMENT">Ajustements 🛠️</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Movement Audit Table */}
      {isLoading ? (
        <Skeleton className="h-48 w-full rounded-2xl" />
      ) : movements.length === 0 ? (
        <EmptyState title="Aucun mouvement trouvé pour ce filtre" />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Horodatage</TableHead>
              <TableHead>Référence Bon / Pièce</TableHead>
              <TableHead>Article</TableHead>
              <TableHead className="text-center">Type Mouvement</TableHead>
              <TableHead className="text-center">Quantité</TableHead>
              <TableHead>Magasin(s)</TableHead>
              <TableHead>Motif / Remarque</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {movements.map((mov) => {
              const config = getMovementTypeConfig(mov.type);

              return (
                <TableRow key={mov.id}>
                  <TableCell className="text-xs text-slate-500 font-medium">
                    {formatDate(mov.timestamp)}
                  </TableCell>
                  <TableCell className="font-mono text-xs font-bold text-slate-700 dark:text-slate-300">
                    {mov.reference}
                  </TableCell>
                  <TableCell className="font-bold text-slate-900 dark:text-white">
                    {mov.productName}
                  </TableCell>
                  <TableCell className="text-center">
                    <span className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full border ${config.colorClass}`}>
                      {mov.type === "IN" ? (
                        <ArrowDownRight className="h-3.5 w-3.5" />
                      ) : mov.type === "OUT" ? (
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      ) : mov.type === "TRANSFER" ? (
                        <ArrowLeftRight className="h-3.5 w-3.5" />
                      ) : (
                        <Settings2 className="h-3.5 w-3.5" />
                      )}
                      {config.label}
                    </span>
                  </TableCell>
                  <TableCell className="text-center font-extrabold text-base text-slate-900 dark:text-white">
                    {mov.type === "IN" ? `+${mov.quantity}` : mov.type === "OUT" ? `-${mov.quantity}` : `${mov.quantity}`}
                  </TableCell>
                  <TableCell className="text-xs text-slate-600 dark:text-slate-400">
                    {mov.storeName}
                    {mov.targetStoreName && <span className="text-[#003883] font-bold block">→ {mov.targetStoreName}</span>}
                  </TableCell>
                  <TableCell className="text-xs text-slate-500 max-w-xs truncate">
                    {mov.reasoning || "-"}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
