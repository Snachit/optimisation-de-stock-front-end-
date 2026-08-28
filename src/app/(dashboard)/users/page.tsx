"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { useUsers } from "@/hooks/useUsers";
import { useStores } from "@/hooks/useStores";
import { User, Role } from "@/lib/types";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, Plus, Shield, Mail, Edit, Trash2, Store as StoreIcon } from "lucide-react";

export default function UsersPage() {
  const { users, isLoading, createUser, updateUser, deleteUser } = useUsers();
  const { stores } = useStores();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "EMPLOYEE" as Role,
    storeId: "",
  });

  const handleOpenCreate = () => {
    setEditingUser(null);
    setFormData({ name: "", email: "", role: "EMPLOYEE", storeId: stores[0]?.id || "" });
    setIsDialogOpen(true);
  };

  const handleOpenEdit = (u: User) => {
    setEditingUser(u);
    setFormData({
      name: u.name,
      email: u.email,
      role: u.role,
      storeId: u.storeId || "",
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedStore = stores.find((s) => s.id === formData.storeId);
    const dataToSave = {
      ...formData,
      storeName: selectedStore?.name,
    };

    if (editingUser) {
      updateUser({ id: editingUser.id, data: dataToSave });
    } else {
      createUser(dataToSave);
    }
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Gestion des Utilisateurs & Rôles"
        description="Administration des accès, permissions par rôle et affectation aux magasins"
        actions={
          <Button onClick={handleOpenCreate} className="gap-2">
            <Plus className="h-4 w-4" /> Nouvel Utilisateur
          </Button>
        }
      />

      {isLoading ? (
        <Skeleton className="h-48 w-full rounded-2xl" />
      ) : users.length === 0 ? (
        <EmptyState title="Aucun utilisateur trouvé" />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Utilisateur</TableHead>
              <TableHead>Rôle</TableHead>
              <TableHead>Magasin Assigné</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((u) => (
              <TableRow key={u.id}>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-900 dark:text-white">{u.name}</span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Mail className="h-3 w-3" /> {u.email}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                      u.role === "ADMIN"
                        ? "bg-purple-500/15 text-purple-700 dark:text-purple-400 border border-purple-500/20"
                        : u.role === "STORE_MANAGER"
                          ? "bg-blue-500/15 text-[#003883] dark:text-blue-400 border border-blue-500/20"
                          : "bg-slate-500/15 text-slate-700 dark:text-slate-300 border border-slate-500/20"
                    }`}
                  >
                    <Shield className="h-3.5 w-3.5" />
                    {u.role === "ADMIN" ? "Administrateur" : u.role === "STORE_MANAGER" ? "Directeur Magasin" : "Employé Stock"}
                  </span>
                </TableCell>
                <TableCell className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  {u.role === "ADMIN" ? "Accès Global Tous Magasins" : u.storeName || "Non affecté"}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="icon" onClick={() => handleOpenEdit(u)}>
                      <Edit className="h-4 w-4 text-slate-600" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => deleteUser(u.id)}>
                      <Trash2 className="h-4 w-4 text-rose-500" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {/* Form Modal */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingUser ? "Modifier l'utilisateur" : "Créer un utilisateur"}</DialogTitle>
            <DialogDescription>Définissez le rôle et le magasin affecté à l'utilisateur.</DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Nom Complet</label>
              <Input
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ex: Tariq Mansouri"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Email Professionnel</label>
              <Input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="t.mansouri@carrefour.ma"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Rôle</label>
                <Select value={formData.role} onValueChange={(val: Role) => setFormData({ ...formData, role: val })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ADMIN">ADMIN</SelectItem>
                    <SelectItem value="STORE_MANAGER">STORE_MANAGER</SelectItem>
                    <SelectItem value="EMPLOYEE">EMPLOYEE</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formData.role !== "ADMIN" && (
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Magasin d'Attachement</label>
                  <Select value={formData.storeId} onValueChange={(val) => setFormData({ ...formData, storeId: val })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Magasin" />
                    </SelectTrigger>
                    <SelectContent>
                      {stores.map((s) => (
                        <SelectItem key={s.id} value={s.id}>
                          {s.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)}>
                Annuler
              </Button>
              <Button type="submit">{editingUser ? "Enregistrer" : "Créer compte"}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
