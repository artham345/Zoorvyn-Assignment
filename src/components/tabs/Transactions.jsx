import { useState } from "react";
import TransactionModal from "../modals/TransactionModal";
import { makeTheme } from "../../utils/theme";
import { CATEGORIES, CATEGORY_EMOJIS, CATEGORY_COLORS } from "../../data/constants";
import { fmtCurrency, formatDate, exportCSV } from "../../utils/helpers";

const PER_PAGE = 8;

export default function Transactions({ txHook, isAdmin, dark, showToast }) {
  const th = makeTheme(dark);
  const [page, setPage] = useState(1);

  const {
    filtered, search, setSearch, category, setCategory, type, setType, sort, setSort,
    modalOpen, openAdd, openEdit, closeModal, form, setForm, editingId, submitForm,
    deleteConfirmId, setDeleteConfirmId, deleteTransaction,
  } = txHook;

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paginated  = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const handleSubmit = () => { submitForm(); showToast(editingId ? "Transaction updated ✅" : "Transaction added ✨"); };
  const handleDelete = (id) => { deleteTransaction(id); showToast("Deleted 🗑️"); };
  const handleExport = () => { exportCSV(filtered); showToast("CSV exported 📁"); };

  return (
    <div className="float-in">
      <div style={{ ...th.cardStyle, padding: 0, overflow: "hidden" }}>

        {/* Toolbar */}
        <div style={{ padding: 16, borderBottom: `1px solid ${th.borderColor}` }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            <h2 style={{ fontSize: 18, fontWeight: 800, color: th.textPrimary }}>💳 All Transactions</h2>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
              {/* Search */}
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: th.textMuted }}>🔍</span>
                <input
                  style={{ ...th.selectStyle, paddingLeft: 30, width: 150 }}
                  placeholder="Search..."
                  value={search}
                  onChange={e => { setSearch(e.target.value); setPage(1); }}
                />
              </div>

              {/* Category filter */}
              <select style={th.selectStyle} value={category} onChange={e => { setCategory(e.target.value); setPage(1); }}>
                <option value="all">All Categories</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{CATEGORY_EMOJIS[c]} {c}</option>)}
              </select>

              {/* Type filter */}
              <select style={th.selectStyle} value={type} onChange={e => { setType(e.target.value); setPage(1); }}>
                <option value="all">All Types</option>
                <option value="income">📈 Income</option>
                <option value="expense">📉 Expense</option>
              </select>

              {/* Sort */}
              <select style={th.selectStyle} value={sort} onChange={e => setSort(e.target.value)}>
                <option value="date-desc">Newest First</option>
                <option value="date-asc">Oldest First</option>
                <option value="amount-desc">Highest Amount</option>
                <option value="amount-asc">Lowest Amount</option>
              </select>

              {/* Admin actions */}
              {isAdmin && (
                <button onClick={openAdd} style={{ ...th.btnPrimary, display: "flex", alignItems: "center", gap: 4, fontSize: 13 }}>
                  ＋ Add
                </button>
              )}
              <button onClick={handleExport} style={{ ...th.btnSecondary, padding: "8px 12px" }} title="Export CSV">
                ⬇️
              </button>
            </div>
          </div>
        </div>

        {/* Transaction rows */}
        {paginated.length === 0
          ? <div style={{ padding: 48, textAlign: "center" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
              <p style={{ fontWeight: 700, color: th.textSub }}>No transactions found</p>
              <p style={{ fontSize: 13, color: th.textMuted, marginTop: 4 }}>Try adjusting your filters</p>
            </div>
          : <div style={{ maxHeight: 400, overflowY: "auto" }}>
              {paginated.map(t => {
                const isDeleting = deleteConfirmId === t.id;
                return (
                  <div key={t.id} style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "12px 16px",
                    borderBottom: `1px solid ${th.borderColor}`,
                    transition: "background 0.15s",
                  }}>
                    {/* Left: icon + info */}
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{
                        width: 40, height: 40, borderRadius: 12,
                        background: `${CATEGORY_COLORS[t.category]}20`,
                        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
                      }}>
                        {CATEGORY_EMOJIS[t.category] || "💰"}
                      </div>
                      <div>
                        <p style={{ fontWeight: 700, fontSize: 14, color: th.textPrimary }}>{t.desc}</p>
                        <p style={{ fontSize: 12, fontWeight: 600, color: th.textMuted }}>
                          {t.category} · {formatDate(t.date)}
                        </p>
                      </div>
                    </div>

                    {/* Right: amount + actions */}
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontWeight: 800, fontSize: 14, color: t.type === "income" ? "#10b981" : "#ef4444" }}>
                        {t.type === "income" ? "+" : "-"}{fmtCurrency(t.amount)}
                      </span>

                      {isAdmin && !isDeleting && (
                        <>
                          <button onClick={() => openEdit(t.id)} style={{
                            width: 28, height: 28, borderRadius: 8,
                            background: dark ? "#0f2847" : "#eff6ff",
                            border: "none", cursor: "pointer", fontSize: 13, color: th.textSub,
                          }}>✏️</button>
                          <button onClick={() => setDeleteConfirmId(t.id)} style={{
                            width: 28, height: 28, borderRadius: 8,
                            background: "#fee2e2", border: "none", cursor: "pointer", fontSize: 13,
                          }}>🗑️</button>
                        </>
                      )}

                      {isAdmin && isDeleting && (
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <span style={{ fontSize: 12, fontWeight: 700, color: "#ef4444" }}>Delete?</span>
                          <button onClick={() => handleDelete(t.id)} style={{
                            padding: "2px 8px", borderRadius: 6, background: "#ef4444",
                            color: "#fff", fontSize: 12, fontWeight: 700, border: "none", cursor: "pointer",
                          }}>Yes</button>
                          <button onClick={() => setDeleteConfirmId(null)} style={{
                            padding: "2px 8px", borderRadius: 6,
                            background: dark ? "#0f2847" : "#eff6ff",
                            color: th.textSub, fontSize: 12, fontWeight: 700, border: "none", cursor: "pointer",
                          }}>No</button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
        }

        {/* Footer: count + pagination */}
        <div style={{
          padding: "12px 16px",
          borderTop: `1px solid ${th.borderColor}`,
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: th.textMuted }}>
            Showing {paginated.length} of {filtered.length} transactions
          </span>
          <div style={{ display: "flex", gap: 4 }}>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)} style={{
                width: 32, height: 32, borderRadius: 8, border: "none",
                cursor: "pointer", fontSize: 12, fontWeight: 700,
                fontFamily: "Nunito, sans-serif",
                background: p === page ? "#3b82f6" : "transparent",
                color:      p === page ? "#fff"    : th.textSub,
              }}>{p}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      <TransactionModal
        open={modalOpen} onClose={closeModal}
        form={form} setForm={setForm}
        onSubmit={handleSubmit}
        editingId={editingId}
        dark={dark}
      />
    </div>
  );
}
