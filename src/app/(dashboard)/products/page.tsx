"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { EmptyState } from "@/components/common/EmptyState";
import { useProducts } from "@/hooks/useProducts";
import { Product } from "@/lib/types";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Plus, Eye, Edit, Trash2, Package, Tag, Building2, AlertCircle, TrendingUp } from "lucide-react";
import { formatMAD } from "@/lib/utils";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const { products, isLoading, createProduct, updateProduct, deleteProduct } = useProducts({
    search,
    category: categoryFilter,
    status: statusFilter,
  });

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [formData, setFormData] = useState({
    sku: "",
    name: "",
    category: "Epicerie",
    supplier: "",
    minThreshold: 50,
    maxThreshold: 300,
    unitPrice: 15.0,
    isPerishable: false,
    shelfLifeDays: 30,
  });

  const handleOpenCreate = () => {
    setEditingProduct(null);
    setFormData({
      sku: `CRF-${Math.floor(1000 + Math.random() * 9000)}`,
      name: "",
      category: "Epicerie",
      supplier: "",
      minThreshold: 50,
      maxThreshold: 300,
      unitPrice: 15.0,
      isPerishable: false,
      shelfLifeDays: 30,
    });
    setIsFormOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      sku: product.sku,
      name: product.name,
      category: product.category,
      supplier: product.supplier,
      minThreshold: product.minThreshold,
      maxThreshold: product.maxThreshold,
      unitPrice: product.unitPrice,
      isPerishable: product.isPerishable,
      shelfLifeDays: product.shelfLifeDays || 30,
    });
    setIsFormOpen(true);
  };

  const handleOpenDetail = (product: Product) => {
    setSelectedProduct(product);
    setIsDetailOpen(true);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      updateProduct({ id: editingProduct.id, data: formData });
    } else {
      createProduct(formData);
    }
    setIsFormOpen(false);
  };

  const categories = ["ALL", "Produits Laitiers", "Epicerie", "Boissons", "Hygiène & Beauté", "Droguerie"];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Catalogue Produits"
        description="Référentiel centralisé des articles, seuils de réapprovisionnement et péremption"
        actions={
          <Button onClick={handleOpenCreate} className="gap-2">
            <Plus className="h-4 w-4" /> Nouveau Produit
          </Button>
        }
      />

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Rechercher par nom, SKU, fournisseur..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[170px]">
              <SelectValue placeholder="Catégorie" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat === "ALL" ? "Toutes les catégories" : cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[170px]">
              <SelectValue placeholder="Statut Stock" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">Tous les statuts</SelectItem>
              <SelectItem value="NORMAL">Normal 🟢</SelectItem>
              <SelectItem value="LOW">Faible 🟡</SelectItem>
              <SelectItem value="AT_RISK">Rupture Imminente 🟠</SelectItem>
              <SelectItem value="OUT_OF_STOCK">Rupture 🔴</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Products Table */}
      {isLoading ? (
        <div className="space-y-2">
          <Skeleton className="h-12 w-full rounded-xl" />
          <Skeleton className="h-12 w-full rounded-xl" />
          <Skeleton className="h-12 w-full rounded-xl" />
        </div>
      ) : products.length === 0 ? (
        <EmptyState title="Aucun produit trouvé" action={<Button onClick={handleOpenCreate}>Créer un produit</Button>} />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>SKU / Article</TableHead>
              <TableHead>Catégorie</TableHead>
              <TableHead>Fournisseur</TableHead>
              <TableHead className="text-right">Prix Unitaire</TableHead>
              <TableHead className="text-center">Seuils (Min / Max)</TableHead>
              <TableHead className="text-center">Statut Stock</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-xs font-mono font-bold text-slate-400">{product.sku}</span>
                    <span className="font-bold text-slate-900 dark:text-white">{product.name}</span>
                    {product.isPerishable && (
                      <span className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold">
                        ⚠️ Périssable ({product.shelfLifeDays} jours DLC)
                      </span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    <Tag className="h-3 w-3 text-slate-400" />
                    {product.category}
                  </span>
                </TableCell>
                <TableCell className="text-xs text-slate-600 dark:text-slate-400">{product.supplier}</TableCell>
                <TableCell className="text-right font-bold text-slate-900 dark:text-white">
                  {formatMAD(product.unitPrice)}
                </TableCell>
                <TableCell className="text-center text-xs font-semibold text-slate-600 dark:text-slate-400">
                  <span className="text-amber-600 dark:text-amber-400 font-bold">{product.minThreshold}</span> / {product.maxThreshold} u.
                </TableCell>
                <TableCell className="text-center">
                  <StatusBadge status={product.overallStatus || "NORMAL"} />
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="icon" title="Voir Fiche Détaillée" onClick={() => handleOpenDetail(product)}>
                      <Eye className="h-4 w-4 text-[#003883] dark:text-blue-400" />
                    </Button>
                    <Button variant="ghost" size="icon" title="Modifier" onClick={() => handleOpenEdit(product)}>
                      <Edit className="h-4 w-4 text-slate-600" />
                    </Button>
                    <Button variant="ghost" size="icon" title="Supprimer" onClick={() => deleteProduct(product.id)}>
                      <Trash2 className="h-4 w-4 text-rose-500" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {/* Product Detail Sheet */}
      <Sheet open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <SheetContent className="sm:max-w-lg">
          <SheetHeader>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                {selectedProduct?.sku}
              </span>
              <StatusBadge status={selectedProduct?.overallStatus || "NORMAL"} />
            </div>
            <SheetTitle className="text-2xl mt-1">{selectedProduct?.name}</SheetTitle>
            <SheetDescription>Fiche technique et état des stocks multi-magasins</SheetDescription>
          </SheetHeader>

          {selectedProduct && (
            <div className="mt-6 space-y-6">
              <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div>
                  <span className="text-xs text-slate-400 block">Prix Unitaire</span>
                  <span className="text-base font-bold text-slate-900 dark:text-white">{formatMAD(selectedProduct.unitPrice)}</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block">Catégorie</span>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{selectedProduct.category}</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block">Fournisseur</span>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{selectedProduct.supplier}</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block">Péremption</span>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {selectedProduct.isPerishable ? `${selectedProduct.shelfLifeDays} jours DLC` : "Non périssable"}
                  </span>
                </div>
              </div>

              {/* Per-Store Stock Breakdown */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-[#003883]" />
                  Répartition des Stocks par Magasin
                </h4>
                <div className="space-y-2">
                  <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">Carrefour Hyper Sidi Maârouf</p>
                      <p className="text-[11px] text-slate-500">Seuil min: {selectedProduct.minThreshold} u.</p>
                    </div>
                    <span className="text-sm font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-lg">
                      320 en stock
                    </span>
                  </div>
                  <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">Carrefour Market Agdal (Rabat)</p>
                      <p className="text-[11px] text-slate-500">Seuil min: {selectedProduct.minThreshold} u.</p>
                    </div>
                    <span className="text-sm font-bold text-amber-600 bg-amber-50 dark:bg-amber-950 px-2.5 py-1 rounded-lg">
                      180 en stock
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Create / Edit Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingProduct ? "Modifier le Produit" : "Ajouter un Produit au Catalogue"}</DialogTitle>
            <DialogDescription>Définissez les propriétés tarifaires et les seuils de réapprovisionnement.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitForm} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Code SKU</label>
                <Input
                  required
                  value={formData.sku}
                  onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                  placeholder="CRF-xxx"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Catégorie</label>
                <Select value={formData.category} onValueChange={(val) => setFormData({ ...formData, category: val })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Produits Laitiers">Produits Laitiers</SelectItem>
                    <SelectItem value="Epicerie">Epicerie</SelectItem>
                    <SelectItem value="Boissons">Boissons</SelectItem>
                    <SelectItem value="Hygiène & Beauté">Hygiène & Beauté</SelectItem>
                    <SelectItem value="Droguerie">Droguerie</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Désignation Produit</label>
              <Input
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ex: Lait Frais Entier Jaouda 1L"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Fournisseur</label>
                <Input
                  required
                  value={formData.supplier}
                  onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                  placeholder="Centrale Danone, Lesieur..."
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Prix Unitaire (MAD)</label>
                <Input
                  type="number"
                  step="0.5"
                  required
                  value={formData.unitPrice}
                  onChange={(e) => setFormData({ ...formData, unitPrice: parseFloat(e.target.value) || 0 })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Seuil Sécurité (Min)</label>
                <Input
                  type="number"
                  required
                  value={formData.minThreshold}
                  onChange={(e) => setFormData({ ...formData, minThreshold: parseInt(e.target.value) || 0 })}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Seuil Max Stock</label>
                <Input
                  type="number"
                  required
                  value={formData.maxThreshold}
                  onChange={(e) => setFormData({ ...formData, maxThreshold: parseInt(e.target.value) || 0 })}
                />
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setIsFormOpen(false)}>
                Annuler
              </Button>
              <Button type="submit">{editingProduct ? "Mettre à jour" : "Créer le produit"}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
