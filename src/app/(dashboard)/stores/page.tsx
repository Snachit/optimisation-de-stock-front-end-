"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { useStores } from "@/hooks/useStores";
import { useUIStore } from "@/lib/store";
import { Store } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Store as StoreIcon, Plus, MapPin, Phone, User as UserIcon, ArrowRight, Trash2, Edit } from "lucide-react";
import { formatMAD } from "@/lib/utils";
import { useRouter } from "next/navigation";

export default function StoresPage() {
  const { stores, isLoading, createStore, updateStore, deleteStore } = useStores();
  const setSelectedStoreId = useUIStore((state) => state.setSelectedStoreId);
  const router = useRouter();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingStore, setEditingStore] = useState<Store | null>(null);
  const [formData, setFormData] = useState({ name: "", city: "", address: "", phone: "", managerName: "" });

  const handleOpenCreate = () => {
    setEditingStore(null);
    setFormData({ name: "", city: "", address: "", phone: "", managerName: "" });
    setIsDialogOpen(true);
  };

  const handleOpenEdit = (store: Store) => {
    setEditingStore(store);
    setFormData({
      name: store.name,
      city: store.city,
      address: store.address,
      phone: store.phone,
      managerName: store.managerName || "",
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingStore) {
      updateStore({ id: editingStore.id, data: formData });
    } else {
      createStore(formData);
    }
    setIsDialogOpen(false);
  };

  const handleSelectStore = (storeId: string) => {
    setSelectedStoreId(storeId);
    router.push("/dashboard");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Magasins & Points de Vente"
        description="Gestion des supermarchés, hypermarchés et comptoirs Carrefour Maroc"
        actions={
          <Button onClick={handleOpenCreate} className="gap-2">
            <Plus className="h-4 w-4" /> Ajouter un Magasin
          </Button>
        }
      />

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Skeleton className="h-64 rounded-2xl" />
          <Skeleton className="h-64 rounded-2xl" />
          <Skeleton className="h-64 rounded-2xl" />
        </div>
      ) : stores.length === 0 ? (
        <EmptyState title="Aucun magasin enregistré" action={<Button onClick={handleOpenCreate}>Créer un magasin</Button>} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stores.map((store) => (
            <Card key={store.id} className="group hover:shadow-lg transition-all duration-200 border-slate-200 dark:border-slate-800">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#003883] dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2.5 py-1 rounded-md">
                    {store.city}
                  </span>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon" onClick={() => handleOpenEdit(store)}>
                      <Edit className="h-4 w-4 text-slate-500" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => deleteStore(store.id)}>
                      <Trash2 className="h-4 w-4 text-rose-500" />
                    </Button>
                  </div>
                </div>
                <CardTitle className="mt-2 text-xl">{store.name}</CardTitle>
                <CardDescription className="flex items-center gap-1 text-xs">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  {store.address}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm py-2">
                <div className="flex items-center justify-between text-xs py-1 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 flex items-center gap-1">
                    <UserIcon className="h-3.5 w-3.5" /> Directeur Magasin:
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">{store.managerName || "Non assigné"}</span>
                </div>
                <div className="flex items-center justify-between text-xs py-1 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 flex items-center gap-1">
                    <Phone className="h-3.5 w-3.5" /> Contact:
                  </span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{store.phone}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1 text-center">
                  <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800">
                    <span className="text-xs text-slate-400 block">Valeur Stock</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {store.totalValueMAD ? formatMAD(store.totalValueMAD) : "0 MAD"}
                    </span>
                  </div>
                  <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950/30">
                    <span className="text-xs text-rose-500 block">Ruptures</span>
                    <span className="text-sm font-bold text-rose-600 dark:text-rose-400">
                      {store.outOfStockCount || 0} articles
                    </span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="pt-3">
                <Button onClick={() => handleSelectStore(store.id)} variant="outline" className="w-full justify-between">
                  <span>Accéder au Tableau Scopé</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Dialog Form for Create / Edit */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingStore ? "Modifier le Magasin" : "Créer un Nouveau Magasin"}</DialogTitle>
            <DialogDescription>Renseignez les détails géographiques et administratifs du magasin.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Nom du Magasin</label>
              <Input
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ex: Carrefour Market Gauthier"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Ville</label>
                <Input
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="Casablanca, Rabat..."
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Téléphone</label>
                <Input
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+212 522..."
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Adresse</label>
              <Input
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Avenue, Quartier..."
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Directeur / Responsable Magasin</label>
              <Input
                value={formData.managerName}
                onChange={(e) => setFormData({ ...formData, managerName: e.target.value })}
                placeholder="Nom du Directeur"
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)}>
                Annuler
              </Button>
              <Button type="submit">{editingStore ? "Mettre à jour" : "Enregistrer Magasin"}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
