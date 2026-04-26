import { format } from 'date-fns';

const PAGE_TITLES = {
  dashboard: 'Dashboard',
  expenses:  'Expenses',
  budget:    'Budget',
};

export default function Header({ activePage }) {
  const today = format(new Date(), 'EEEE, MMMM d, yyyy');

  return (
    <header className="h-16 flex-shrink-0 bg-white border-b border-slate-200 flex items-center justify-between px-6">
      <h1 className="text-xl font-semibold text-slate-800">
        {PAGE_TITLES[activePage] || 'Dashboard'}
      </h1>
      <span className="text-sm text-slate-500">{today}</span>
    </header>
  );
}
