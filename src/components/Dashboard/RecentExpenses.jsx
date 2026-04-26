import { useExpenses } from '../../context/ExpenseContext';
import { CATEGORY_COLORS, CATEGORY_BG } from '../../constants/categories';
import { formatCurrency, formatDate } from '../../utils/helpers';

export default function RecentExpenses({ setActivePage }) {
  const { expenses } = useExpenses();

  const recent = [...expenses]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-800">Recent Expenses</h2>
        <button
          onClick={() => setActivePage('expenses')}
          className="text-sm text-indigo-600 hover:text-indigo-700 font-medium cursor-pointer"
        >
          View all →
        </button>
      </div>

      {recent.length === 0 ? (
        <div className="py-8 text-center">
          <p className="text-slate-400 text-sm">No expenses yet</p>
          <button
            onClick={() => setActivePage('expenses')}
            className="mt-2 text-sm text-indigo-600 hover:text-indigo-700 font-medium cursor-pointer"
          >
            Add your first expense
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {recent.map((expense) => (
            <div key={expense.id} className="flex items-center gap-3">
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: CATEGORY_COLORS[expense.category] || '#94a3b8' }}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 truncate" title={expense.name}>
                  {expense.name}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${CATEGORY_BG[expense.category] || CATEGORY_BG['Other']}`}>
                    {expense.category}
                  </span>
                  <span className="text-xs text-slate-400">{formatDate(expense.date)}</span>
                </div>
              </div>
              <span className="text-sm font-semibold text-slate-800 whitespace-nowrap">
                {formatCurrency(expense.amount)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
