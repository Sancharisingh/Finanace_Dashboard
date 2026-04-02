function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportTransactionsJson(transactions) {
  const blob = new Blob([JSON.stringify(transactions, null, 2)], {
    type: "application/json",
  });
  downloadBlob(blob, `transactions-${new Date().toISOString().slice(0, 10)}.json`);
}

export function exportTransactionsCsv(transactions) {
  const headers = ["id", "date", "amount", "category", "type", "note"];
  const rows = transactions.map((t) =>
    headers.map((h) => {
      const v = t[h] ?? "";
      const s = String(v);
      if (s.includes(",") || s.includes('"')) return `"${s.replace(/"/g, '""')}"`;
      return s;
    })
  );
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  downloadBlob(blob, `transactions-${new Date().toISOString().slice(0, 10)}.csv`);
}
