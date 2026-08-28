import { create } from 'zustand';

interface UIState {
  selectedStoreId: string; // 'ALL' or store UUID
  sidebarCollapsed: boolean;
  mobileMenuOpen: boolean;
  setSelectedStoreId: (storeId: string) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  selectedStoreId: 'ALL',
  sidebarCollapsed: false,
  mobileMenuOpen: false,
  setSelectedStoreId: (storeId) => set({ selectedStoreId: storeId }),
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
}));
