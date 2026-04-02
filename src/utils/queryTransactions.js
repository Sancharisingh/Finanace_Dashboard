import { parseISO } from "./dates";

export function filterAndSort(transactions, filters) {
  const q = (filters.search || "").trim().toLowerCase();
  let list = transactions.filter((t) => {
    if (filters.type !== "all" && t.type !== filters.type) return false;
    if (filters.category !== "all" && t.category !== filters.category) return false;
    if (!q) return true;
    const cat = (t.category || "").toLowerCase();
    const note = (t.note || "").toLowerCase();
    return cat.includes(q) || note.includes(q);
  });

  const dir = filters.sortDir === "asc" ? 1 : -1;
  list = [...list].sort((a, b) => {
    if (filters.sortBy === "amount") {
      return (a.amount - b.amount) * dir;
    }
    return (parseISO(a.date) - parseISO(b.date)) * dir;
  });

  return list;
}
