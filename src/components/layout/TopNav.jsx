import { makeTheme } from "../../utils/theme";

export default function TopNav({ dark, setDark, role, setRole }) {
  const th = makeTheme(dark);

  return (
    <header style={{
      background:  dark ? "rgba(15,23,42,0.95)" : "rgba(255,255,255,0.8)",
      backdropFilter: "blur(12px)",
      borderBottom: `1px solid ${th.borderColor}`,
      position: "sticky", top: 0, zIndex: 50,
    }} className="float-in">
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "12px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div className="glow" style={{
            width: 40, height: 40, borderRadius: 12,
            background: "linear-gradient(135deg, #60a5fa, #2563eb)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 20, color: "#fff",
          }}>💰</div>
          <div>
            <h1 style={{ fontSize: 17, fontWeight: 900, color: th.textPrimary, lineHeight: 1.2 }}>
              Artham's Finance
            </h1>
            <p style={{ fontSize: 11, fontWeight: 600, color: th.textSub }}>Your personal money hub 💼</p>
          </div>
        </div>

        {/* Right controls */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>

          {/* Theme toggle */}
          <button
            onClick={() => setDark(d => !d)}
            style={{
              position: "relative",
              display: "inline-flex", alignItems: "center", justifyContent: "space-between",
              width: 48, height: 24,
              background: dark ? "#334155" : "#dbeafe",
              borderRadius: 12, cursor: "pointer",
              border: `2px solid ${dark ? "#475569" : "#bfdbfe"}`,
              transition: "all 0.3s ease",
            }}
            title="Toggle dark mode"
          >
            <div style={{
              position: "absolute",
              width: 18, height: 18,
              background: dark ? "#e2e8f0" : "#fff",
              borderRadius: 10,
              left: dark ? 27 : 3,
              transition: "left 0.3s ease",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 10,
            }}>
              {dark ? "🌙" : "☀️"}
            </div>
          </button>

          {/* Role picker */}
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            background: th.pillBg,
            borderRadius: 9999, padding: "6px 12px",
            border: `1px solid ${th.pillBorder}`,
          }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: th.textSub }}>Role:</span>
            <select
              value={role}
              onChange={e => setRole(e.target.value)}
              style={{
                background: "transparent",
                border: "none", outline: "none",
                fontSize: 12, fontWeight: 700,
                color: th.textPrimary, cursor: "pointer",
                fontFamily: "Nunito, sans-serif",
              }}
            >
              <option value="admin">👑 Admin</option>
              <option value="viewer">👁️ Viewer</option>
            </select>
          </div>

          {/* Streak badge */}
          <div className="badge-pop" style={{
            display: "flex", alignItems: "center", gap: 4,
            background: "linear-gradient(135deg, #fbbf24, #f97316)",
            color: "#fff", fontSize: 12, fontWeight: 800,
            padding: "6px 12px", borderRadius: 9999,
          }}>
            🔥 7 day streak
          </div>
        </div>
      </div>
    </header>
  );
}
