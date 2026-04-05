import { LINE_CHART_MONTHS, LINE_CHART_VALUES } from "../../data/constants";

export default function LineChart({ dark }) {
  const months = LINE_CHART_MONTHS;
  const values = LINE_CHART_VALUES;
  const W = 600, H = 180, px = 40, py = 20;
  const maxV = Math.max(...values) * 1.1;
  const minV = Math.min(...values) * 0.9;

  const toX = (i) => px + (i / (values.length - 1)) * (W - 2 * px);
  const toY = (v) => py + (1 - (v - minV) / (maxV - minV)) * (H - 2 * py);

  const pts = values.map((v, i) => ({ x: toX(i), y: toY(v), v }));
  const pathD = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const areaD = pathD + ` L${pts[pts.length - 1].x},${H - py} L${pts[0].x},${H - py} Z`;

  const gridLevels = [0, 0.25, 0.5, 0.75, 1];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#3b82f6" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0"   />
        </linearGradient>
      </defs>

      {/* Grid lines + Y labels */}
      {gridLevels.map((f, i) => {
        const y   = py + (1 - f) * (H - 2 * py);
        const val = Math.round(minV + f * (maxV - minV));
        return (
          <g key={i}>
            <line x1={px} y1={y} x2={W - px} y2={y}
              stroke={dark ? "#334155" : "#e5e7eb"} strokeWidth="1" strokeDasharray="4" />
            <text x={px - 5} y={y + 4} textAnchor="end"
              fill={dark ? "#94a3b8" : "#94a3b8"} fontSize="10" fontWeight="600">
              {(val / 1000).toFixed(1)}k
            </text>
          </g>
        );
      })}

      {/* Area fill */}
      <path d={areaD} fill="url(#areaGrad)" />

      {/* Line */}
      <path d={pathD} fill="none" stroke="#3b82f6" strokeWidth="2.5"
        strokeLinecap="round" strokeLinejoin="round" />

      {/* Points + X labels */}
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="4" fill="#fff" stroke="#3b82f6" strokeWidth="2.5" />
          <text x={p.x} y={H - 5} textAnchor="middle"
            fill={dark ? "#94a3b8" : "#94a3b8"} fontSize="11" fontWeight="700">
            {months[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}
