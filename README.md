# Finance Dashboard

A modern, interactive finance dashboard built with React, TypeScript, and Tailwind CSS. Track your income, expenses, and gain insights into your spending patterns.

## Features

### Dashboard Overview
- **Summary Cards**: View total balance, total income, and total expenses at a glance
- **Monthly Trend Chart**: Visualize income and expenses over time with an interactive bar chart
- **Category Breakdown Chart**: See spending distribution across different categories with percentage breakdown

### Transactions Management
- **Complete Transaction List**: View all transactions with date, description, category, type, and amount
- **Pagination**: Browse results effortlessly with paginated views and adjustable row limits
- **Data Export**: Need offline reports? Easily export currently sorted & filtered data as **CSV**, **Excel**, or **JSON**
- **Smart Tooltips**: Long transaction descriptions cleanly truncate in grid-view and expand to full tooltips on hover
- **Search Functionality**: Search transactions by category or description
- **Filter Options**: Filter by transaction type (Income/Expense/All)
- **Sorting**: Sort by date, amount, or category (ascending/descending)
- **CRUD Operations** (Admin only):
  - Add new transactions
  - Edit existing transactions
  - Delete transactions

### Role-Based Access Control
- **Viewer Role**: Read-only access to view all data
- **Admin Role**: Full access with ability to add, edit, and delete transactions
- **Easy Role Switching**: Toggle between roles with a single click in the header

### Financial Insights
- **Top Spending Category**: Identify where you spend the most
- **Monthly Comparison**: Compare current month vs previous month for income and expenses
- **Savings Rate**: Track your savings percentage over the last 3 months
- **Average Expense**: View your average expense per transaction

### Additional Features
- **Dark Mode**: Full dark mode support with smooth transitions
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **LocalStorage Persistence**: Your data and preferences are saved locally
- **Empty States**: Helpful messages when no data is available
- **Smooth Animations**: Hover effects and transitions throughout the UI

## Tech Stack

- **React 18**: Modern React with hooks and functional components
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Vite**: Fast build tool and development server
- **Lucide React**: Beautiful, consistent icons
- **XLSX**: robust dependency integration for efficient spreadsheet handling and data exporting
- **Context API**: State management for transactions and user preferences

## Project Structure

```
src/
├── components/                # React components
│   ├── Header.tsx             # Header with role switcher and dark mode toggle
│   ├── SummaryCards.tsx       # Financial summary cards
│   ├── Charts.tsx             # Monthly trend and category charts
│   ├── TransactionTable.tsx   # Transaction list with search/filter/sort
│   ├── TransactionModal.tsx   # Add/edit transaction modal
│   └── Insights.tsx           # Financial insights and analytics
├── context/                   # React Context for state management
│   └── FinanceContext.tsx     # Main app context
├── data/                      # Mock data
│   └── mockData.ts            # Sample transactions
├── types/                     # TypeScript type definitions
│   └── index.ts               # All application types
├── utils/                     # Utility functions
│   └── calculations.ts        # Financial calculations and formatting
├── App.tsx                    # Main application component
├── main.tsx                   # Application entry point
└── index.css                  # Global styles
```

## Getting Started

### Prerequisites
- Node.js 20+ and npm

### Installation

1. Clone the repository
```bash
git clone https://github.com/sanskarajput/finance-dashboard
cd finance-dashboard
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

### Switching Roles
Click the role button in the header to switch between Viewer and Admin modes. Admin mode enables add, edit, and delete functionality for transactions.

### Adding a Transaction
1. Switch to Admin role
2. Click the "Add Transaction" button
3. Fill in the transaction details
4. Click "Add" to save

### Editing a Transaction
1. Switch to Admin role
2. Click the edit icon on any transaction
3. Update the details
4. Click "Update" to save

### Searching and Filtering
- Use the search bar to find transactions by category or description
- Use the type filter dropdown to show only income or expenses
- Click column headers to sort by that column

### Dark Mode
Click the moon/sun icon in the header to toggle between light and dark modes.

## Key Implementation Details

### State Management
The application uses React Context API to manage:
- Transaction data with CRUD operations
- User role (Viewer/Admin)
- Dark mode preference
- LocalStorage persistence for all state

### Responsive Design
- Mobile-first approach with Tailwind CSS
- Grid layouts that adapt to screen size
- Horizontal scrolling for tables on small screens
- Stacked layouts on mobile, side-by-side on desktop

### Data Calculations
All financial calculations are performed in utility functions:
- Summary totals (balance, income, expenses)
- Category-wise spending with percentages
- Monthly aggregations for trend analysis
- Formatted currency and date displays

### Performance Optimizations
- useMemo hooks for expensive calculations
- Efficient filtering and sorting algorithms
- LocalStorage for data persistence without backend calls

## Assumptions

1. **Currency**: All amounts are in INR
2. **Date Format**: Dates are stored as ISO strings (YYYY-MM-DD) and displayed in Indian format (e.g., 15 Mar 2024) using `Intl.DateTimeFormat` (`en-IN`)
3. **Data Persistence**: Using localStorage (no backend required)
4. **Categories**: Predefined set of transaction categories
5. **Role Simulation**: Roles are simulated in frontend (no authentication)
6. **Sample Data**: Includes 3 months of mock transaction data
