# Carrefour Morocco — Smart Stock Optimization Frontend

Full-featured, responsive, production-ready Next.js (App Router, TypeScript) web application for stock optimization across Carrefour Morocco retail branches (Casablanca, Rabat, Marrakech, Tanger, etc.).

## 🚀 Quick Start Guide

### Prerequisites
- **Bun** (v1.3+ recommended) or **Node.js** (v20+)

### 1. Install Dependencies
```bash
bun install
```

### 2. Environment Configuration (`.env.local`)
Create or edit `.env.local` in the root directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1
```

### 3. Run Development Server
```bash
bun run dev
```
Open [http://localhost:3000](http://localhost:3000) or the port output in your terminal.

---

## 🎨 Tech Stack & Architecture Highlights

- **Framework**: Next.js (App Router, TypeScript)
- **Styling**: Tailwind CSS (Carrefour Royal Blue `#003883` & Crimson Red `#E2001A` branding)
- **UI Components**: Radix Primitives & shadcn/ui (Dialogs, Sheets, Dropdowns, Tables, Badges, Tabs)
- **Data Fetching & Cache**: TanStack Query (React Query) with automatic polling and optimistic UI updates
- **State Management**: Zustand for client-side UI filters & layout state
- **Charts**: Recharts (Sales Trends, Stock Distribution Pie, Top Sellers, Inter-Store Comparison)
- **Icons**: `lucide-react`
- **Notifications**: `sonner` Toast notifications
- **Theme**: `next-themes` (Dark/Light Mode toggle with full charts support)
- **Auth & Protection**: JWT stored in cookies & Next.js middleware protection (`/stores` and `/users` locked to `ADMIN`)

---

## 📄 Core Modules & Pages

1. **`/login`**: Authentication & demo role selector (`ADMIN`, `STORE_MANAGER`, `EMPLOYEE`).
2. **`/dashboard`**: Executive KPIs, sales trends, stock distribution, top products & low-rotation surveillance.
3. **`/stores`**: (Admin) Supermarket & Hypermarché branch management.
4. **`/products`**: Searchable & filterable catalogue, threshold configuration, per-store inventory drawer.
5. **`/inventory`**: Live stock status grid, stock movement trigger modal.
6. **`/sales`**: Sales log, revenue tracking & sale recording.
7. **`/alerts`**: Severity-grouped feed (`CRITICAL`, `WARNING`, `INFO`), mark as read.
8. **`/recommendations`**: AI replenishment & transfer suggestions with inline quantity modification.
9. **`/transfers`**: Inter-store stock balance visualizer & automated transfer generator.
10. **`/stock-movements`**: Unalterable movement audit trail (`IN`, `OUT`, `TRANSFER`, `ADJUSTMENT`).
11. **`/users`**: (Admin) User management & store assignment.
12. **`/settings`**: Profile info, dark mode toggle & API endpoints.
