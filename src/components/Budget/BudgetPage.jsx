import { useState } from 'react';
import { useExpenses } from '../../context/ExpenseContext';
import { formatCurrency } from '../../utils/helpers';

export default function BudgetPage() {
  const { budget, setBudget, currentMonthSpent, budgetRemaining } = useExpenses();
  const [inputValue, setInputValue] = useState('');
  const [showSaved, setShowSaved] = useState(false);
  const [error, setError] = useState('');

  function handleSave() {
    const val = parseFloat(inputValue);
    if (!inputValue || isNaN(val) || val <= 0) {
      setError('Please enter a valid positive amount');
      return;
    }
    setBudget(val);
    setInputValue('');
    setError('');
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 1500);
  }

  const pct = budget > 0 ? Math.min((currentMonthSpent / budget) * 100, 100) : 0;
  const overBudget = budget > 0 && budgetRemaining < 0;

  let barColor = 'bg-green-500';
  if (pct >= 100) barColor = 'bg-red-500';
  else if (pct >= 75) barColor = 'bg-yellow-500';

  return (
    <div className="max-w-2xl space-y-6">
      {/* Set Budget */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <h2 className="text-lg font-semibold text-slate-800">Monthly Budget</h2>
        <p className="text-sm text-slate-500 mt-1 mb-5">Set your spending limit for the current month.</p>

        <div className="flex gap-3 items-start">
          <div className="flex-1">
            <input
              type="number"
              value={inputValue}
              onChange={(e) => { setInputValue(e.target.value); setError(''); }}
              placeholder="Enter budget amount"
              min="0.01"
              step="0.01"
              className={`w-full px-3 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent placeholder:text-slate-400 ${
                error ? 'border-red-400 bg-red-50' : 'border-slate-300'
              }`}
            />
            {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
            {budget > 0 && !error && (
              <p className="mt-1 text-xs text-slate-500">
                Current budget: <span className="font-medium text-slate-700">{formatCurrency(budget)}</span>
              </p>
            )}
          </div>
          <button
            onClick={handleSave}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
          >
            Save Budget
          </button>
        </div>

        {showSaved && (
          <p className="mt-3 text-sm text-green-600 font-medium">Saved!</p>
        )}
      </div>

      {/* Budget Overview */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Monthly Overview</h2>

        {budget === 0 ? (
          <div className="py-6 text-center">
            <p className="text-slate-400 text-sm">Set a budget above to track your progress.</p>
          </div>
        ) : (
          <>
            <div className="mb-5">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">Spent</span>
                <span className={`font-semibold ${overBudget ? 'text-red-500' : 'text-slate-800'}`}>
                  {formatCurrency(currentMonthSpent)} / {formatCurrency(budget)}
                </span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-3 rounded-full transition-all duration-500 ${barColor}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="flex justify-between mt-1.5">
                <span className="text-xs text-slate-400">{Math.round(pct)}% used</span>
                {overBudget && (
                  <span className="text-xs text-red-500 font-medium">
                    {formatCurrency(Math.abs(budgetRemaining))} over budget
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              {[
                { label: 'Monthly Budget', value: formatCurrency(budget), valueClass: 'text-slate-800' },
                { label: 'Spent This Month', value: formatCurrency(currentMonthSpent), valueClass: 'text-slate-800' },
                {
                  label: overBudget ? 'Over Budget By' : 'Remaining',
                  value: formatCurrency(Math.abs(budgetRemaining)),
                  valueClass: overBudget ? 'text-red-500 font-bold' : 'text-green-600 font-bold',
                },
              ].map(({ label, value, valueClass }) => (
                <div key={label} className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">{label}</span>
                  <span className={`text-sm ${valueClass}`}>{value}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
