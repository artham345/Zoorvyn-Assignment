import { GOAL_EMOJIS } from "../../data/constants";
import { makeTheme } from "../../utils/theme";

export default function GoalModal({ open, onClose, form, setForm, onSubmit, dark }) {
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
          <h3 style={{ fontSize: 18, fontWeight: 800, color: th.textPrimary }}>🎯 New Savings Goal</h3>
          <button onClick={onClose} style={{
            width: 32, height: 32, borderRadius: "50%",
            background: th.pillBg, border: `1px solid ${th.borderColor}`,
            cursor: "pointer", fontSize: 16, color: th.textSub,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>✕</button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Name */}
          <div>
            <label style={{ fontSize: 12, fontWeight: 700, color: th.textSub, display: "block", marginBottom: 4 }}>
              Goal Name
            </label>
            <input
              required
              style={th.inputStyle}
              placeholder="New MacBook 💻"
              value={form.name}
              onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
            />
          </div>

          {/* Target + Saved */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: th.textSub, display: "block", marginBottom: 4 }}>
                Target ($)
              </label>
              <input
                required type="number" step="0.01"
                style={th.inputStyle}
                placeholder="1000"
                value={form.target}
                onChange={e => setForm(p => ({ ...p, target: e.target.value }))}
              />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: th.textSub, display: "block", marginBottom: 4 }}>
                Already Saved ($)
              </label>
              <input
                type="number" step="0.01"
                style={th.inputStyle}
                placeholder="0"
                value={form.saved}
                onChange={e => setForm(p => ({ ...p, saved: e.target.value }))}
              />
            </div>
          </div>

          {/* Emoji picker */}
          <div>
            <label style={{ fontSize: 12, fontWeight: 700, color: th.textSub, display: "block", marginBottom: 8 }}>
              Pick an Emoji
            </label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {GOAL_EMOJIS.map(em => (
                <button
                  key={em}
                  type="button"
                  onClick={() => setForm(p => ({ ...p, emoji: em }))}
                  style={{
                    fontSize: 22, padding: 6, borderRadius: 8, border: "none",
                    cursor: "pointer", transition: "all 0.2s",
                    background: form.emoji === em ? (dark ? "#1d4ed8" : "#dbeafe") : "transparent",
                  }}
                >
                  {em}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" style={{ ...th.btnPrimary, width: "100%", padding: "12px", fontSize: 15 }}>
            Create Goal 🎯
          </button>
        </form>
      </div>
    </div>
  );
}
