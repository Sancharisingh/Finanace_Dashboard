import { useState } from "react";

const empty = {
  date: "",
  amount: "",
  category: "",
  type: "expense",
  note: "",
};

function buildForm(initial) {
  if (initial) {
    return {
      date: initial.date,
      amount: String(initial.amount),
      category: initial.category,
      type: initial.type,
      note: initial.note || "",
    };
  }
  return {
    ...empty,
    date: new Date().toISOString().slice(0, 10),
  };
}

const TransactionModal = ({ onClose, onSave, initial, title }) => {
  const [form, setForm] = useState(() => buildForm(initial));

  const submit = (e) => {
    e.preventDefault();
    const amount = Number(form.amount);
    if (!form.date || !form.category.trim() || Number.isNaN(amount) || amount <= 0) return;
    onSave({
      date: form.date,
      amount,
      category: form.category,
      type: form.type,
      note: form.note,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm transition-opacity"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tx-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-xl dark:border-gray-700 dark:bg-gray-900"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="tx-modal-title" className="mb-4 text-lg font-semibold text-gray-900 dark:text-gray-100">
          {title}
        </h2>
        <form onSubmit={submit} className="space-y-3">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Date
            <input
              type="date"
              required
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 dark:border-gray-600 dark:bg-gray-950"
              value={form.date}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
            />
          </label>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Amount (₹)
            <input
              type="number"
              required
              min="0.01"
              step="0.01"
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 dark:border-gray-600 dark:bg-gray-950"
              value={form.amount}
              onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
            />
          </label>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Category
            <input
              type="text"
              required
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 dark:border-gray-600 dark:bg-gray-950"
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            />
          </label>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Type
            <select
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 dark:border-gray-600 dark:bg-gray-950"
              value={form.type}
              onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Note (optional)
            <input
              type="text"
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 dark:border-gray-600 dark:bg-gray-950"
              value={form.note}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
            />
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;
