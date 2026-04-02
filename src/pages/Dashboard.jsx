import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import {
  getBalanceTrendSeries,
  getSpendingByCategory,
  getSummary,
} from "../utils/calculations";

import SummaryCard from "../components/dashboard/SummaryCard";
import BalanceTrendChart from "../components/dashboard/BalanceTrendChart";
import SpendingBreakdownChart from "../components/dashboard/SpendingBreakdownChart";
import TransactionTable from "../components/transactions/TransactionTable";
import Filters from "../components/transactions/Filters";
import RoleToggle from "../components/common/RoleToggle";
import ThemeToggle from "../components/common/ThemeToggle";
import InsightsPanel from "../components/insights/InsightsPanel";

const Dashboard = () => {
  const { transactions } = useApp();
  const { income, expenses, balance } = getSummary(transactions);

  const balanceSeries = useMemo(() => getBalanceTrendSeries(transactions), [transactions]);
  const spendingByCategory = useMemo(() => getSpendingByCategory(transactions), [transactions]);

  return (
    <div className="min-h-screen p-4 sm:p-6">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-3xl">
            Finance Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Summary, trends, and transactions — roles simulated on the client only.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ThemeToggle />
          <RoleToggle />
        </div>
      </header>

      <section aria-label="Summary" className="mb-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <SummaryCard title="Total balance" value={balance} />
          <SummaryCard title="Income" value={income} type="income" />
          <SummaryCard title="Expenses" value={expenses} type="expense" />
        </div>
      </section>

      <section aria-label="Charts" className="mb-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <BalanceTrendChart data={balanceSeries} />
        <SpendingBreakdownChart data={spendingByCategory} />
      </section>

      <section aria-label="Transactions" className="mb-8 space-y-4">
        <Filters />
        <TransactionTable />
      </section>

      <section aria-label="Insights">
        <InsightsPanel />
      </section>
    </div>
  );
};

export default Dashboard;
