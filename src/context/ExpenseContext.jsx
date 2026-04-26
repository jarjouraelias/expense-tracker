import { createContext, useContext, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useLocalStorage } from '../hooks/useLocalStorage';

const ExpenseContext = createContext(null);

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useLocalStorage('expenses', []);
  const [budget, setBudgetValue] = useLocalStorage('budget', 0);

  function addExpense(data) {
    setExpenses((prev) => [...prev, { id: uuidv4(), ...data }]);
  }

  function deleteExpense(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  function setBudget(amount) {
    setBudgetValue(parseFloat(amount) || 0);
  }

  const derived = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const currentMonthExpenses = expenses.filter((e) => {
      const d = new Date(e.date);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
    const currentMonthSpent = currentMonthExpenses.reduce((sum, e) => sum + e.amount, 0);
    const budgetRemaining = budget - currentMonthSpent;

    return { totalSpent, currentMonthExpenses, currentMonthSpent, budgetRemaining };
  }, [expenses, budget]);

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        budget,
        addExpense,
        deleteExpense,
        setBudget,
        ...derived,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  const ctx = useContext(ExpenseContext);
  if (!ctx) throw new Error('useExpenses must be used inside ExpenseProvider');
  return ctx;
}
