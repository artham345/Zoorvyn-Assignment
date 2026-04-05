// ── Currency ──────────────────────────────────────────────────────────────────
export const fmtCurrency = (n, sym = "$") =>
  `${sym}${Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

// ── Date ──────────────────────────────────────────────────────────────────────
export const formatDate = (d) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric",
  });

export const todayStr = () => new Date().toISOString().split("T")[0];

// ── Transaction aggregates ────────────────────────────────────────────────────
export const totalIncome   = (txs) => txs.filter(t => t.type === "income" ).reduce((s, t) => s + t.amount, 0);
export const totalExpenses = (txs) => txs.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
export const totalBalance  = (txs) => totalIncome(txs) - totalExpenses(txs);
export const savingsRate   = (txs) => {
  const inc = totalIncome(txs);
  return inc > 0 ? (((inc - totalExpenses(txs)) / inc) * 100).toFixed(1) : "0.0";
};

// ── Category totals (expenses only) ──────────────────────────────────────────
export const categoryTotals = (txs) => {
  const map = {};
  txs.filter(t => t.type === "expense").forEach(t => {
    map[t.category] = (map[t.category] || 0) + t.amount;
  });
  return Object.entries(map).sort((a, b) => b[1] - a[1]);
};

// ── CSV export ────────────────────────────────────────────────────────────────
export const exportCSV = (transactions) => {
  const header = "Date,Description,Category,Type,Amount\n";
  const rows = transactions
    .map(t => `${t.date},"${t.desc}",${t.category},${t.type},${t.amount}`)
    .join("\n");
  const blob = new Blob([header + rows], { type: "text/csv" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href = url; a.download = "transactions.csv";
  document.body.appendChild(a); a.click();
  document.body.removeChild(a); URL.revokeObjectURL(url);
};

// ── Filter & sort transactions ────────────────────────────────────────────────
export const applyFilters = (transactions, { search, category, type, sort }) => {
  let data = [...transactions];
  if (search)        data = data.filter(t => t.desc.toLowerCase().includes(search.toLowerCase()) || t.category.toLowerCase().includes(search.toLowerCase()));
  if (category !== "all") data = data.filter(t => t.category === category);
  if (type     !== "all") data = data.filter(t => t.type     === type);
  if (sort === "date-desc")    data.sort((a, b) => b.date.localeCompare(a.date));
  if (sort === "date-asc")     data.sort((a, b) => a.date.localeCompare(b.date));
  if (sort === "amount-desc")  data.sort((a, b) => b.amount - a.amount);
  if (sort === "amount-asc")   data.sort((a, b) => a.amount - b.amount);
  return data;
};
