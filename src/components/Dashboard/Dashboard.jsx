import SummaryCards from './SummaryCards';
import SpendingChart from './SpendingChart';
import RecentExpenses from './RecentExpenses';

export default function Dashboard({ setActivePage }) {
  return (
    <div className="space-y-6">
      <SummaryCards />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SpendingChart />
        <RecentExpenses setActivePage={setActivePage} />
      </div>
    </div>
  );
}
