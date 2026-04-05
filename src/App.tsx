import { useMemo } from 'react';
import { useFinance } from './context/FinanceContext';
import { Header } from './components/Header';
import { SummaryCards } from './components/SummaryCards';
import { Charts } from './components/Charts';
import { TransactionTable } from './components/TransactionTable';
import { Insights } from './components/Insights';
import {
  calculateSummary,
  calculateCategorySpending,
  getMonthlyData
} from './utils/calculations';

function App() {
  const { transactions } = useFinance();

  const summary = useMemo(() => calculateSummary(transactions), [transactions]);
  const categorySpending = useMemo(() => calculateCategorySpending(transactions), [transactions]);
  const monthlyData = useMemo(() => getMonthlyData(transactions), [transactions]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <SummaryCards summary={summary} />

          <Charts monthlyData={monthlyData} categorySpending={categorySpending} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <TransactionTable transactions={transactions} />
            </div>
            <div>
              <Insights transactions={transactions} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
