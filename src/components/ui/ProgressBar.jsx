export default function ProgressBar({ pct = 0, color = "linear-gradient(90deg,#3b82f6,#2563eb)", h = 10, bg = "#dbeafe" }) {
  return (
    <div style={{ background: bg, borderRadius: h / 2, height: h, overflow: "hidden" }}>
      <div className="progress-bar" style={{
        height: "100%", borderRadius: h / 2,
        background: color,
        width: `${Math.min(Math.max(pct, 0), 100)}%`,
      }} />
    </div>
  );
}
