import ProgressBar from "../ui/ProgressBar";
import { makeTheme } from "../../utils/theme";
import { MONTHLY_CHART_DATA, SMART_TIPS, INCOME_SOURCES, CATEGORY_EMOJIS } from "../../data/constants";
import { fmtCurrency, categoryTotals, totalExpenses } from "../../utils/helpers";

export default function Insights({ transactions, dark }) {
  const th  = makeTheme(dark);
  const cats = categoryTotals(transactions);
  const exp  = totalExpenses(transactions);
  const top  = cats[0];
  const maxMonthly = Math.max(...MONTHLY_CHART_DATA.map(m => Math.max(m.income, m.expense)));

  return (
    <div className="float-in" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 16 }}>

      {/* Top Spending Category */}
      <div className="card-hover float-d1" style={{ ...th.cardStyle }}>
        <h2 style={{ fontWeight: 800, color: th.textPrimary, marginBottom: 16 }}>🔥 Top Spending Category</h2>
        {top
          ? <div style={{ textAlign: "center", padding: "16px 0" }}>
              <div style={{ fontSize: 48, marginBottom: 8 }}>{CATEGORY_EMOJIS[top[0]]}</div>
              <p style={{ fontSize: 22, fontWeight: 900, color: th.textPrimary }}>{top[0]}</p>
              <p style={{ fontSize: 18, fontWeight: 700, color: "#ef4444" }}>{fmtCurrency(top[1])} spent</p>
              <div style={{
                marginTop: 12, display: "inline-block",
                background: "#fee2e2", color: "#ef4444",
                fontSize: 13, fontWeight: 700, padding: "6px 14px", borderRadius: 12,
              }}>
                {exp > 0 ? `${Math.round((top[1] / exp) * 100)}% of total expenses` : "No expenses yet"}
              </div>
            </div>
          : <p style={{ color: th.textMuted, textAlign: "center", padding: 24 }}>No expense data yet</p>
        }
      </div>

      {/* Monthly Comparison */}
      <div className="card-hover float-d2" style={{ ...th.cardStyle }}>
        <h2 style={{ fontWeight: 800, color: th.textPrimary, marginBottom: 16 }}>📊 Monthly Comparison</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {MONTHLY_CHART_DATA.map(m => (
            <div key={m.name}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: th.textPrimary }}>{m.name}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: th.textMuted }}>
                  ${m.income.toLocaleString()} / ${m.expense.toLocaleString()}
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                <ProgressBar pct={(m.income  / maxMonthly) * 100} color="#34d399" h={8} bg={dark ? "#064e3b30" : "#d1fae5"} />
                <ProgressBar pct={(m.expense / maxMonthly) * 100} color="#f87171" h={8} bg={dark ? "#7f1d1d30" : "#fee2e2"} />
              </div>
            </div>
          ))}
          <div style={{ display: "flex", gap: 16, marginTop: 4 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: "#10b981" }}>🟢 Income</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: "#ef4444" }}>🔴 Expense</span>
          </div>
        </div>
      </div>

      {/* Smart Tips */}
      <div className="card-hover float-d3" style={{ ...th.cardStyle }}>
        <h2 style={{ fontWeight: 800, color: th.textPrimary, marginBottom: 16 }}>💡 Smart Tips</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {SMART_TIPS.map((tip, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "flex-start", gap: 12,
              padding: 12, borderRadius: 12,
              background: dark ? "#0f2847" : "#eff6ff",
            }}>
              <span style={{ fontSize: 20, flexShrink: 0 }}>{tip.emoji}</span>
              <p style={{ fontSize: 13, fontWeight: 600, color: th.textPrimary, lineHeight: 1.5 }}>{tip.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Income Sources */}
      <div className="card-hover float-d4" style={{ ...th.cardStyle }}>
        <h2 style={{ fontWeight: 800, color: th.textPrimary, marginBottom: 16 }}>📈 Income Sources</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {INCOME_SOURCES.map(s => (
            <div key={s.name}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: th.textPrimary }}>{s.emoji} {s.name}</span>
                <span style={{ fontSize: 14, fontWeight: 800, color: th.textPrimary }}>
                  ${s.amount.toLocaleString()}
                  <span style={{ fontSize: 12, fontWeight: 600, color: th.textMuted }}> ({s.pct}%)</span>
                </span>
              </div>
              <ProgressBar pct={s.pct} h={10} bg={dark ? "#0f2847" : "#dbeafe"} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
