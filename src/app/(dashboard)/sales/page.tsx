"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { useSales } from "@/hooks/useSales";
import { useProducts } from "@/hooks/useProducts";
import { useUIStore } from "@/lib/store";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp, Plus, Calendar, DollarSign, ShoppingCart } from "lucide-react";
import { formatMAD, formatDate } from "@/lib/utils";

export default function SalesPage() {
  const selectedStoreId = useUIStore((state) => state.selectedStoreId);
  const { sales, isLoading, recordSale } = useSales({ storeId: selectedStoreId });
  const { products } = useProducts();

  const [isRecordOpen, setIsRecordOpen] = useState(false);
  const [selectedProdId, setSelectedProdId] = useState(products[0]?.id || "prod-1");
  const [quantity, setQuantity] = useState(1);

  const totalSalesRevenue = sales.reduce((acc, curr) => acc + curr.totalAmount, 0);
  const totalVolume = sales.reduce((acc, curr) => acc + curr.quantity, 0);

  const handleRecordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetProd = products.find((p) => p.id === selectedProdId) || products[0];
    recordSale({
      storeId: selectedStoreId === "ALL" ? "str-casablanca-1" : selectedStoreId,
      productId: selectedProdId,
      quantity,
      unitPrice: targetProd?.unitPrice || 20,
    });
    setIsRecordOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Suivi des Ventes & Rotation"
        description="Historique des encaissements en caisse et performance par référence"
        actions={
          <Button onClick={() => setIsRecordOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" /> Enregistrer Vente
          </Button>
        }
      />

      {/* Summary KPI Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950 text-[#003883] dark:text-blue-400">
            <DollarSign className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Total Chiffre d'Affaires</span>
            <span className="text-xl font-bold text-slate-900 dark:text-white">{formatMAD(totalSalesRevenue)}</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
            <ShoppingCart className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Volume Total Vendu</span>
            <span className="text-xl font-bold text-slate-900 dark:text-white">{totalVolume} unités</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-center gap-4">
          <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400">
            <TrendingUp className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Panier Moyen Estimé</span>
            <span className="text-xl font-bold text-slate-900 dark:text-white">
              {sales.length > 0 ? formatMAD(totalSalesRevenue / sales.length) : "0 MAD"}
            </span>
          </div>
        </div>
      </div>

      {/* Sales Log Table */}
      {isLoading ? (
        <Skeleton className="h-48 w-full rounded-2xl" />
      ) : sales.length === 0 ? (
        <EmptyState title="Aucune vente enregistrée" />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date / Heure</TableHead>
              <TableHead>Article</TableHead>
              <TableHead>Magasin</TableHead>
              <TableHead className="text-center">Quantité Vendue</TableHead>
              <TableHead className="text-right">Prix Unitaire</TableHead>
              <TableHead className="text-right">Montant Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sales.map((sale) => (
              <TableRow key={sale.id}>
                <TableCell className="text-xs text-slate-500 font-medium">
                  {formatDate(sale.saleDate)}
                </TableCell>
                <TableCell className="font-bold text-slate-900 dark:text-white">
                  {sale.productName}
                </TableCell>
                <TableCell className="text-xs text-slate-600 dark:text-slate-400">
                  {sale.storeName}
                </TableCell>
                <TableCell className="text-center font-bold text-slate-900 dark:text-white">
                  {sale.quantity}
                </TableCell>
                <TableCell className="text-right text-xs text-slate-500">
                  {formatMAD(sale.unitPrice)}
                </TableCell>
                <TableCell className="text-right font-extrabold text-emerald-600 dark:text-emerald-400">
                  {formatMAD(sale.totalAmount)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {/* Modal Record Sale */}
      <Dialog open={isRecordOpen} onOpenChange={setIsRecordOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Saisie d'une Vente Directe Caisse</DialogTitle>
            <DialogDescription>Simuler la vente d'un article pour mettre à jour le stock en temps réel.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleRecordSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Sélectionner l'article</label>
              <Select value={selectedProdId} onValueChange={setSelectedProdId}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {products.map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.name} ({formatMAD(p.unitPrice)})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Quantité Vendue</label>
              <Input
                type="number"
                min="1"
                required
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setIsRecordOpen(false)}>
                Annuler
              </Button>
              <Button type="submit">Enregistrer Vente</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
