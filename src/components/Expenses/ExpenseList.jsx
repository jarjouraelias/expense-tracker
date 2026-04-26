import { useState } from 'react';
import { useExpenses } from '../../context/ExpenseContext';
import { CATEGORY_BG } from '../../constants/categories';
import { formatCurrency, formatDate } from '../../utils/helpers';

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" />
    <path d="M10 11v6" /><path d="M14 11v6" />
    <path d="M9 6V4h6v2" />
  </svg>
);

export default function ExpenseList() {
  const { expenses, deleteExpense } = useExpenses();
  const [visibleCount, setVisibleCount] = useState(10);

  const sorted = [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date));
  const visible = sorted.slice(0, visibleCount);
  const hasMore = sorted.length > visibleCount;

  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 text-center">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
            <rect x="9" y="3" width="6" height="4" rx="1" />
          </svg>
        </div>
        <p className="text-slate-500 font-medium">No expenses yet</p>
        <p className="text-slate-400 text-sm mt-1">Add your first expense using the form above.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-800">All Expenses</h2>
        <span className="bg-slate-100 text-slate-600 text-xs font-medium px-2.5 py-1 rounded-full">
          {expenses.length} {expenses.length === 1 ? 'entry' : 'entries'}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wide">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wide">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wide">Category</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wide">Amount</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wide">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {visible.map((expense) => (
              <tr key={expense.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap">
                  {formatDate(expense.date)}
                </td>
                <td className="px-6 py-4 text-sm text-slate-800 font-medium max-w-[200px]">
                  <span className="truncate block" title={expense.name}>{expense.name}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full ${CATEGORY_BG[expense.category] || CATEGORY_BG['Other']}`}>
                    {expense.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-semibold text-slate-800 text-right whitespace-nowrap">
                  {formatCurrency(expense.amount)}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => deleteExpense(expense.id)}
                    className="text-red-400 hover:text-red-600 transition-colors p-1 rounded-lg hover:bg-red-50 cursor-pointer"
                    title="Delete expense"
                  >
                    <TrashIcon />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {hasMore && (
        <div className="px-6 py-4 border-t border-slate-100 text-center">
          <button
            onClick={() => setVisibleCount((c) => c + 10)}
            className="text-sm text-indigo-600 hover:text-indigo-700 font-medium cursor-pointer"
          >
            Load more ({sorted.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
