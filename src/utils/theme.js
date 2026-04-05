// Returns inline-style tokens that respect dark mode
export const makeTheme = (dark) => ({
  // backgrounds
  appBg:      dark ? "#0f172a"  : "#eff6ff",
  surfaceBg:  dark ? "#1a3a52"  : "#ffffff",
  surface2Bg: dark ? "#0f2847"  : "#eff6ff",
  borderColor:dark ? "#334155"  : "#dbeafe",

  // text
  textPrimary: dark ? "#f1f5f9" : "#1e3a5f",
  textSub:     dark ? "#cbd5e1" : "#60a5fa",
  textMuted:   dark ? "#94a3b8" : "#93c5fd",

  // inputs
  inputBg:     dark ? "#0f2847" : "#eff6ff",
  inputBorder: dark ? "#334155" : "#bfdbfe",
  inputColor:  dark ? "#f1f5f9" : "#1e3a5f",

  // shared card style
  cardStyle: {
    background:   dark ? "#1a3a52" : "#ffffff",
    border:       `1px solid ${dark ? "#334155" : "#dbeafe"}`,
    borderRadius: 16,
    padding:      20,
    transition:   "all 0.25s ease",
  },

  // shared input style
  inputStyle: {
    width: "100%",
    padding: "10px 16px",
    borderRadius: 12,
    border: `1px solid ${dark ? "#334155" : "#bfdbfe"}`,
    background: dark ? "#0f2847" : "#eff6ff",
    color: dark ? "#f1f5f9" : "#1e3a5f",
    fontSize: 14,
    fontWeight: 600,
    fontFamily: "Nunito, sans-serif",
    outline: "none",
  },

  selectStyle: {
    padding: "8px 12px",
    borderRadius: 12,
    border: `1px solid ${dark ? "#334155" : "#bfdbfe"}`,
    background: dark ? "#0f2847" : "#eff6ff",
    color: dark ? "#f1f5f9" : "#1e3a5f",
    fontSize: 13,
    fontWeight: 600,
    fontFamily: "Nunito, sans-serif",
    cursor: "pointer",
    outline: "none",
  },

  // button
  btnPrimary: {
    background: "linear-gradient(135deg, #3b82f6, #2563eb)",
    color: "#fff",
    border: "none",
    borderRadius: 12,
    padding: "10px 20px",
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    fontFamily: "Nunito, sans-serif",
    boxShadow: "0 4px 15px rgba(59,130,246,0.3)",
  },

  btnSecondary: {
    background: dark ? "#0f2847" : "#eff6ff",
    color: dark ? "#93c5fd" : "#3b82f6",
    border: `1px solid ${dark ? "#334155" : "#bfdbfe"}`,
    borderRadius: 12,
    padding: "8px 14px",
    fontWeight: 700,
    fontSize: 13,
    cursor: "pointer",
    fontFamily: "Nunito, sans-serif",
  },

  // small pill badge
  pillBg:    dark ? "#0f2847" : "#eff6ff",
  pillBorder:dark ? "#334155" : "#dbeafe",
});
