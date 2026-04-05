export default function ToastContainer({ toasts }) {
  return (
    <div style={{ position: "fixed", top: 20, right: 20, zIndex: 9999, display: "flex", flexDirection: "column", gap: 8 }}>
      {toasts.map(t => (
        <div key={t.id} className="badge-pop" style={{
          background: "linear-gradient(135deg, #3b82f6, #2563eb)",
          color: "#fff", borderRadius: 12, padding: "12px 18px",
          fontWeight: 700, fontSize: 13, boxShadow: "0 4px 20px rgba(59,130,246,0.3)",
        }}>
          {t.msg}
        </div>
      ))}
    </div>
  );
}
