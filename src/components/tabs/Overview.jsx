import LineChart   from "../ui/LineChart";
import DonutChart  from "../ui/DonutChart";
import ProgressBar from "../ui/ProgressBar";
import { makeTheme } from "../../utils/theme";
import { ACHIEVEMENTS } from "../../data/constants";
import { fmtCurrency, totalIncome, totalExpenses, totalBalance, savingsRate } from "../../utils/helpers";

export default function Overview({ transactions, dark }) {
  const th  = makeTheme(dark);
  const inc = totalIncome(transactions);
  const exp = totalExpenses(transactions);
  const bal = totalBalance(transactions);
  const sr  = savingsRate(transactions);

  const summaryCards = [
    { label: "Total Balance", icon: "💎", value: fmtCurrency(bal),  sub: "↑ 12.5% from last month", subColor: "#10b981", iconBg: "#dbeafe" },
    { label: "Income",        icon: "📈", value: fmtCurrency(inc),  sub: "↑ 8.2% this month",       subColor: "#10b981", iconBg: "#d1fae5", valueColor: "#10b981" },
    { label: "Expenses",      icon: "🛒", value: fmtCurrency(exp),  sub: "↓ 3.1% this month",       subColor: "#f87171", iconBg: "#fee2e2", valueColor: "#ef4444" },
    { label: "Savings Rate",  icon: "🐷", value: `${sr}%`,          sub: "Great job! 🎉",            subColor: "#10b981", iconBg: "#fef3c7" },
  ];

  return (
    <div className="float-in">
      {/* Welcome Banner */}
      <div style={{
        marginBottom: 24,
        background: "linear-gradient(135deg, #60a5fa, #2563eb)",
        borderRadius: 20, padding: 24, color: "#fff",
      }}>
        <h2 style={{ fontSize: 24, fontWeight: 900, marginBottom: 4 }}>Welcome, Artham! 👋</h2>
        <p style={{ fontSize: 14, fontWeight: 600, opacity: 0.9 }}>
          You've saved <strong>$6,500</strong> toward your goals this year. Keep up the momentum! 🚀
        </p>
      </div>

      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16, marginBottom: 24 }}>
        {summaryCards.map((c, i) => (
          <div key={i} className={`card-hover float-d${i + 1}`} style={{ ...th.cardStyle }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: th.textSub }}>{c.label}</span>
              <div style={{ width: 36, height: 36, borderRadius: 12, background: c.iconBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                {c.icon}
              </div>
            </div>
            <p style={{ fontSize: 24, fontWeight: 900, color: c.valueColor || th.textPrimary }}>{c.value}</p>
            <p style={{ fontSize: 12, fontWeight: 600, color: c.subColor, marginTop: 4 }}>{c.sub}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 24 }}>
        {/* Line Chart */}
        <div className="card-hover float-d3" style={{ ...th.cardStyle }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <h2 style={{ fontWeight: 800, color: th.textPrimary }}>📉 Balance Trend</h2>
            <div style={{ display: "flex", gap: 4 }}>
              {["6M","1Y"].map((p, i) => (
                <button key={p} style={{
                  padding: "4px 12px", borderRadius: 9999, fontSize: 12, fontWeight: 700,
                  border: "none", cursor: "pointer",
                  background: i === 0 ? "#3b82f6" : "transparent",
                  color:      i === 0 ? "#fff"    : th.textSub,
                  fontFamily: "Nunito, sans-serif",
                }}>{p}</button>
              ))}
            </div>
          </div>
          <div style={{ height: 192 }}>
            <LineChart dark={dark} />
          </div>
        </div>

        {/* Donut Chart */}
        <div className="card-hover float-d4" style={{ ...th.cardStyle }}>
          <h2 style={{ fontWeight: 800, color: th.textPrimary, marginBottom: 16 }}>🍩 Spending Breakdown</h2>
          <DonutChart transactions={transactions} dark={dark} />
        </div>
      </div>

      {/* Achievements */}
      <div className="card-hover float-d5" style={{ ...th.cardStyle }}>
        <h2 style={{ fontWeight: 800, color: th.textPrimary, marginBottom: 12 }}>🏆 Achievements Unlocked</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {ACHIEVEMENTS.map((a, i) => (
            <div key={i} className="badge-pop" style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "8px 12px", borderRadius: 12,
              background:   a.unlocked ? (dark ? "#0f2847" : "#eff6ff") : (dark ? "#1e293b" : "#f9fafb"),
              border: `1px solid ${a.unlocked ? (dark ? "#1d4ed8" : "#bfdbfe") : (dark ? "#334155" : "#e5e7eb")}`,
              opacity: a.unlocked ? 1 : 0.5,
              animationDelay: `${i * 0.1}s`,
            }}>
              <span style={{ fontSize: 20 }}>{a.emoji}</span>
              <div>
                <p style={{ fontSize: 12, fontWeight: 800, color: a.unlocked ? th.textPrimary : th.textMuted }}>{a.name}</p>
                <p style={{ fontSize: 10, fontWeight: 600, color: th.textMuted }}>{a.desc}</p>
              </div>
              <span style={{ fontSize: 12, marginLeft: "auto" }}>{a.unlocked ? "✅" : "🔒"}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
