# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Workflow

After every meaningful edit or change, commit it with a clear, descriptive message and push to the remote repository.

## Commands

```bash
npm run dev       # start dev server at localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build
npm run lint      # run ESLint
```

There is no test framework configured.

## Architecture

**Stack:** React 19, Vite, Tailwind CSS v4, Recharts, date-fns, uuid.

**Navigation** is handled entirely in `src/App.jsx` via `activePage` state and a `switch` — there is no React Router. To add a new page, add a case to the switch and a nav entry in `Sidebar.jsx`.

**State** lives in `src/context/ExpenseContext.jsx` (React Context + `useLocalStorage`). Every component that needs expense or budget data consumes it via the `useExpenses()` hook. The context exposes:
- Raw state: `expenses[]`, `budget`
- Mutations: `addExpense(data)`, `deleteExpense(id)`, `setBudget(amount)`
- Derived (memoized, current month only): `currentMonthExpenses`, `currentMonthSpent`, `budgetRemaining`, `totalSpent`

`budgetRemaining` is always `budget − currentMonthSpent` (can be negative). `totalSpent` is across all months.

**Persistence** uses `localStorage` keys `"expenses"` and `"budget"`. The `useLocalStorage` hook (`src/hooks/useLocalStorage.js`) is a thin wrapper that syncs React state with `localStorage` on every write.

**Categories** are the single source of truth in `src/constants/categories.js`. `CATEGORIES` drives form dropdowns and filters; `CATEGORY_COLORS` drives Recharts cells; `CATEGORY_BG` drives Tailwind badge classes. All three must stay in sync when adding or removing a category.

**Tailwind v4** — the CSS entry point uses `@import "tailwindcss"` (not the v3 `@tailwind` directives). Utility classes are applied inline; there is no `tailwind.config.js`.

**Formatting helpers** in `src/utils/helpers.js`: `formatCurrency` uses `en-US`/`USD` locale — change there if the currency needs to change. `aggregateByCategory` is used by `SpendingChart` to build Recharts `PieChart` data.
