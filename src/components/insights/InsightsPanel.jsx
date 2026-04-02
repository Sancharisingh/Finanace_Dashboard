import { useApp } from "../../context/AppContext";
import {
  getAverageExpense,
  getMonthlyComparison,
  getTopExpenseCategory,
} from "../../utils/calculations";

const InsightsPanel = () => {
  const { transactions } = useApp();
  const top = getTopExpenseCategory(transactions);
  const monthly = getMonthlyComparison(transactions);
  const avgExpense = getAverageExpense(transactions);

  const expenseTx = transactions.filter((t) => t.type === "expense");
  const incomeTx = transactions.filter((t) => t.type === "income");

  if (!transactions.length) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-6 text-center text-gray-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-400">
        <h2 className="mb-2 text-lg font-semibold text-gray-900 dark:text-gray-100">Insights</h2>
        <p>No data yet. Add transactions (as Admin) or import from exports to see insights.</p>
      </div>
    );
  }

  let monthlyBlock = null;
  if (monthly?.previous && monthly?.current) {
    const expDelta = monthly.current.expenses - monthly.previous.expenses;
    const incDelta = monthly.current.income - monthly.previous.income;
    monthlyBlock = (
      <div className="rounded-xl bg-gray-50 p-4 dark:bg-gray-800/80">
        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Monthly comparison</p>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
          <span className="font-medium">{monthly.previous.label}</span> →{" "}
          <span className="font-medium">{monthly.current.label}</span>
        </p>
        <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-gray-700 dark:text-gray-300">
          <li>
            Expenses: {expDelta >= 0 ? "up" : "down"} ₹{Math.abs(expDelta).toLocaleString("en-IN")} vs previous
            month
          </li>
          <li>
            Income: {incDelta >= 0 ? "up" : "down"} ₹{Math.abs(incDelta).toLocaleString("en-IN")} vs previous month
          </li>
        </ul>
      </div>
    );
  } else if (monthly?.current) {
    monthlyBlock = (
      <p className="text-sm text-gray-600 dark:text-gray-300">
        Monthly comparison needs at least two months of data. You currently have activity in{" "}
        <strong>{monthly.current.label}</strong>.
      </p>
    );
  }

  const observation =
    expenseTx.length > 0 && incomeTx.length > 0
      ? `You have ${incomeTx.length} income and ${expenseTx.length} expense entries — track categories with the highest totals below.`
      : expenseTx.length === 0
        ? "No expenses recorded yet; your balance reflects income only."
        : "No income recorded yet; spending is driving your balance.";

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">
      <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-gray-100">Insights</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3">
          {top ? (
            <p className="text-sm text-gray-700 dark:text-gray-300">
              <span className="font-medium text-gray-900 dark:text-gray-100">Highest spending category:</span>{" "}
              <strong>{top[0]}</strong> at ₹{top[1].toLocaleString("en-IN")} total.
            </p>
          ) : (
            <p className="text-sm text-gray-600 dark:text-gray-400">No expense categories to rank yet.</p>
          )}
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <span className="font-medium text-gray-900 dark:text-gray-100">Average expense (per line item):</span> ₹
            {avgExpense.toLocaleString("en-IN")}
          </p>
          <p className="text-sm text-gray-700 dark:text-gray-300">{observation}</p>
        </div>
        <div>{monthlyBlock}</div>
      </div>
    </div>
  );
};

export default InsightsPanel;
