# Finance Dashboard UI

A single-page **finance dashboard** built with **React (Vite)** and **Tailwind CSS v4**. It uses **mock data**, **client-side role simulation**, **Recharts** for visualizations, and **localStorage** for persistence. A small **mock API** layer demonstrates async loading with a simulated network delay.

## Live demo

Deployed on Vercel: **[https://finanace-dashboard-orcin.vercel.app/](https://finanace-dashboard-orcin.vercel.app/)**

## Quick start

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

```bash
npm run build   
npm run preview 
npm run lint    
```

## Features (assignment checklist)

### Dashboard overview

- **Summary cards**: total balance, total income, total expenses (INR formatting).
- **Time-based chart**: cumulative **balance trend** over time (area chart).
- **Categorical chart**: **spending breakdown** by category (pie chart; expenses only).

### Transactions

- Table columns: **date**, **category**, **note**, **amount**, **type**.
- **Filtering**: type (all / income / expense), category, free-text **search** (category + note).
- **Sorting**: by date or amount, ascending or descending.
- **Export**: download current transaction list as **CSV** or **JSON**.

### Role-based UI (simulated)

- **Viewer**: read-only; cannot add, edit, or delete transactions.
- **Admin**: add transaction, edit row, delete row (with confirm).
- Role is chosen from a **dropdown** in the header (no backend).

### Insights

- **Highest spending category** (expenses).
- **Monthly comparison** between the last two calendar months present in the data (income & expense deltas).
- **Average expense** per expense line item and a short **observation** when data is one-sided (e.g. expenses only).

### State management

- **React Context** (`src/context/AppContext.jsx`) holds:

  - transactions (CRUD),
  - filters + sort,
  - role,
  - theme (light / dark).

### UI / UX

- Responsive layout (stacking grids, horizontal scroll for the table on small screens).
- **Dark mode** toggle (class on `<html>`, persisted).
- Empty states for charts, insights, and filtered transaction lists.

### Optional enhancements included

| Enhancement            | Where / how |
| ---------------------- | ----------- |
| Dark mode              | Header toggle + `localStorage` |
| Data persistence       | Transactions saved under `finance-dashboard-transactions` |
| Mock API integration   | `src/api/mockClient.js` — `fetchTransactions()` with delay; **Refresh (mock API)** button |
| Export                 | CSV + JSON buttons in filters row |
| Animations             | Light transitions on cards / modal backdrop (kept subtle) |

## Project structure (high level)

- `src/api/mockClient.js` — mock delayed fetch + `localStorage` read/write helpers.
- `src/context/AppContext.jsx` — app state and actions.
- `src/data/transactions.js` — seed transactions (multi-month for charts/insights).
- `src/utils/calculations.js` — summaries, trend series, category totals, monthly comparison.
- `src/utils/queryTransactions.js` — filter + sort pipeline for the table.
- `src/utils/exportData.js` — CSV/JSON download helpers.
- `src/components/dashboard/*` — summary + charts.
- `src/components/transactions/*` — filters, table, modal.
- `src/components/insights/InsightsPanel.jsx` — insight copy + layout.

## Approach

- **No backend**: everything runs in the browser; roles are **frontend-only** for demonstration.
- **Charts**: Recharts keeps the implementation readable while meeting the visualization requirements.
- **Persistence**: writes on every transaction change so refreshes keep data; **Refresh (mock API)** re-reads storage after a delay to mimic a network round-trip.

## Browser support

Modern evergreen browsers (Chrome, Firefox, Safari, Edge) with ES modules and `localStorage`.
