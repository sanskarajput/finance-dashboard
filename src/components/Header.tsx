import { Moon, Sun, User, Shield } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

export const Header = () => {
  const { userRole, setUserRole, darkMode, toggleDarkMode } = useFinance();

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-linear-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg sm:text-xl">F</span>
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-xl font-bold text-gray-900 dark:text-white truncate">
                Finance Dashboard
              </h1>
              <p className="hidden sm:block text-xs text-gray-500 dark:text-gray-400">
                Track your financial journey
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <div className="flex items-center gap-1 sm:gap-2 px-1.5 sm:px-3 py-1.5 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <span className="hidden sm:inline text-sm text-gray-600 dark:text-gray-400">Role:</span>
              <button
                onClick={() => setUserRole(userRole === 'admin' ? 'viewer' : 'admin')}
                className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 bg-white dark:bg-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-500 transition-colors"
                title={`Current role: ${userRole}`}
              >
                {userRole === 'admin' ? (
                  <>
                    <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">
                      Admin
                    </span>
                  </>
                ) : (
                  <>
                    <User className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">
                      Viewer
                    </span>
                  </>
                )}
              </button>
            </div>

            <button
              onClick={toggleDarkMode}
              className="p-1.5 sm:p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors shrink-0"
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? (
                <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
              ) : (
                <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
