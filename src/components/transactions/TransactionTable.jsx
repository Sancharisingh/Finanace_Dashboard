import { useMemo, useState } from "react";
import { useApp } from "../../context/AppContext";
import { filterAndSort } from "../../utils/queryTransactions";
import TransactionModal from "./TransactionModal";

const formatInr = (n) =>
  `₹${Number(n).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

const TransactionTable = () => {
  const {
    transactions,
    filters,
    role,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const filtered = useMemo(() => filterAndSort(transactions, filters), [transactions, filters]);
  const isAdmin = role === "admin";

  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (t) => {
    setEditing(t);
    setModalOpen(true);
  };

  const onSave = (payload) => {
    if (editing) updateTransaction(editing.id, payload);
    else addTransaction(payload);
  };

  return (
    <>
      <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
        <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Transactions</h2>
          {isAdmin ? (
            <button
              type="button"
              onClick={openAdd}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Add transaction
            </button>
          ) : (
            <p className="text-xs text-gray-500 dark:text-gray-400">Switch to Admin to add or edit.</p>
          )}
        </div>

        {filtered.length === 0 ? (
          <p className="rounded-xl border border-dashed border-gray-200 py-8 text-center text-gray-500 dark:border-gray-700 dark:text-gray-400">
            No transactions match your filters. Try clearing search or setting type to All.
          </p>
        ) : (
          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 dark:border-gray-700 dark:text-gray-400">
                  <th className="pb-2 pr-4 font-medium">Date</th>
                  <th className="pb-2 pr-4 font-medium">Category</th>
                  <th className="pb-2 pr-4 font-medium">Note</th>
                  <th className="pb-2 pr-4 font-medium">Amount</th>
                  <th className="pb-2 pr-4 font-medium">Type</th>
                  {isAdmin ? <th className="pb-2 font-medium text-right">Actions</th> : null}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {filtered.map((t) => (
                  <tr key={t.id} className="hover:bg-gray-50/80 dark:hover:bg-gray-800/50">
                    <td className="py-3 pr-4 whitespace-nowrap text-gray-800 dark:text-gray-200">{t.date}</td>
                    <td className="py-3 pr-4 font-medium text-gray-900 dark:text-gray-100">{t.category}</td>
                    <td className="py-3 pr-4 text-gray-600 dark:text-gray-400">{t.note || "—"}</td>
                    <td
                      className={
                        t.type === "income"
                          ? "py-3 pr-4 font-medium text-emerald-600 dark:text-emerald-400"
                          : "py-3 pr-4 font-medium text-rose-600 dark:text-rose-400"
                      }
                    >
                      {t.type === "expense" ? "−" : "+"}
                      {formatInr(t.amount)}
                    </td>
                    <td className="py-3 pr-4 capitalize text-gray-700 dark:text-gray-300">{t.type}</td>
                    {isAdmin ? (
                      <td className="py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEdit(t)}
                          className="mr-2 text-indigo-600 hover:underline dark:text-indigo-400"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm("Delete this transaction?")) deleteTransaction(t.id);
                          }}
                          className="text-rose-600 hover:underline dark:text-rose-400"
                        >
                          Delete
                        </button>
                      </td>
                    ) : null}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen ? (
        <TransactionModal
          key={editing ? editing.id : "new"}
          onClose={() => setModalOpen(false)}
          onSave={onSave}
          initial={editing}
          title={editing ? "Edit transaction" : "Add transaction"}
        />
      ) : null}
    </>
  );
};

export default TransactionTable;
