import { TABS } from "../../data/constants";
import { makeTheme } from "../../utils/theme";

export default function TabNav({ activeTab, onSwitch, dark }) {
  const th = makeTheme(dark);

  return (
    <nav style={{
      background: dark ? "rgba(15,23,42,0.9)" : "rgba(255,255,255,0.6)",
      backdropFilter: "blur(8px)",
      borderBottom: `1px solid ${th.borderColor}`,
    }} className="float-in float-d1">
      <div style={{
        maxWidth: 1200, margin: "0 auto",
        padding: "8px 24px",
        display: "flex", gap: 8, overflowX: "auto",
      }}>
        {TABS.map(t => {
          const active = t.id === activeTab;
          return (
            <button
              key={t.id}
              onClick={() => onSwitch(t.id)}
              style={{
                padding: "8px 16px",
                borderRadius: 9999,
                fontSize: 13,
                fontWeight: 700,
                whiteSpace: "nowrap",
                border: "none",
                cursor: "pointer",
                fontFamily: "Nunito, sans-serif",
                transition: "all 0.2s",
                background: active
                  ? "linear-gradient(135deg, #3b82f6, #2563eb)"
                  : "transparent",
                color: active ? "#fff" : th.textSub,
                boxShadow: active ? "0 4px 15px rgba(59,130,246,0.3)" : "none",
              }}
            >
              {t.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
