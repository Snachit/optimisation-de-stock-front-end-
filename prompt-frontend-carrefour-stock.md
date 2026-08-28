# Prompt — Build the Frontend for "Carrefour Morocco — Smart Stock Optimization"

You are a senior frontend engineer with a strong eye for modern, clean UI/UX. Build a complete, responsive, production-quality frontend for the Carrefour stock optimization prototype, consuming the existing Express/PostgreSQL backend (REST API under `/api/v1`, documented via Swagger at `/api/docs`).

## Required tech stack

- **Framework**: Next.js (App Router, TypeScript)
- **Styling**: Tailwind CSS
- **UI components**: shadcn/ui (Radix-based) — use it as the base for every interactive component (dialogs, dropdowns, tables, forms, tabs, sheets, toasts)
- **Data fetching / caching**: TanStack Query (React Query) for all server state — no manual `useEffect` fetch spaghetti
- **Forms & validation**: React Hook Form + Zod (share/mirror the same validation logic as the backend where relevant)
- **Charts**: Recharts (for sales trends, stock evolution, top products, store comparisons)
- **State (client-only, non-server)**: Zustand for lightweight UI/global state (e.g. selected store, sidebar collapsed) — keep it minimal, most state should live in React Query
- **Auth**: JWT stored in an httpOnly-friendly pattern — use Next.js middleware + a server-side session/cookie approach (not raw localStorage) to protect routes and attach the token to API calls
- **Icons**: lucide-react
- **Tables**: TanStack Table (headless) styled with shadcn/ui table primitives, for sortable/filterable data-heavy views
- **Notifications**: shadcn/ui `sonner` toast for success/error feedback
- **Dark mode**: `next-themes`, toggle in the header, fully themed (charts and shadcn components should respect it)

Feel free to also add: `date-fns` for date handling, skeleton loaders (shadcn `Skeleton`) for every async view, and `nuqs` or URL search params for filter state so views are shareable/bookmarkable.

## Design direction

- Clean, modern retail/SaaS dashboard aesthetic — think Linear/Vercel-dashboard level of polish, not a generic admin template. Avoid the "default shadcn demo" look: pick a deliberate accent color (something that nods to Carrefour's palette without copying their logo/brand assets), a clear type scale, and generous whitespace.
- Fully responsive: sidebar collapses to a bottom nav or slide-over drawer on mobile; tables become card lists or horizontally scrollable on small screens; dashboard KPI cards reflow from a 4-column grid to a stacked layout.
- Consistent status colors across the whole app for stock states: 🟢 `NORMAL`, 🟡 `LOW`, 🟠 `AT_RISK`, 🔴 `OUT_OF_STOCK` — define these once as a shared badge component, reuse everywhere (tables, dashboard, product detail, alerts).
- Empty states, loading states (skeletons, not spinners where possible), and error states designed intentionally for every data view — not left as default browser text.

## Information architecture / pages

Mirror the backend's modules, role-aware (see Auth & roles below):

1. **`/login`** — clean auth screen, form validated with Zod, error handling for bad credentials.
2. **`/dashboard`** — KPI cards (tracked products, stock status breakdown, pending recommendations, total stock value), charts (sales evolution, stock status distribution, top sellers, low-rotation products), store selector for `ADMIN` (switches the whole dashboard context), scoped automatically for `STORE_MANAGER`/`EMPLOYEE`.
3. **`/stores`** (Admin only) — list/create/edit/delete stores, each store card links to its own scoped dashboard.
4. **`/products`** — searchable, filterable, paginated product table (category, supplier, stock status), product detail page/sheet showing per-store inventory, sales history chart, and expiration info if applicable. Create/edit product via a shadcn `Dialog`/`Sheet` form.
5. **`/inventory`** — the stock-status view: filterable by store/category/status, quick actions to trigger a stock movement or generate a recommendation directly from a row.
6. **`/sales`** — sales table + stats view (daily/weekly/monthly toggle, best sellers, low-rotation list), date-range filter.
7. **`/alerts`** — feed of alerts grouped by severity, filter by store/type/read-unread, mark-as-read action, unread count badge in the sidebar/header.
8. **`/recommendations`** — table of pending/decided recommendations, per-row action to Accept (as-is) or Modify (inline quantity edit) with optimistic UI update via React Query.
9. **`/transfers`** (or a tab inside product detail) — the cross-store comparison view for a given product: table of stock/demand per store, highlighted transfer suggestions, a button to create the `TRANSFER` stock movement pre-filled from the suggestion.
10. **`/stock-movements`** — full movement history, filterable by product/store/type, color-coded by movement type.
11. **`/users`** (Admin only) — manage users and roles, assign a store to `STORE_MANAGER`/`EMPLOYEE`.
12. **`/settings`** or account menu — profile info, logout, theme toggle.

## Auth & roles

- Route protection via Next.js middleware: unauthenticated users redirected to `/login`; role-gated pages (`/stores`, `/users`) return a 403-style UI or are hidden entirely from navigation for non-admins.
- A shared `useAuth`/session hook exposes the current user, role, and store scope; every data-fetching hook automatically scopes requests to the user's store unless they're `ADMIN`.
- Sidebar navigation renders conditionally based on role — don't just hide via CSS, don't render the links at all for unauthorized roles.

## Architecture & code quality requirements

- App Router structure with route groups, e.g. `(auth)/login`, `(dashboard)/dashboard`, `(dashboard)/products`, etc., sharing a dashboard layout (sidebar + header + breadcrumbs).
- A typed API client layer (`lib/api/*.ts`) wrapping `fetch` calls to the backend, one module per resource (stores, products, sales, inventory, alerts, recommendations, stock-movements, users, dashboard), all typed against shared TypeScript types/interfaces matching the backend's response shapes.
- One React Query hook per endpoint (`useProducts`, `useCreateProduct`, `useStockMovements`, etc.), with sensible `queryKey` structure, cache invalidation on mutations, and optimistic updates where it meaningfully improves UX (e.g. marking an alert as read, accepting a recommendation).
- Reusable components: `StatusBadge`, `KpiCard`, `DataTable` (generic, built on TanStack Table + shadcn), `EmptyState`, `PageHeader`, `ConfirmDialog`.
- Environment config via `.env.local` (`NEXT_PUBLIC_API_URL` or a server-only equivalent depending on the fetch strategy chosen).
- Basic accessibility: proper labels on all form fields, focus states, keyboard-navigable menus/dialogs (shadcn/Radix gives this by default — don't break it).

## Deliverable

Generate the full Next.js project: folder structure, all pages/layouts/components listed above, the typed API client layer, React Query hooks, Zustand store(s), auth middleware, and Tailwind/shadcn theme configuration (including a coherent color palette and dark mode). Wire every page to the real backend endpoints — no mocked data, aside from graceful loading/empty/error states while the API responds. Include a short `README.md` section explaining how to run the frontend (`bun install`, `.env.local` setup, `bun run dev`) against the already-running backend.
