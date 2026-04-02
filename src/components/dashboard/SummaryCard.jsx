const formatInr = (n) =>
  `₹${Number(n).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

const SummaryCard = ({ title, value, type }) => {
  const color =
    type === "income"
      ? "text-emerald-600 dark:text-emerald-400"
      : type === "expense"
        ? "text-rose-600 dark:text-rose-400"
        : "text-indigo-600 dark:text-indigo-400";

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-gray-700 dark:bg-gray-900">
      <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
      <h2 className={`mt-1 text-2xl font-semibold tracking-tight ${color}`}>{formatInr(value)}</h2>
    </div>
  );
};

export default SummaryCard;
