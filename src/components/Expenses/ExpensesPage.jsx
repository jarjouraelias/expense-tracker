import AddExpenseForm from './AddExpenseForm';
import ExpenseList from './ExpenseList';

export default function ExpensesPage() {
  return (
    <div className="space-y-6">
      <AddExpenseForm />
      <ExpenseList />
    </div>
  );
}
