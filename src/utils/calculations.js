import { parseISO, format, startOfMonth } from "./dates";

export const getSummary = (transactions) => {
  let income = 0;
  let expenses = 0;

  transactions.forEach((t) => {
    if (t.type === "income") income += t.amount;
    else expenses += t.amount;
  });

  return {
    income,
    expenses,
    balance: income - expenses,
  };
};

export const getTopExpenseCategory = (transactions) => {
  const map = {};
  transactions.forEach((t) => {
    if (t.type === "expense") {
      map[t.category] = (map[t.category] || 0) + t.amount;
    }
  });
  const entries = Object.entries(map);
  if (!entries.length) return undefined;
  return entries.sort((a, b) => b[1] - a[1])[0];
};

export const getBalanceTrendSeries = (transactions) => {
  const sorted = [...transactions].sort(
    (a, b) => parseISO(a.date) - parseISO(b.date)
  );
  let running = 0;
  return sorted.map((t) => {
    if (t.type === "income") running += t.amount;
    else running -= t.amount;
    return {
      date: t.date,
      label: format(parseISO(t.date), "MMM d"),
      balance: running,
    };
  });
};
export const getSpendingByCategory = (transactions) => {
  const map = {};
  transactions.forEach((t) => {
    if (t.type === "expense") {
      map[t.category] = (map[t.category] || 0) + t.amount;
    }
  });
  return Object.entries(map)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};
export const getMonthlyComparison = (transactions) => {
  const byMonth = {};
  transactions.forEach((t) => {
    const d = parseISO(t.date);
    const key = format(startOfMonth(d), "yyyy-MM");
    if (!byMonth[key]) {
      byMonth[key] = { income: 0, expenses: 0, label: format(startOfMonth(d), "MMM yyyy") };
    }
    if (t.type === "income") byMonth[key].income += t.amount;
    else byMonth[key].expenses += t.amount;
  });
  const keys = Object.keys(byMonth).sort();
  if (keys.length < 2) {
    const only = keys[0];
    return only
      ? {
          current: byMonth[only],
          previous: null,
          currentKey: only,
          previousKey: null,
        }
      : null;
  }
  const previousKey = keys[keys.length - 2];
  const currentKey = keys[keys.length - 1];
  return {
    previous: byMonth[previousKey],
    current: byMonth[currentKey],
    previousKey,
    currentKey,
  };
};

export const getAverageExpense = (transactions) => {
  const expenses = transactions.filter((t) => t.type === "expense");
  if (!expenses.length) return 0;
  const sum = expenses.reduce((s, t) => s + t.amount, 0);
  return Math.round((sum / expenses.length) * 100) / 100;
};

export const getUniqueCategories = (transactions) => {
  const s = new Set();
  transactions.forEach((t) => s.add(t.category));
  return Array.from(s).sort();
};
