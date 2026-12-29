# Ledger — Expense Manager

A production-grade personal finance manager built with **React + Vite + Tailwind CSS**.

## Features

- **Dashboard** — Overview stats, savings rate, 6-month bar chart, category pie chart, recent transactions
- **Transactions** — Full CRUD (Add / Edit / Delete), filter by type/category, search, payment method tracking
- **Salary** — Separate salary tracking with CRUD, employer/source fields
- **Budget Planner** — Set per-category limits, visual progress bars, over-budget alerts
- **Reports & Analytics** — Area chart trends, daily spending bar chart, payment method pie chart, category breakdown
- **Settings** — Export/import JSON backup, data overview, clear all data

## Tech Stack

- React 18
- Vite 5
- Tailwind CSS 3
- Recharts (charts)
- Lucide React (icons)
- LocalStorage (persistence)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
npm run preview
```

## Data Persistence

All data is stored in browser **LocalStorage**. Use the **Export Backup** feature in Settings to save a `.json` file regularly.

## Project Structure

```
src/
├── context/
│   └── ExpenseContext.jsx   # Global state (useReducer + Context)
├── components/
│   ├── Sidebar.jsx
│   ├── StatCards.jsx
│   ├── MonthSelector.jsx
│   ├── TransactionModal.jsx
│   ├── SalaryModal.jsx
│   └── ConfirmDialog.jsx
├── pages/
│   ├── Dashboard.jsx
│   ├── Transactions.jsx
│   ├── Salary.jsx
│   ├── Budget.jsx
│   ├── Reports.jsx
│   └── Settings.jsx
├── utils/
│   └── formatters.js
├── App.jsx
├── main.jsx
└── index.css
```
