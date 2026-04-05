import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { Transaction } from '../types';
import { formatCurrency, calculateCategorySpending, getMonthlyData } from '../utils/calculations';

interface InsightsProps {
  transactions: Transaction[];
}

export const Insights = ({ transactions }: InsightsProps) => {
  const categorySpending = calculateCategorySpending(transactions);
  const monthlyData = getMonthlyData(transactions);

  const highestSpendingCategory = categorySpending[0];

  const currentMonth = monthlyData[monthlyData.length - 1];
  const previousMonth = monthlyData[monthlyData.length - 2];

  const monthComparison = currentMonth && previousMonth
    ? {
        incomeChange: ((currentMonth.income - previousMonth.income) / previousMonth.income) * 100,
        expenseChange: ((currentMonth.expenses - previousMonth.expenses) / previousMonth.expenses) * 100
      }
    : null;

  const recentExpenses = transactions
    .filter(t => t.type === 'expense')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const avgExpensePerTransaction = recentExpenses.length > 0
    ? totalExpenses / transactions.filter(t => t.type === 'expense').length
    : 0;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
        Financial Insights
      </h3>

      <div className="space-y-6">
        {highestSpendingCategory && (
          <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
            <div>
              <p className="font-medium text-gray-900 dark:text-white">
                Top Spending Category
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                You spent the most on <span className="font-semibold">{highestSpendingCategory.category}</span>
                {' '}with a total of <span className="font-semibold">{formatCurrency(highestSpendingCategory.amount)}</span>
                {' '}({highestSpendingCategory.percentage.toFixed(1)}% of total expenses)
              </p>
            </div>
          </div>
        )}

        {monthComparison && (
          <div className="space-y-3">
            <p className="font-medium text-gray-900 dark:text-white">
              Monthly Comparison
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className={`p-4 rounded-lg ${
                monthComparison.incomeChange >= 0
                  ? 'bg-green-50 dark:bg-green-900/20'
                  : 'bg-red-50 dark:bg-red-900/20'
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  {monthComparison.incomeChange >= 0 ? (
                    <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-600 dark:text-red-400" />
                  )}
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Income
                  </span>
                </div>
                <p className={`text-lg font-semibold ${
                  monthComparison.incomeChange >= 0
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-red-600 dark:text-red-400'
                }`}>
                  {monthComparison.incomeChange >= 0 ? '+' : ''}
                  {monthComparison.incomeChange.toFixed(1)}%
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                  vs previous month
                </p>
              </div>

              <div className={`p-4 rounded-lg ${
                monthComparison.expenseChange <= 0
                  ? 'bg-green-50 dark:bg-green-900/20'
                  : 'bg-red-50 dark:bg-red-900/20'
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  {monthComparison.expenseChange <= 0 ? (
                    <TrendingDown className="w-4 h-4 text-green-600 dark:text-green-400" />
                  ) : (
                    <TrendingUp className="w-4 h-4 text-red-600 dark:text-red-400" />
                  )}
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Expenses
                  </span>
                </div>
                <p className={`text-lg font-semibold ${
                  monthComparison.expenseChange <= 0
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-red-600 dark:text-red-400'
                }`}>
                  {monthComparison.expenseChange >= 0 ? '+' : ''}
                  {monthComparison.expenseChange.toFixed(1)}%
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                  vs previous month
                </p>
              </div>
            </div>
          </div>
        )}

        {avgExpensePerTransaction > 0 && (
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <p className="font-medium text-gray-900 dark:text-white mb-2">
              Average Expense Per Transaction
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatCurrency(avgExpensePerTransaction)}
            </p>
          </div>
        )}

        {monthlyData.length > 0 && (
          <div>
            <p className="font-medium text-gray-900 dark:text-white mb-3">
              Savings Rate
            </p>
            <div className="space-y-2">
              {monthlyData.slice(-3).reverse().map((month, index) => {
                const savingsRate = month.income > 0
                  ? ((month.income - month.expenses) / month.income) * 100
                  : 0;
                return (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {month.month}
                    </span>
                    <span className={`text-sm font-semibold ${
                      savingsRate >= 20
                        ? 'text-green-600 dark:text-green-400'
                        : savingsRate >= 10
                        ? 'text-yellow-600 dark:text-yellow-400'
                        : 'text-red-600 dark:text-red-400'
                    }`}>
                      {savingsRate.toFixed(1)}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
