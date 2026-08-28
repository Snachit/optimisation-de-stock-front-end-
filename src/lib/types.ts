export type Role = 'ADMIN' | 'STORE_MANAGER' | 'EMPLOYEE';

export type StockStatus = 'NORMAL' | 'LOW' | 'AT_RISK' | 'OUT_OF_STOCK';

export type AlertSeverity = 'CRITICAL' | 'WARNING' | 'INFO';

export type RecommendationType = 'REPLENISHMENT' | 'TRANSFER';

export type RecommendationStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED';

export type MovementType = 'IN' | 'OUT' | 'TRANSFER' | 'ADJUSTMENT';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  storeId?: string;
  storeName?: string;
}

export interface Store {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  managerId?: string;
  managerName?: string;
  totalProductsCount?: number;
  outOfStockCount?: number;
  totalValueMAD?: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  supplier: string;
  minThreshold: number;
  maxThreshold: number;
  unitPrice: number;
  isPerishable: boolean;
  shelfLifeDays?: number;
  totalStock?: number;
  overallStatus?: StockStatus;
}

export interface InventoryItem {
  id: string;
  productId: string;
  storeId: string;
  currentStock: number;
  reservedStock: number;
  minThreshold: number;
  maxThreshold: number;
  status: StockStatus;
  lastRestockDate: string;
  expirationDate?: string;
  product?: Product;
  store?: Store;
}

export interface Sale {
  id: string;
  storeId: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  saleDate: string;
  productName?: string;
  storeName?: string;
  category?: string;
}

export interface Alert {
  id: string;
  storeId: string;
  productId: string;
  severity: AlertSeverity;
  message: string;
  isRead: boolean;
  createdAt: string;
  productName?: string;
  storeName?: string;
  sku?: string;
}

export interface Recommendation {
  id: string;
  storeId: string;
  productId: string;
  targetStoreId?: string;
  type: RecommendationType;
  suggestedQuantity: number;
  status: RecommendationStatus;
  reasoning: string;
  createdAt: string;
  productName?: string;
  storeName?: string;
  targetStoreName?: string;
  currentStock?: number;
  minThreshold?: number;
}

export interface StockMovement {
  id: string;
  storeId: string;
  productId: string;
  targetStoreId?: string;
  type: MovementType;
  quantity: number;
  reference: string;
  reasoning?: string;
  timestamp: string;
  productName?: string;
  storeName?: string;
  targetStoreName?: string;
}

export interface DashboardKPIs {
  trackedProducts: number;
  totalStockValueMAD: number;
  pendingRecommendationsCount: number;
  criticalAlertsCount: number;
  stockBreakdown: {
    normal: number;
    low: number;
    atRisk: number;
    outOfStock: number;
  };
}

export interface SalesTrendData {
  date: string;
  salesVolume: number;
  revenueMAD: number;
}

export interface StockDistributionData {
  name: string;
  value: number;
  color: string;
  status: StockStatus;
}

export interface StoreComparisonData {
  storeName: string;
  totalStock: number;
  stockValue: number;
  lowStockItems: number;
  outOfStockItems: number;
}

export interface DashboardSummary {
  kpis: DashboardKPIs;
  salesTrends: SalesTrendData[];
  stockDistribution: StockDistributionData[];
  topProducts: { id: string; name: string; category: string; salesCount: number; revenueMAD: number }[];
  lowRotationProducts: { id: string; name: string; category: string; currentStock: number; daysInactive: number }[];
  storeComparisons: StoreComparisonData[];
}

export interface TransferSuggestion {
  productId: string;
  productName: string;
  sku: string;
  category: string;
  sourceStoreId: string;
  sourceStoreName: string;
  sourceStock: number;
  targetStoreId: string;
  targetStoreName: string;
  targetStock: number;
  targetMinThreshold: number;
  suggestedTransferQty: number;
  reasoning: string;
}
