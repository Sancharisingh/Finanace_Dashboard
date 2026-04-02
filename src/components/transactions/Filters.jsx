import { useApp } from "../../context/AppContext";
import { getUniqueCategories } from "../../utils/calculations";
import { exportTransactionsCsv, exportTransactionsJson } from "../../utils/exportData";

const toolbarActionClass =
  "rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-800 shadow-sm " +
  "transition-[color,background-color,transform,box-shadow] duration-150 " +
  "hover:bg-gray-50 active:bg-gray-100 active:scale-[0.98] " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 " +
  "dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800 dark:active:bg-gray-800 " +
  "dark:focus-visible:ring-indigo-400 dark:focus-visible:ring-offset-gray-950 " +
  "disabled:pointer-events-none disabled:opacity-50 disabled:active:scale-100";

const Filters = () => {
  const {
    filters,
    setFilters,
    transactions,
    refreshFromMockApi,
    apiLoading,
    apiMessage,
    setApiMessage,
  } = useApp();
  const categories = getUniqueCategories(transactions);

  return (
    <div className="mb-4 space-y-3">
      <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-end">
        <label className="block min-w-0 flex-1 text-sm font-medium text-gray-700 dark:text-gray-300">
          Search
          <input
            placeholder="Category or note…"
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
        </label>

        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Type
          <select
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            className="mt-1 block w-full min-w-[8rem] rounded-lg border border-gray-300 bg-white px-3 py-2 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>

        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Category
          <select
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            className="mt-1 block w-full min-w-[9rem] rounded-lg border border-gray-300 bg-white px-3 py-2 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
          >
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Sort by
          <select
            value={`${filters.sortBy}-${filters.sortDir}`}
            onChange={(e) => {
              const [sortBy, sortDir] = e.target.value.split("-");
              setFilters({ ...filters, sortBy, sortDir });
            }}
            className="mt-1 block w-full min-w-[11rem] rounded-lg border border-gray-300 bg-white px-3 py-2 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
          >
            <option value="date-desc">Date (newest)</option>
            <option value="date-asc">Date (oldest)</option>
            <option value="amount-desc">Amount (high)</option>
            <option value="amount-asc">Amount (low)</option>
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={apiLoading}
          onClick={() => {
            refreshFromMockApi();
            setTimeout(() => setApiMessage(null), 4000);
          }}
          className={toolbarActionClass}
        >
          {apiLoading ? "Syncing…" : "Refresh (mock API)"}
        </button>
        <button
          type="button"
          onClick={() => exportTransactionsCsv(transactions)}
          className={toolbarActionClass}
        >
          Export CSV
        </button>
        <button
          type="button"
          onClick={() => exportTransactionsJson(transactions)}
          className={toolbarActionClass}
        >
          Export JSON
        </button>
        {apiMessage ? (
          <span className="text-xs text-gray-500 dark:text-gray-400">{apiMessage}</span>
        ) : null}
      </div>
    </div>
  );
};

export default Filters;
