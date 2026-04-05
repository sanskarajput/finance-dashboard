import { useState } from 'react';
import { MonthlyData, CategorySpending } from '../types';
import { formatCurrency } from '../utils/calculations';
import { BarChart3, PieChart, LineChart, List, TrendingUp, Users } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

interface ChartsProps {
  monthlyData: MonthlyData[];
  categorySpending: CategorySpending[];
}

export const Charts = ({ monthlyData, categorySpending }: ChartsProps) => {
  const { transactions, userRole } = useFinance();
  const [chartType, setChartType] = useState<'bar' | 'donut'>('bar');

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const weeklySpending = new Array(7).fill(0);
  transactions.forEach(t => {
    if (t.type === 'expense') {
      const d = new Date(t.date);
      weeklySpending[d.getDay()] += t.amount;
    }
  });
  const maxWeeklySpending = Math.max(...weeklySpending, 1);

  const topExpenses = [...transactions].filter(t => t.type === 'expense').sort((a, b) => b.amount - a.amount).slice(0, 3);

  const incomeTx = transactions.filter(t => t.type === 'income');
  const expenseTx = transactions.filter(t => t.type === 'expense');
  const avgIncome = incomeTx.length ? incomeTx.reduce((acc, t) => acc + t.amount, 0) / incomeTx.length : 0;
  const avgExpense = expenseTx.length ? expenseTx.reduce((acc, t) => acc + t.amount, 0) / expenseTx.length : 0;
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const [monthlyChartType, setMonthlyChartType] = useState<'line' | 'list'>('line');
  const [activeMonth, setActiveMonth] = useState<number | null>(null);
  const maxAmount = Math.max(
    ...monthlyData.flatMap(d => [d.income, d.expenses])
  );

  const categoryColors = [
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-orange-500',
    'bg-teal-500',
    'bg-cyan-500'
  ];

  const categoryHexColors = [
    '#3b82f6',
    '#22c55e',
    '#eab308',
    '#a855f7',
    '#ec4899',
    '#f97316',
    '#14b8a6',
    '#06b6d4'
  ];

  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  let currentOffset = 0;

  return (
    <div className="space-y-7">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
        {/* Spending Velocity By Day of Week */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 flex flex-col h-87.5">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 shrink-0 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            Weekly Spending Velocity
          </h3>
          <div className="flex-1 flex items-end justify-between gap-1 sm:gap-2 px-1 pb-4 border-b border-gray-100 dark:border-gray-700">
            {weeklySpending.map((amount, idx) => (
              <div key={idx} className="flex flex-col items-center flex-1 h-full justify-end group pt-6">
                <div className="w-full max-w-10 flex-1 flex flex-col justify-end relative">
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -mt-7 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white dark:bg-white dark:text-gray-900 text-xs py-1 px-2 rounded shadow-sm pointer-events-none whitespace-nowrap z-10 duration-300">
                    {formatCurrency(amount)}
                  </div>
                  <div
                    className="w-full bg-blue-100 dark:bg-blue-900/40 rounded-t-lg transition-all duration-300 group-hover:bg-blue-500 dark:group-hover:bg-blue-500 cursor-pointer border-b-2 border-blue-500 dark:border-blue-400"
                    style={{ height: `${(amount / maxWeeklySpending) * 100}%`, minHeight: amount > 0 ? '4px' : '0' }}
                  />
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400 mt-3 font-medium">{daysOfWeek[idx]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic User/Admin Insight */}
        {userRole === 'admin' ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 flex flex-col h-87.5">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 shrink-0 flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-500" />
              Admin: Average Transaction Size
            </h3>
            <div className="flex-1 flex flex-col justify-center space-y-8 px-2">
              <div className="group">
                <div className="flex justify-between text-sm mb-3">
                  <span className="text-gray-600 dark:text-gray-400 font-medium group-hover:text-gray-900 dark:group-hover:text-white transition-colors">Average Income</span>
                  <span className="font-bold text-green-600 dark:text-green-400">{formatCurrency(avgIncome)}</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-4 overflow-hidden shadow-inner">
                  <div className="bg-green-500 hover:bg-green-400 h-4 rounded-full transition-all duration-1000 origin-left" style={{ width: `${(avgIncome / (avgIncome + avgExpense || 1)) * 100}%`, minWidth: '5%' }} />
                </div>
              </div>
              <div className="group">
                <div className="flex justify-between text-sm mb-3">
                  <span className="text-gray-600 dark:text-gray-400 font-medium group-hover:text-gray-900 dark:group-hover:text-white transition-colors">Average Expense</span>
                  <span className="font-bold text-red-600 dark:text-red-400">{formatCurrency(avgExpense)}</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-4 overflow-hidden shadow-inner">
                  <div className="bg-red-500 hover:bg-red-400 h-4 rounded-full transition-all duration-1000 origin-left" style={{ width: `${(avgExpense / (avgIncome + avgExpense || 1)) * 100}%`, minWidth: '5%' }} />
                </div>
              </div>
              <div className="pt-4 text-center mt-auto border-t border-gray-100 dark:border-gray-700">
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Total System Transactions:</span>
                <span className="ml-2 text-lg font-bold text-gray-900 dark:text-white">{transactions.length}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 flex flex-col h-87.5">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 shrink-0 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-red-500" />
              Your Top 3 Expenses
            </h3>
            <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-2">
              {topExpenses.map((t) => (
                <div key={t.id} className="group p-3 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-red-300 dark:hover:border-red-700 hover:shadow-md transition-all cursor-pointer bg-gray-50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="font-semibold text-gray-900 dark:text-white text-base">{t.category}</span>
                    <span className="font-bold text-red-500 dark:text-red-400 text-base">-{formatCurrency(t.amount)}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
                    <span className="truncate max-w-37.5">{t.description}</span>
                    <span className="bg-white dark:bg-gray-700 px-2 py-0.5 rounded shadow-sm">{new Date(t.date).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
              {topExpenses.length === 0 && <div className="text-center text-gray-500 mt-10">No expenses recorded yet.</div>}
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 flex flex-col h-117.5">
          <div className="flex justify-between items-center mb-6 shrink-0">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Monthly Trend
            </h3>
            <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1 -mt-1">
              <button
                onClick={() => setMonthlyChartType('list')}
                className={`cursor-pointer p-1.5 rounded-md transition-colors ${monthlyChartType === 'list' ? 'bg-white dark:bg-gray-600 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'}`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setMonthlyChartType('line')}
                className={`cursor-pointer p-1.5 rounded-md transition-colors ${monthlyChartType === 'line' ? 'bg-white dark:bg-gray-600 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'}`}
                title="Line Chart"
              >
                <LineChart className="w-4 h-4" />
              </button>
            </div>
          </div>

          {monthlyChartType === 'line' && monthlyData.length > 0 ? (
            <div className="flex-1 flex flex-col pt-2 relative">
              <div className="relative flex-1 w-full" onMouseLeave={() => setActiveMonth(null)}>
                {/* Tooltip for line chart */}
                {activeMonth !== null && (
                  <div
                    className="absolute z-20 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg rounded-lg p-3 text-sm pointer-events-none transform -translate-x-1/2 -mt-10 min-w-35"
                    style={{
                      left: `${(activeMonth / Math.max(1, monthlyData.length - 1)) * 100}%`,
                      top: '0'
                    }}
                  >
                    <p className="font-semibold text-gray-900 dark:text-white mb-2">{monthlyData[activeMonth].month}</p>
                    <div className="space-y-1">
                      <p className="text-green-600 dark:text-green-400 flex justify-between gap-4">
                        <span>Income:</span>
                        <span className="font-medium">{formatCurrency(monthlyData[activeMonth].income)}</span>
                      </p>
                      <p className="text-red-600 dark:text-red-400 flex justify-between gap-4">
                        <span>Expenses:</span>
                        <span className="font-medium">{formatCurrency(monthlyData[activeMonth].expenses)}</span>
                      </p>
                    </div>
                  </div>
                )}

                <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 400 200">
                  {/* Grid lines */}
                  <line x1="0" y1="50" x2="400" y2="50" stroke="currentColor" strokeDasharray="4 4" className="text-gray-200 dark:text-gray-700" strokeWidth="1" />
                  <line x1="0" y1="100" x2="400" y2="100" stroke="currentColor" strokeDasharray="4 4" className="text-gray-200 dark:text-gray-700" strokeWidth="1" />
                  <line x1="0" y1="150" x2="400" y2="150" stroke="currentColor" strokeDasharray="4 4" className="text-gray-200 dark:text-gray-700" strokeWidth="1" />

                  {/* SVG Paths */}
                  {(() => {
                    const svgWidth = 400;
                    const svgHeight = 200;
                    const maxAmt = maxAmount || 1;
                    const getY = (amo: number) => svgHeight - (amo / maxAmt) * (svgHeight - 20) - 10;
                    const getX = (idx: number) => (idx / (Math.max(monthlyData.length - 1, 1))) * svgWidth;

                    const incomePoints = monthlyData.map((d, i) => `${getX(i)},${getY(d.income)}`).join(' ');
                    const expensePoints = monthlyData.map((d, i) => `${getX(i)},${getY(d.expenses)}`).join(' ');

                    const incomeAreaPoints = `${getX(0)},${svgHeight} ${incomePoints} ${getX(monthlyData.length - 1)},${svgHeight}`;
                    const expenseAreaPoints = `${getX(0)},${svgHeight} ${expensePoints} ${getX(monthlyData.length - 1)},${svgHeight}`;

                    return (
                      <g>
                        {/* Area Fills */}
                        <polygon points={incomeAreaPoints} fill="url(#incomeGradient)" opacity="0.4" />
                        <polygon points={expenseAreaPoints} fill="url(#expenseGradient)" opacity="0.25" />

                        {/* Line Strokes */}
                        <polyline points={incomePoints} fill="none" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-sm" />
                        <polyline points={expensePoints} fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-sm" />

                        {/* Interactive Areas & Points */}
                        {monthlyData.map((d, i) => (
                          <g key={i}>
                            <rect
                              x={Math.max(0, getX(i) - (svgWidth / monthlyData.length / 2))}
                              y="0"
                              width={svgWidth / Math.max(1, monthlyData.length - 1)}
                              height="200"
                              fill="transparent"
                              className="cursor-pointer"
                              onMouseEnter={() => setActiveMonth(i)}
                            />
                            {(activeMonth === null || activeMonth === i) && (
                              <>
                                <circle cx={getX(i)} cy={getY(d.income)} r={activeMonth === i ? 5 : 3} fill={activeMonth === i ? "#22c55e" : "white"} stroke="#22c55e" strokeWidth={activeMonth === i ? "2" : "2"} className="transition-all duration-200 pointer-events-none" />
                                <circle cx={getX(i)} cy={getY(d.expenses)} r={activeMonth === i ? 5 : 3} fill={activeMonth === i ? "#ef4444" : "white"} stroke="#ef4444" strokeWidth={activeMonth === i ? "2" : "2"} className="transition-all duration-200 pointer-events-none" />
                              </>
                            )}
                          </g>
                        ))}

                        {/* Gradients */}
                        <defs>
                          <linearGradient id="incomeGradient" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0%" stopColor="#22c55e" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
                          </linearGradient>
                          <linearGradient id="expenseGradient" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                      </g>
                    );
                  })()}
                </svg>

                {/* X-axis labels */}
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-3 absolute w-full -bottom-6">
                  {monthlyData.map((d, i) => {
                    const showLabel = monthlyData.length <= 6 || i % Math.ceil(monthlyData.length / 6) === 0 || i === monthlyData.length - 1;
                    return (
                      <div
                        key={i}
                        className={`absolute transform -translate-x-1/2 ${showLabel ? 'opacity-100' : 'opacity-0'} transition-opacity`}
                        style={{ left: `${(i / Math.max(1, monthlyData.length - 1)) * 100}%` }}
                      >
                        {d.month.substring(0, 3)}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="flex gap-4 pt-4 mt-8 border-t dark:border-gray-700 shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-xs text-gray-600 dark:text-gray-400">Income</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded"></div>
                  <span className="text-xs text-gray-600 dark:text-gray-400">Expenses</span>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto pr-2 space-y-4">
                {monthlyData.map((data, index) => (
                  <div key={index} className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {data.month}
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors duration-200">
                        {formatCurrency(data.balance)}
                      </span>
                    </div>
                    <div className="flex gap-1 h-8 cursor-pointer">
                      <div
                        className="bg-green-500 rounded transition-all duration-300 group-hover:opacity-90 group-hover:scale-y-105 origin-bottom"
                        style={{
                          width: `${(data.income / maxAmount) * 100}%`,
                          minWidth: data.income > 0 ? '2%' : '0'
                        }}
                        title={`Income: ${formatCurrency(data.income)}`}
                      />
                      <div
                        className="bg-red-500 rounded transition-all duration-300 group-hover:opacity-90 group-hover:scale-y-105 origin-bottom"
                        style={{
                          width: `${(data.expenses / maxAmount) * 100}%`,
                          minWidth: data.expenses > 0 ? '2%' : '0'
                        }}
                        title={`Expenses: ${formatCurrency(data.expenses)}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-4 pt-4 mt-4 border-t dark:border-gray-700 shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-xs text-gray-600 dark:text-gray-400">Income</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded"></div>
                  <span className="text-xs text-gray-600 dark:text-gray-400">Expenses</span>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 flex flex-col h-117.5">
          <div className="flex justify-between items-center mb-6 shrink-0">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Spending by Category
            </h3>
            <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1 -mt-1">
              <button
                onClick={() => setChartType('bar')}
                className={`cursor-pointer p-1.5 rounded-md transition-colors ${chartType === 'bar' ? 'bg-white dark:bg-gray-600 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'}`}
                title="Bar Chart"
              >
                <BarChart3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setChartType('donut')}
                className={`cursor-pointer p-1.5 rounded-md transition-colors ${chartType === 'donut' ? 'bg-white dark:bg-gray-600 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'}`}
                title="Donut Chart"
              >
                <PieChart className="w-4 h-4" />
              </button>
            </div>
          </div>

          {categorySpending.length === 0 ? (
            <p className="text-center text-gray-500 dark:text-gray-400 py-8 my-auto">
              No expense data available
            </p>
          ) : chartType === 'donut' ? (
            <div className="flex flex-col items-center flex-1 overflow-y-auto pr-2 py-2">
              <div className="relative w-48 h-48 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90 drop-shadow-sm" viewBox="0 0 160 160">
                  <circle cx="80" cy="80" r={radius} fill="none" stroke="currentColor" strokeWidth="24" className="text-gray-100 dark:text-gray-700" />
                  {categorySpending.map((category, index) => {
                    const strokeDasharray = `${(category.percentage / 100) * circumference} ${circumference}`;
                    const strokeDashoffset = -currentOffset;
                    currentOffset += (category.percentage / 100) * circumference;
                    const color = categoryHexColors[index % categoryHexColors.length];

                    return (
                      <circle
                        key={index}
                        cx="80"
                        cy="80"
                        r={radius}
                        fill="none"
                        stroke={color}
                        strokeWidth={activeCategory === index || activeCategory === null ? "24" : "20"}
                        strokeDasharray={strokeDasharray}
                        strokeDashoffset={strokeDashoffset}
                        className={`transition-all duration-300 cursor-pointer origin-center ${activeCategory === index ? 'opacity-100 stroke-[28px]! drop-shadow-md z-10 relative' : 'hover:opacity-90'}`}
                        onMouseEnter={() => setActiveCategory(index)}
                        onMouseLeave={() => setActiveCategory(null)}
                      >
                      </circle>
                    );
                  })}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none transition-opacity duration-300 ease-in-out">
                  {activeCategory !== null ? (
                    <>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate w-24 text-center">
                        {categorySpending[activeCategory].category}
                      </p>
                      <p className="text-base font-bold dark:text-white" style={{ color: categoryHexColors[activeCategory % categoryHexColors.length] }}>
                        {formatCurrency(categorySpending[activeCategory].amount)}
                      </p>
                      <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mt-0.5">
                        {categorySpending[activeCategory].percentage.toFixed(1)}%
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Total</p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white whitespace-nowrap">
                        {formatCurrency(categorySpending.reduce((acc, curr) => acc + curr.amount, 0))}
                      </p>
                    </>
                  )}
                </div>
              </div>

              <div className="w-full mt-8 grid grid-cols-2 gap-y-2 gap-x-6 p-2">
                {categorySpending.map((category, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between text-sm transition-all duration-200 cursor-pointer rounded-lg p-1.5 -m-1.5 ${activeCategory === index ? 'bg-gray-100 dark:bg-gray-700 scale-[1.02]' : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'}`}
                    onMouseEnter={() => setActiveCategory(index)}
                    onMouseLeave={() => setActiveCategory(null)}
                  >
                    <div className="flex items-center gap-2 overflow-hidden">
                      <div
                        className={`w-3 h-3 rounded-full shrink-0 ${categoryColors[index % categoryColors.length]}`}
                      />
                      <span className={`truncate max-w-20 ${activeCategory === index ? 'text-gray-900 dark:text-white font-medium' : 'text-gray-700 dark:text-gray-300'}`} title={category.category}>
                        {category.category}
                      </span>
                    </div>
                    <span className={`dark:text-white ${activeCategory === index ? 'text-gray-900 font-bold' : 'font-medium text-gray-900'}`}>
                      {category.percentage.toFixed(0)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto pr-2 space-y-4 py-2">
              {categorySpending.map((category, index) => (
                <div
                  key={index}
                  className="group cursor-pointer"
                  onMouseEnter={() => setActiveCategory(index)}
                  onMouseLeave={() => setActiveCategory(null)}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className={`text-sm transition-colors ${activeCategory === index ? 'font-semibold text-gray-900 dark:text-white' : 'font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white'}`}>
                      {category.category}
                    </span>
                    <span className={`text-sm transition-colors ${activeCategory === index ? 'font-medium text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white'}`}>
                      {formatCurrency(category.amount)} ({category.percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                    <div
                      className={`${categoryColors[index % categoryColors.length]} h-full rounded-full transition-all duration-300 origin-left ${activeCategory === index ? 'scale-y-[1.5]' : ''}`}
                      style={{ width: `${category.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
