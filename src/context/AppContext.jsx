import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { fetchTransactions, persistTransactions, loadTransactionsSync } from "../api/mockClient";
import { initialTransactions } from "../data/transactions";

const AppContext = createContext();

const THEME_KEY = "finance-dashboard-theme";

function getInitialTheme() {
  try {
    const t = localStorage.getItem(THEME_KEY);
    if (t === "dark" || t === "light") return t;
  } catch {
  }
  return "light";
}

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = loadTransactionsSync();
    return saved?.length ? saved : initialTransactions;
  });
  const [role, setRole] = useState("viewer");
  const [theme, setTheme] = useState(getInitialTheme);
  const [filters, setFilters] = useState({
    search: "",
    type: "all",
    category: "all",
    sortBy: "date",
    sortDir: "desc",
  });
  const [apiLoading, setApiLoading] = useState(false);
  const [apiMessage, setApiMessage] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
    }
  }, [theme]);

  useEffect(() => {
    persistTransactions(transactions);
  }, [transactions]);

  const addTransaction = useCallback((payload) => {
    setTransactions((prev) => {
      const nextId = prev.reduce((m, t) => Math.max(m, t.id), 0) + 1;
      return [
        ...prev,
        {
          id: nextId,
          date: payload.date,
          amount: Number(payload.amount),
          category: payload.category.trim(),
          type: payload.type,
          note: (payload.note || "").trim(),
        },
      ];
    });
  }, []);

  const updateTransaction = useCallback((id, payload) => {
    setTransactions((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              date: payload.date,
              amount: Number(payload.amount),
              category: payload.category.trim(),
              type: payload.type,
              note: (payload.note || "").trim(),
            }
          : t
      )
    );
  }, []);

  const deleteTransaction = useCallback((id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const refreshFromMockApi = useCallback(() => {
    setApiLoading(true);
    setApiMessage(null);
    fetchTransactions()
      .then((data) => {
        if (data?.length) setTransactions(data);
        setApiMessage("Refreshed from mock API");
      })
      .finally(() => setApiLoading(false));
  }, []);

  const value = useMemo(
    () => ({
      transactions,
      setTransactions,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      role,
      setRole,
      filters,
      setFilters,
      theme,
      setTheme,
      apiLoading,
      apiMessage,
      setApiMessage,
      refreshFromMockApi,
    }),
    [
      transactions,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      role,
      filters,
      theme,
      apiLoading,
      apiMessage,
      refreshFromMockApi,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => useContext(AppContext);
