export function parseISO(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function format(date, pattern) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  if (pattern === "MMM d") {
    return `${months[date.getMonth()]} ${date.getDate()}`;
  }
  if (pattern === "MMM yyyy") {
    return `${months[date.getMonth()]} ${date.getFullYear()}`;
  }
  if (pattern === "yyyy-MM") {
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    return `${date.getFullYear()}-${mm}`;
  }
  return date.toISOString().slice(0, 10);
}

export function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}
