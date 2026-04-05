import { CATEGORIES } from "../../data/constants";
import { makeTheme } from "../../utils/theme";

export default function TransactionModal({ open, onClose, form, setForm, onSubmit, editingId, dark }) {
  if (!open) return null;
  const th = makeTheme(dark);

  const handleSubmit = (e) => { e.preventDefault(); onSubmit(); };

  return (
    <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{
        background: dark ? "#1e293b" : "#fff",
        borderRadius: 20, padding: 24, width: "100%", maxWidth: 440,
        boxShadow: "0 25px 60px rgba(0,0,0,0.3)",
      }} onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <h3 style={{ fontSize: 18, fontWeight: 800, color: th.textPrimary }}>
            {editingId ? "✏️ Edit Transaction" : "✨ Add Transaction"}
          </h3>
          <button onClick={onClose} style={{
            width: 32, height: 32, borderRadius: "50%",
            background: th.pillBg, border: `1px solid ${th.borderColor}`,
            cursor: "pointer", fontSize: 16, color: th.textSub,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>✕</button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Description */}
          <div>
            <label style={{ fontSize: 12, fontWeight: 700, color: th.textSub, display: "block", marginBottom: 4 }}>
              Description
            </label>
            <input
              required
              style={th.inputStyle}
              placeholder="Coffee at café ☕"
              value={form.desc}
              onChange={e => setForm(p => ({ ...p, desc: e.target.value }))}
            />
          </div>

          {/* Amount + Type */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: th.textSub, display: "block", marginBottom: 4 }}>
                Amount
              </label>
              <input
                required type="number" step="0.01"
                style={th.inputStyle}
                placeholder="0.00"
                value={form.amount}
                onChange={e => setForm(p => ({ ...p, amount: e.target.value }))}
              />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: th.textSub, display: "block", marginBottom: 4 }}>
                Type
              </label>
              <select style={th.inputStyle} value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}>
                <option value="expense">📉 Expense</option>
                <option value="income">📈 Income</option>
              </select>
            </div>
          </div>

          {/* Category + Date */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: th.textSub, display: "block", marginBottom: 4 }}>
                Category
              </label>
              <select style={th.inputStyle} value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: th.textSub, display: "block", marginBottom: 4 }}>
                Date
              </label>
              <input
                required type="date"
                style={th.inputStyle}
                value={form.date}
                onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
              />
            </div>
          </div>

          {/* Submit */}
          <button type="submit" style={{ ...th.btnPrimary, width: "100%", padding: "12px", marginTop: 4, fontSize: 15 }}>
            {editingId ? "Save Changes 💾" : "Add Transaction ✨"}
          </button>
        </form>
      </div>
    </div>
  );
}
