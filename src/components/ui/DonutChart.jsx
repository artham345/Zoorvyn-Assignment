import { CATEGORY_COLORS, CATEGORY_EMOJIS } from "../../data/constants";

export default function DonutChart({ transactions, dark }) {
  const expenses = transactions.filter(t => t.type === "expense");
  const cats = {};
  expenses.forEach(t => { cats[t.category] = (cats[t.category] || 0) + t.amount; });
  const total   = Object.values(cats).reduce((a, b) => a + b, 0) || 1;
  const entries = Object.entries(cats).sort((a, b) => b[1] - a[1]);

  // Build pie slices
  let cumAngle = -90;
  const slices = entries.map(([cat, val]) => {
    const angle    = (val / total) * 360;
    const r        = 55, cx = 80, cy = 80;
    const startRad = (cumAngle * Math.PI) / 180;
    const endRad   = ((cumAngle + angle) * Math.PI) / 180;
    const largeArc = angle > 180 ? 1 : 0;
    const x1 = cx + r * Math.cos(startRad), y1 = cy + r * Math.sin(startRad);
    const x2 = cx + r * Math.cos(endRad),   y2 = cy + r * Math.sin(endRad);
    const d  = `M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${largeArc},1 ${x2},${y2} Z`;
    cumAngle += angle;
    return { cat, val, d, pct: Math.round((val / total) * 100) };
  });

  const textColor = dark ? "#f1f5f9" : "#1e3a5f";
  const subColor  = dark ? "#cbd5e1" : "#60a5fa";

  return (
    <div>
      {/* SVG donut */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
        <svg width="160" height="160" viewBox="0 0 160 160">
          {slices.map(s => (
            <path key={s.cat} d={s.d}
              fill={CATEGORY_COLORS[s.cat] || "#6b7280"} opacity="0.85" />
          ))}
          <circle cx="80" cy="80" r="30" fill={dark ? "#1a3a52" : "#fff"} />
          <text x="80" y="77" textAnchor="middle" fontSize="11"
            fontWeight="800" fill={textColor}>Total</text>
          <text x="80" y="92" textAnchor="middle" fontSize="12"
            fontWeight="900" fill={textColor}>
            ${total.toLocaleString()}
          </text>
        </svg>
      </div>

      {/* Legend */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {slices.map(s => (
          <div key={s.cat} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: CATEGORY_COLORS[s.cat] }} />
              <span style={{ fontSize: 12, fontWeight: 700, color: subColor }}>
                {CATEGORY_EMOJIS[s.cat]} {s.cat}
              </span>
            </div>
            <span style={{ fontSize: 12, fontWeight: 800, color: textColor }}>{s.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
