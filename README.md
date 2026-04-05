# 💰 Artham's Finance Dashboard

An ocean-themed personal finance tracker built with React — fully component-based, zero external UI libraries.

## Features

- **Overview** — Welcome banner, 4 summary cards, SVG line chart, donut chart, achievement badges
- **Transactions** — Full CRUD (add / edit / delete), category + type + search filters, sort, pagination, CSV export
- **Insights** — Top spending category, monthly income vs expense bars, smart tips, income source breakdown
- **Money Mood** — Daily mood tracker with 7-day history, Financial Wellness Score ring
- **Goals** — Savings goals with progress bars & add-funds, 52-week savings challenge grid
- **Dark Mode** — Toggle persisted to localStorage
- **Role Switcher** — Admin (full CRUD) vs Viewer (read-only)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start

# Production build
npm run build
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── App.jsx                          # Root – wires all pieces together
├── index.js                         # React entry point
├── styles/
│   └── global.css                   # Keyframes, scrollbar, utility classes
│
├── data/
│   └── constants.js                 # Categories, moods, dummy transactions/goals, achievements
│
├── utils/
│   ├── helpers.js                   # Pure fns: fmtCurrency, formatDate, totalIncome, exportCSV…
│   └── theme.js                     # makeTheme(dark) → style token objects
│
├── hooks/
│   ├── useToasts.js                 # Toast notification queue
│   ├── useTransactions.js           # CRUD + filter/sort/pagination state
│   ├── useGoals.js                  # Goals CRUD
│   └── useMood.js                   # Daily mood + 7-day history
│
└── components/
    ├── layout/
    │   ├── TopNav.jsx               # Logo, theme toggle, role picker, streak badge
    │   └── TabNav.jsx               # Pill tab navigation
    ├── ui/
    │   ├── ToastContainer.jsx       # Fixed toast stack
    │   ├── ProgressBar.jsx          # Reusable animated progress bar
    │   ├── LineChart.jsx            # SVG area + line chart (balance trend)
    │   └── DonutChart.jsx           # SVG pie/donut + legend (spending)
    ├── modals/
    │   ├── TransactionModal.jsx     # Add / edit transaction form
    │   └── GoalModal.jsx            # Create savings goal form
    └── tabs/
        ├── Overview.jsx             # Summary cards + charts + achievements
        ├── Transactions.jsx         # Filterable list + CRUD
        ├── Insights.jsx             # Analytics cards
        ├── MoneyMood.jsx            # Mood tracker + wellness ring
        └── Goals.jsx                # Goals list + 52-week challenge
```

## Tech Stack

- **React 18** (Create React App)
- **No external UI libraries** — all styling is inline JS + a minimal global CSS file
- **localStorage** — dark mode preference persisted across sessions

# Zorvyn-Assignment