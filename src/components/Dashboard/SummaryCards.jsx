import { useExpenses } from '../../context/ExpenseContext';
import { formatCurrency } from '../../utils/helpers';

function Card({ title, value, subtitle, icon, accentClass, valueClass }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${accentClass}`}>
          {icon}
        </div>
      </div>
      <p className={`text-2xl font-bold ${valueClass || 'text-slate-800'}`}>{value}</p>
      {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
    </div>
  );
}

const SpendIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
    <line x1="1" y1="10" x2="23" y2="10" />
  </svg>
);

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const ListIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" />
    <line x1="8" y1="18" x2="21" y2="18" />
    <line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" />
    <line x1="3" y1="18" x2="3.01" y2="18" />
  </svg>
);

export default function SummaryCards() {
  const { budget, budgetRemaining, currentMonthSpent, expenses, totalSpent } = useExpenses();

  const overBudget = budget > 0 && budgetRemaining < 0;
  const noBudget = budget === 0;

  let budgetValue, budgetSubtitle, budgetValueClass;
  if (noBudget) {
    budgetValue = 'Not set';
    budgetSubtitle = 'Go to Budget page to set a limit';
    budgetValueClass = 'text-slate-400';
  } else if (overBudget) {
    budgetValue = formatCurrency(Math.abs(budgetRemaining));
    budgetSubtitle = 'Over budget this month';
    budgetValueClass = 'text-red-500';
  } else {
    budgetValue = formatCurrency(budgetRemaining);
    budgetSubtitle = `of ${formatCurrency(budget)} budget`;
    budgetValueClass = 'text-green-600';
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <Card
        title="This Month's Spending"
        value={formatCurrency(currentMonthSpent)}
        subtitle="Current calendar month"
        icon={<SpendIcon />}
        accentClass="bg-indigo-100 text-indigo-600"
      />
      <Card
        title={overBudget ? 'Over Budget' : 'Budget Remaining'}
        value={budgetValue}
        subtitle={budgetSubtitle}
        icon={<ShieldIcon />}
        accentClass={overBudget ? 'bg-red-100 text-red-500' : noBudget ? 'bg-slate-100 text-slate-400' : 'bg-green-100 text-green-600'}
        valueClass={budgetValueClass}
      />
      <Card
        title="Total Expenses"
        value={expenses.length.toString()}
        subtitle={`${formatCurrency(totalSpent)} all time`}
        icon={<ListIcon />}
        accentClass="bg-violet-100 text-violet-600"
      />
    </div>
  );
}
