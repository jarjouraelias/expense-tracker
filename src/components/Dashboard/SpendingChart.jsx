import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useExpenses } from '../../context/ExpenseContext';
import { CATEGORY_COLORS } from '../../constants/categories';
import { aggregateByCategory, formatCurrency } from '../../utils/helpers';

export default function SpendingChart() {
  const { currentMonthExpenses } = useExpenses();
  const chartData = aggregateByCategory(currentMonthExpenses);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <h2 className="text-lg font-semibold text-slate-800 mb-4">Spending by Category</h2>

      {chartData.length === 0 ? (
        <div className="h-[260px] flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M11 3.055A9.001 9.001 0 1 0 20.945 13H11V3.055z" />
              <path d="M20.488 9H15V3.512A9.025 9.025 0 0 1 20.488 9z" />
            </svg>
          </div>
          <p className="text-slate-500 font-medium text-sm">No expenses this month</p>
          <p className="text-slate-400 text-xs mt-1">Add expenses to see the breakdown</p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={3}
              dataKey="value"
            >
              {chartData.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={CATEGORY_COLORS[entry.name] || '#94a3b8'}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => [formatCurrency(value), 'Spent']}
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                fontSize: '13px',
              }}
            />
            <Legend
              formatter={(value) => (
                <span style={{ color: '#475569', fontSize: '13px' }}>{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
